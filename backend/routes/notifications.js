const express = require('express');
const router = express.Router();
const supabase = require('../supabaseClient');

// Add notification
router.post('/', async (req, res) => {
  const { user_id, actor_id, type, post_id } = req.body;
  const { data, error } = await supabase.from('notifications').insert([{ user_id, actor_id, type, post_id }]);
  if (error) return res.status(400).json({ error });
  res.json(data);
});

// Get notifications
router.get('/:user_id', async (req, res) => {
  const { user_id } = req.params;
  const { data, error } = await supabase.from('notifications').select('*').eq('user_id', user_id).order('created_at', { ascending: false });
  if (error) return res.status(400).json({ error });
  res.json(data);
});

module.exports = router;
