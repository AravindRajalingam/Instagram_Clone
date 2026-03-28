const express = require('express');
const router = express.Router();
const supabase = require('../supabaseClient');

// Add comment
router.post('/', async (req, res) => {
  const { user_id, post_id, comment_text } = req.body;
  const { data, error } = await supabase.from('comments').insert([{ user_id, post_id, comment_text }]);
  if (error) return res.status(400).json({ error });
  res.json(data);
});

// Get comments by post
router.get('/:post_id', async (req, res) => {
  const { post_id } = req.params;
  const { data, error } = await supabase.from('comments').select('*').eq('post_id', post_id);
  if (error) return res.status(400).json({ error });
  res.json(data);
});

module.exports = router;
