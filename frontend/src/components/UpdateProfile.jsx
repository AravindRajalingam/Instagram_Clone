import React, { useState, useEffect } from 'react';

const UpdateProfile = () => {
  const [profile, setProfile] = useState({
    name: '',
    username: '',
    bio: '',
    profile_pic: null,
  });

  const [previewUrl, setPreviewUrl] = useState('');
  const user_id = sessionStorage.getItem('id'); // Assuming user ID is stored

  useEffect(() => {
    const fetchProfile = async () => {
      const res = await fetch(`http://localhost:5000/api/profile/${user_id}`);
      const data = await res.json();
      setProfile(data);
      setPreviewUrl(data.profile_pic);
    };

    fetchProfile();
  }, [user_id]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setProfile(prev => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    setProfile(prev => ({ ...prev, profile_pic: file }));
    setPreviewUrl(URL.createObjectURL(file));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append('user_id', user_id);
    formData.append('name', profile.name);
    formData.append('username', profile.username);
    formData.append('bio', profile.bio);
    if (profile.profile_pic instanceof File) {
      formData.append('profile_pic', profile.profile_pic);
    }

    const res = await fetch('http://localhost:5000/api/profile/update', {
      method: 'POST',
      body: formData
    });

    const result = await res.json();
    alert(result.message || "Profile updated!");
  };

  return (
    <div className="container mt-5" style={{ maxWidth: '500px' }}>
      <h3 className="mb-4 text-center">Update Profile</h3>
      <form onSubmit={handleSubmit}>
        <div className="mb-3 text-center">
          <img
            src={previewUrl || '/default-avatar.png'}
            alt="Profile Preview"
            className="rounded-circle"
            style={{ width: '100px', height: '100px', objectFit: 'cover' }}
          />
          <input type="file" accept="image/*" onChange={handleFileChange} className="form-control mt-2" />
        </div>

        <div className="mb-3">
          <label className="form-label">Full Name</label>
          <input type="text" className="form-control" name="name" value={profile.name} onChange={handleChange} required />
        </div>

        <div className="mb-3">
          <label className="form-label">Username</label>
          <input type="text" className="form-control" name="username" value={profile.username} onChange={handleChange} required />
        </div>

        <div className="mb-3">
          <label className="form-label">Bio</label>
          <textarea className="form-control" name="bio" value={profile.bio} onChange={handleChange} />
        </div>

        <button type="submit" className="btn btn-primary w-100">Save Changes</button>
      </form>
    </div>
  );
};

export default UpdateProfile;
