const express = require('express');
const multer = require('multer');
const { v4: uuidv4 } = require('uuid');
const path = require('path');
const supabase = require('../supabaseClient');
const router = express.Router();

const storage = multer.memoryStorage();
const upload = multer({ storage });

router.post('/update', upload.single('profile_pic'), async (req, res) => {
  const { user_id, name, username, bio } = req.body;
  let profile_pic_url = null;

  try {
    // 1. Upload profile picture if exists
    if (req.file) {
      const fileExt = path.extname(req.file.originalname);
      const fileName = `profile_${uuidv4()}${fileExt}`;
      const filePath = `${user_id}/${fileName}`;

      const { error: uploadError } = await supabase.storage
        .from('instagram-profile')
        .upload(filePath, req.file.buffer, {
          contentType: req.file.mimetype,
          upsert: true
        });

      if (uploadError) throw uploadError;

      const { data: signed } = await supabase.storage
        .from('instagram-profile')
        .createSignedUrl(filePath, 60 * 60 * 24 * 7);

      profile_pic_url = signed.signedUrl;
    }

    // 2. Update users table
    const updateFields = {};
if (name !== undefined) updateFields.name = name;
if (username !== undefined) updateFields.username = username;
if (bio !== undefined) updateFields.bio = bio;
if (profile_pic_url) updateFields.profile_pic = profile_pic_url;


    const { error: updateError } = await supabase
      .from('users')
      .update(updateFields)
      .eq('id', user_id);

    if (updateError) throw updateError;

    res.json({ message: 'Profile updated successfully.',profile_pic: profile_pic_url });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to update profile' });
  }
});

router.get('/:id',async (req,res)=>{
  const id=req.params.id;
  const {data,error}=await supabase.from('posts').select('*').eq('user_id',id).order('created_at',{ascending:false})
  if(error) return res.status(500).json({error:error.message});

  res.status(201).json(data);
})

module.exports = router;
