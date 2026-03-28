const express = require('express');
const router = express.Router();
const supabase = require('../supabaseClient');
const multer = require('multer');
const { v4: uuidv4 } = require('uuid');
const path = require('path');

const upload = multer({ storage: multer.memoryStorage() });

router.post('/upload', upload.single('file'), async (req, res) => {
  const { user_id, caption, media_type } = req.body;
  const file = req.file;

  if (!file) return res.status(400).json({ error: 'No file uploaded' });

  const fileExt = path.extname(file.originalname);
  const fileName = `${uuidv4()}${fileExt}`;
  const filePath = `${user_id}/${fileName}`;
  
  // 1. Upload to Supabase Storage
  const { error: uploadError } = await supabase.storage
    .from('instagram-posts')
    .upload(filePath, file.buffer, {
      contentType: file.mimetype,
    });

  if (uploadError){
return res.status(500).json({ error: uploadError });
  } 

  // 2. Create Signed URL
  const { data: signedData, error: signedError } = await supabase.storage
    .from('instagram-posts')
    .createSignedUrl(filePath, 60 * 60 * 24 * 7); // 7 days validity

  if (signedError) return res.status(500).json({ error: signedError });

  const signedUrl = signedData.signedUrl;

  // 3. Insert into Posts Table
  const { data: postData, error: postError } = await supabase
    .from('posts')
    .insert([{ user_id, caption, media_url: signedUrl, media_type }])
    .select();

  if (postError) return res.status(500).json({ error: postError });

  res.json({ message: 'Post created successfully', post: postData[0] });
});

// routes/posts.js
router.get('/', async (req, res) => {
  const { data, error } = await supabase
    .from('posts')
    .select('*, users(username, profile_pic,bluetick)')
    .order('created_at', { ascending: false });

  if (error) return res.status(500).json({ error: error.message });

  const enrichedPosts = data.map(post => ({
    ...post,
    username: post.users?.username || '',
    profile_pic: post.users?.profile_pic || '',
    bluetick:post.users?.bluetick||''
  }));

  res.json(enrichedPosts);
});


// PATCH update likes
router.patch('/:id', async (req, res) => {
  const postId = req.params.id;
  const { likes } = req.body;

  const { data, error } = await supabase
    .from('posts')
    .update({ likes })
    .eq('id', postId)
    .select()
    .single();

  if (error) return res.status(500).json({ error: error.message });
  return res.status(200).json(data);
});

module.exports = router;
