import React, { useEffect, useState } from 'react';
import User from '../assets/user.png';

function Stories() {
  const [stories, setStories] = useState([]);
  const user_id=sessionStorage.getItem('id');
  const fetchStories = async () => {
    try {
      const res = await fetch(`http://localhost:5000/api/stories/${user_id}`);
      const data = await res.json();
      setStories(data);
    } catch (err) {
      console.error('Error loading stories:', err);
    }
  };

  useEffect(() => {
    fetchStories();
  }, []);

  return (
    <div className="d-flex overflow-auto px-3 py-3 story-scroll rounded bg-white mt-3">
      {stories.map((story) => (
        <div className="text-center me-4 position-relative" key={story.id}>
          <div className="story-ring">
            <img
              src={story.users?.profile_pic||User}
              alt={story.users?.username || 'story'}
              className="rounded-circle story-img"
            />
          </div>
          <small className="d-block mt-1 text-truncate" style={{ maxWidth: '70px' }}>
            {story.users?.username || 'user'}
          </small>
        </div>
      ))}
    </div>
  );
}

export default Stories;
