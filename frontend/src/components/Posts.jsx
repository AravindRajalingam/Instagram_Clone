import React, { useEffect, useState } from "react";
import User from '../assets/user.png';
import Verified from '../assets/checklist.png';
import Loading from '../assets/work-in-progress.gif'

function Posts() {
  const [posts, setPosts] = useState([]);
  const [likedPosts, setLikedPosts] = useState([]);
  const [loading,setLoading]=useState(false);
  const [error,setError]=useState(false);
  const user_id = sessionStorage.getItem("id");

  useEffect(() => {
    setLoading(true);
    fetchPosts();
  }, []);
  useEffect(() => {
    const fetchLikedPosts = async () => {
      try {
        const res = await fetch(
          `http://localhost:5000/api/likes/user/${user_id}`
        );
        const data = await res.json();
        setLikedPosts(data); 
      } catch (error) {
        console.log("Cannot fetch liked posts", error);
      }
    };

    if (user_id) {
      fetchLikedPosts();
    }
  }, [user_id]);

  const fetchPosts = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/posts");
      const data = await res.json();
      setPosts(data);
      setError(false);
    } catch (error) {
      console.log("Cannot fetch posts", error);
      setError(true);
    }finally{
      setLoading(false);
    }
  };
  const handleLike = async (postId) => {
  const user_id = sessionStorage.getItem('id');

  try {
    if (likedPosts.includes(postId)) {
      // Unlike
      const res = await fetch('http://localhost:5000/api/likes', {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ user_id, post_id: postId }),
      });

      const data = await res.json();

      if (res.ok) {
        setLikedPosts(prev => prev.filter(id => id !== postId));
        setPosts(prevPosts =>
          prevPosts.map(post =>
            post.id === postId ? { ...post, likes: data.likes } : post
          )
        );
      }
    } else {
      // Like
      const res = await fetch('http://localhost:5000/api/likes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ user_id, post_id: postId }),
      });

      const data = await res.json();

      if (res.ok) {
        setLikedPosts(prev => [...prev, postId]);
        setPosts(prevPosts =>
          prevPosts.map(post =>
            post.id === postId ? { ...post, likes: data.likes } : post
          )
        );
      }
    }
  } catch (error) {
    console.error('Error toggling like:', error);
  }
};


 return (
  <div className="d-flex flex-column mx-5 gap-3 p-3">
    {loading ? (
      <div className="d-flex align-items-center justify-content-center">
        <img src={Loading} alt="Loading" style={{ width: '10%' }} />
      </div>
    ) : (
      <span>
        {error ? <p className="text-center text-danger fs-6">Unable to the fetch posts...</p> : posts.map((post) => (
        <div
          key={post.id}
          className="d-flex flex-column gap-2 border rounded p-3 shadow-sm mb-2"
        >
          
          <div className="d-flex align-items-center gap-2">
            <img
              src={post.profile_pic!=''?post.profile_pic:User}
              alt="Profile"
              className="rounded-circle"
              style={{ width: "40px", height: "40px", objectFit: "cover" }}
            />
            <b>{post.username}</b>
            {post.bluetick && (
              <img
                src={Verified}
                alt="Verified"
                style={{ width: "16px" }}
              />
            )}
            <i
              className="bi bi-three-dots ms-auto"
              style={{ cursor: "pointer" }}
            ></i>
          </div>

          
          {post.media_type === "image" ? (
            
            <img
              src={post.media_url}
              alt="post"
              className="img-fluid rounded"
            />
          ) : (
            <video controls className="w-100 rounded">
              <source src={post.media_url} type="video/mp4" />
            </video>
          )}

          
          <div className="d-flex gap-3 align-items-center mt-2">
            <i
              className={
                likedPosts.includes(post.id)
                  ? "bi bi-heart-fill fs-3 text-danger"
                  : "bi bi-heart fs-3"
              }
              style={{ cursor: "pointer" }}
              onClick={() => handleLike(post.id)}
            ></i>

            <i className="bi bi-chat fs-3" style={{ cursor: "pointer" }}></i>
            <i className="bi bi-send fs-3" style={{ cursor: "pointer" }}></i>
            <i
              className="bi bi-bookmark fs-3 ms-auto"
              style={{ cursor: "pointer" }}
            ></i>
          </div>

      
          <b>{post.likes} likes</b>

          
          <div className="d-flex align-items-center gap-2 mt-2">
            <img
              src={post.profile_pic!=''?post.profile_pic:User}
              alt="Profile"
              className="rounded-circle"
              style={{ width: "20px", height: "20px", objectFit: "cover" }}
            />
            <b>{post.username}</b>
            {post.bluetick && (
              <img
                src={Verified}
                alt="Verified"
                style={{ width: "14px" }}
              />
            )}
            <span>|</span>
            <span className="ms-2">{post.caption}</span>
          </div>
        </div>
      ))}
      </span>
    )}
  </div>
);

}

export default Posts;
