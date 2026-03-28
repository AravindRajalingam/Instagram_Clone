const express = require('express');
const router = express.Router();
const supabase = require('../supabaseClient');

// POST /login
router.post('/login', async (req, res) => {
  const { email, password } = req.body;

  const { data, error } = await supabase.auth.signInWithPassword({ email, password });

  if (error) {
    return res.status(401).json({ error: 'Invalid email or password' });
  }

  const user = data.user;
  if (!user.email_confirmed_at) {
    return res.status(403).json({ error: 'Please verify your email before logging in.' });
  }
  const { data: profile, error: profileError } = await supabase
    .from('users')
    .select('*')
    .eq('id', user.id)
    .single();

  if (profileError) {
    return res.status(500).json({ error: 'User profile not found' });
  }

  res.json({
    message: 'Login successful',
    user: {
      id: user.id,
      email: user.email,
      username: profile.username,
      profile_pic: profile.profile_pic,
    },
    session: data.session, // contains access_token, refresh_token, etc.
  });
});


// POST /api/auth/signup
router.post('/signup', async (req, res) => {
  const { email, password, name,username } = req.body;

  // Sign up user in Supabase Auth
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      emailRedirectTo: 'http://localhost:5173/verify',
      data: {
        username,
        name
      },
    },
  });

  if (error) {
    return res.status(400).json({ error: error.message });
  }

  const user = data.user;
 
  const { error: insertError } = await supabase
    .from('users')
    .insert({
      id: user.id,
      username,
      name,
      profile_pic: '', // optional default
    });

  if (insertError) {
    return res.status(500).json({ error: 'Failed to store user profile' });
  }

  res.status(200).json({ message: 'Signup successful. Please verify your email.' });
});

router.post('/verify', async (req, res) => {
  const token = req.headers.authorization?.split(' ')[1];

  if (!token) return res.status(400).json({ error: 'No token provided' });

  // Validate token and get user session
  const { data: { user }, error } = await supabase.auth.getUser(token);

  if (error) return res.status(401).json({ error: 'Invalid token' });

  
  res.json({ message: 'User verified and stored', user });
});

module.exports = router;
