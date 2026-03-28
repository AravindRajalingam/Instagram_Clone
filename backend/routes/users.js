const express = require('express');
const router = express.Router();
const supabase = require('../supabaseClient');

// Get user by ID
router.get('/:id', async (req, res) => {
  const { id } = req.params;
  const { data, error } = await supabase.from('users').select('*').eq('id', id).single();
  if (error) return res.status(400).json({ error });
  res.json(data);
});
router.get('/',async(req,res)=>{
  const {data,error}=await supabase.from('users').select('*');
  if(error) return res.status(400).json({error});
  res.json(data);
})
// Create user (after auth)
router.post('/', async (req, res) => {
  const { id, username, name, bio, profile_pic } = req.body;
  const { data, error } = await supabase.from('users').insert([{ id, username, name, bio, profile_pic }]);
  if (error) return res.status(400).json({ error });
  res.json(data);
});

module.exports = router;
