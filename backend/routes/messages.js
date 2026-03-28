const express = require('express');
const router = express.Router();
const supabase = require('../supabaseClient');

// Send message
router.post('/', async (req, res) => {
  const { sender_id, receiver_id, message_text, media_url } = req.body;
  const { data, error } = await supabase.from('messages').insert([{ sender_id, receiver_id, message_text, media_url }]);
  if (error) return res.status(400).json({ error });
  res.json(data);
});

// Get messages between two users
router.get('/', async (req, res) => {
  const { user1, user2 } = req.query;
  const { data, error } = await supabase
    .from('messages')
    .select('*')
    .or(`and(sender_id.eq.${user1},receiver_id.eq.${user2}),and(sender_id.eq.${user2},receiver_id.eq.${user1})`)
    .order('created_at', { ascending: true });

  if (error) return res.status(400).json({ error });
  res.json(data);
});

// Add in your /api/messages route file
router.get('/inbox/:receiver_id', async (req, res) => {
  const { receiver_id } = req.params;

  const { data, error } = await supabase
    .from('messages')
    .select('sender_id, users!messages_sender_id_fkey(username)')
    .eq('receiver_id', receiver_id)
    .neq('sender_id', receiver_id) 
    .order('created_at', { ascending: false });

  if (error) return res.status(400).json({ error });

  const uniqueSenders = Array.from(new Set(data.map(m => m.sender_id))).map(id => ({
    sender_id: id
  }));

  res.json(uniqueSenders);
});


module.exports = router;
