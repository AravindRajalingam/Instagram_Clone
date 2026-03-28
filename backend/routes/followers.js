const express = require('express');
const router = express.Router();
const supabase = require('../supabaseClient');

// Follow user
router.post('/', async (req, res) => {
  const { follower_id, following_id } = req.body;

  if (follower_id === following_id) {
    return res.status(400).json({ error: 'Users cannot follow themselves' });
  }

  const { data, error } = await supabase
    .from('followers')
    .insert([{ follower_id, following_id }]);

  if (error) {
    if (error.code === '23505') {
      return res.status(409).json({ error: 'Already following this user' });
    }
    return res.status(400).json({ error });
  }

  res.json(data);
});


// Get followers of a user
router.get('/:user_id', async (req, res) => {
  const { user_id } = req.params;
  const { data, error } = await supabase.from('followers').select('*').eq('following_id', user_id);
  if (error) return res.status(400).json({ error });
  res.json(data);
});

router.get('/check/:user_id/:other_id', async (req, res) => {
  const { user_id, other_id } = req.params;

  const { data, error } = await supabase
    .from('followers')
    .select('*')
    .eq('following_id', user_id)
    .eq('follower_id', other_id); 

  if (error) return res.status(400).json({ error });

  res.json(data.length > 0);
});

router.delete('/:user_id/:other_id', async (req, res) => {
  const { user_id, other_id } = req.params;
  const { error } = await supabase
    .from('followers')
    .delete()
    .match({ follower_id: user_id, following_id: other_id });

  if (error) return res.status(400).json({ error });
  res.json({ message: 'Unfollowed successfully' });
});

router.get('/following/:user_id', async (req, res) => {
  const { user_id } = req.params;

  const { data, error } = await supabase
    .from('followers')
    .select('follower_id')
    .eq('following_id', user_id);

  if (error) return res.status(400).json({ error });

  res.json(data); 
});



module.exports = router;
