const express = require('express');
const router = express.Router();
const supabase = require('../supabaseClient');

// Like a post

router.post('/', async (req, res) => {
  const { user_id, post_id } = req.body;

  try {
    // Check if already liked
    const { data: existingLike } = await supabase
      .from('likes')
      .select('*')
      .eq('user_id', user_id)
      .eq('post_id', post_id)
      .maybeSingle();

    if (existingLike) {
      return res.status(409).json({ message: 'Already liked' });
    }

    // Insert into likes
    await supabase.from('likes').insert([{ user_id, post_id }]);

    // Increment post's like count
    await supabase.rpc('increment_likes', { pid: post_id });

    // ✅ Fetch updated like count
    const { data: updatedPost } = await supabase
      .from('posts')
      .select('likes')
      .eq('id', post_id)
      .single();

    res.status(200).json({ message: 'Liked', likes: updatedPost.likes });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to like post' });
  }
});


// GET /api/likes/user/:user_id
router.get('/user/:user_id', async (req, res) => {
  const { user_id } = req.params;

  const { data, error } = await supabase
    .from('likes')
    .select('post_id')
    .eq('user_id', user_id);

  if (error) {
    return res.status(500).json({ error: error.message });
  }

  const likedPostIds = data.map(item => item.post_id);
  res.json(likedPostIds);
});


// DELETE like
router.delete('/', async (req, res) => {
  const { user_id, post_id } = req.body;

  try {
    await supabase
      .from('likes')
      .delete()
      .eq('user_id', user_id)
      .eq('post_id', post_id);

    await supabase.rpc('decrement_likes', { pid: post_id });

    const { data: updatedPost } = await supabase
      .from('posts')
      .select('likes')
      .eq('id', post_id)
      .single();

    res.status(200).json({ message: 'Unliked', likes: updatedPost.likes });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to unlike post' });
  }
});



module.exports = router;
