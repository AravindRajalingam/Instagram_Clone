const express = require('express');
const multer = require('multer');
const { v4: uuidv4 } = require('uuid');
const path = require('path');
const supabase = require('../supabaseClient');

const router = express.Router();
const storage = multer.memoryStorage();
const upload = multer({ storage });


router.post('/upload', upload.single('media'), async (req, res) => {
  const { user_id, caption } = req.body;

  if (!req.file || !user_id) {
    return res.status(400).json({ error: 'Media file and user_id are required' });
  }

  try {
    const fileExt = path.extname(req.file.originalname);
    const fileName = `story_${uuidv4()}${fileExt}`;
    const filePath = `${user_id}/${fileName}`;

    const { error: uploadError } = await supabase.storage
      .from('instagram-stories')
      .upload(filePath, req.file.buffer, {
        contentType: req.file.mimetype,
        upsert: false
      });

    if (uploadError) throw uploadError;

    const { data: signed } = await supabase.storage
      .from('instagram-stories')
      .createSignedUrl(filePath, 60 * 60 * 24); 

    const media_url = signed?.signedUrl;

    const { error: insertError } = await supabase
      .from('stories')
      .insert([{ user_id, media_url, caption }]);

    if (insertError) throw insertError;

    res.json({ message: 'Story uploaded successfully' });
  } catch (error) {
    console.error('Upload error:', error);
    res.status(500).json({ error: 'Failed to upload story' });
  }
});


router.get('/:user_id', async (req, res) => {
  const { user_id } = req.params;

  try {
    const { data, error } = await supabase
      .from('stories')
      .select(`
        id,
        media_url,
        caption,
        created_at,
        expires_at,
        users ( username, profile_pic )
      `)
      .eq('user_id', user_id)
      .gt('expires_at', new Date().toISOString()); 

    if (error) throw error;

    res.json(data);
  } catch (error) {
    console.error('Fetch error:', error);
    res.status(500).json({ error: 'Failed to fetch stories' });
  }
});


module.exports = router;
