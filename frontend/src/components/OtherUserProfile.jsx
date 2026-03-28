import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import Sidebar from './Sidebar';
import User from '../assets/user.png';
import SavedPosts from './SavedPosts';
import TaggedPosts from './TaggedPosts';
import Chat from './Chat';

function OtherUserProfile() {
  const {id}=useParams();
  const [userpost,setUserpost]=useState([]);
  const [activeTab, setActiveTab] = useState('posts');
  const [userData, setUserData] = useState({});
  const [followers, setFollowers] = useState([]);
  const [following, setFollowing] = useState([]);
  const [isfollowing,setIsfollowing]=useState(false);
  const [showChat, setShowChat] = useState(false);
  const user_id = sessionStorage.getItem("id");
  const navigate=useNavigate();
  useEffect(()=>{
      fetchProfilePosts();
      fetchUserData();
      checkfollow();
      getFollowing();
   },[]);
   useEffect(()=>{
    fetchFollowers();
   },[isfollowing])
   const fetchProfilePosts=async()=>{
     try {
       const user_id=id;
       const res=await fetch(`http://localhost:5000/api/profile/${user_id}`)
       const data=await res.json();
       setUserpost(data);
      } catch (error) {
       console.log('Error fetching posts:',error);
      }
   };
   const fetchUserData = async () => {
     try {
       const res = await fetch(`http://localhost:5000/api/users/${id}`);
       const data = await res.json();
       setUserData(data);
     } catch (error) {
       console.error('Error fetching user data:', error);
     }
   }
   const fetchFollowers = async () =>{
    try {
        const res = await fetch(`http://localhost:5000/api/followers/${id}`);
        const data = await res.json();
        setFollowers(data);
    } catch (error) {
        console.error('Error fetching followers:', error);
    }
   }
   const checkfollow = async () => {
  try {
    const res = await fetch(`http://localhost:5000/api/followers/check/${user_id}/${id}`);
    const data = await res.json();
    setIsfollowing(data);
  } catch (error) {
    console.log('Error checking follow', error);
  } 
};

  const handleFollow = async () => {
    try {
      await fetch(`http://localhost:5000/api/followers`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          follower_id: user_id,
          following_id: id
        })
      });
      setIsfollowing(true);
    } catch (error) {
      console.error('Error following user:', error);
    }
  };
  const handleUnfollow = async () => {
    try {
      await fetch(`http://localhost:5000/api/followers/${user_id}/${id}`, {
        method: 'DELETE'
      });
      setIsfollowing(false);
    } catch (error) {
      console.error('Error unfollowing user:', error);
    }
  };
  const getFollowing = async () => {
    try {
      const res = await fetch(`http://localhost:5000/api/followers/following/${user_id}`);
  const data = await res.json();
  setFollowing(data);
    } catch (error) {
      console.log(error);
    } 
};

  return (
    <>
         <div className="bg-white flex-grow-1" style={{ minHeight: '100vh', overflowY: 'auto' }}>

      <Sidebar />

      <div className='d-flex flex-column flex-md-row justify-content-center align-items-center gap-3 profile-container'>

  <div style={{ cursor: 'pointer' }}>
    {
      !userData.profile_pic || userData.profile_pic === '' ? (
        <img src={User} alt='profile' className='rounded-circle profile bg-white' />
      ) : (
        <img src={userData.profile_pic} alt='profile' className='rounded-circle profile bg-white' />
      )
    }
  </div>


  <div className='d-flex flex-column justify-content-center align-items-center p-1 user-details'>
    <div className='d-flex flex-column flex-lg-row justify-content-center align-items-center gap-2 text-center'>
      <p className='fs-3 m-2'>{userData.username}</p>
      <button className='btn text-white' style={{ backgroundColor: isfollowing?'gray':'blue' }} onClick={isfollowing?handleUnfollow:handleFollow}>{isfollowing?<span>Following</span>:<span>Follow</span>}</button>
      {isfollowing && (
        <button
          className="btn text-white"
          style={{ backgroundColor: 'gray' }}
          onClick={() => setShowChat(true)}
        >
          Message
        </button>
      )}
      <i
              className="bi bi-three-dots"
              style={{ cursor: "pointer"}}
            ></i>

        {showChat && (
        <div className='overlayStyle'>
          <div className='popupStyle'>
            <button
              onClick={() => setShowChat(false)}
              style={{
                position: 'absolute',
                top: 10,
                right: 15,
                border: 'none',
                background: 'transparent',
                fontSize: '1.5rem',
                cursor: 'pointer'
              }}
            >
              &times;
            </button>
            <Chat senderId={user_id} receiverId={id} />
          </div>
        </div>
      )}
    </div>

    <div className='d-flex gap-4 align-items-center mt-3'>
      <span className='fs-5'><b>{userpost.length > 0 ? userpost.length : 0}</b> posts</span>
      <span className='fs-5'><b>{followers.length>0?followers.length:0}</b> followers</span>
      <span className='fs-5'><b>{following.length>0?following.length:0}</b> following</span>
    </div>
  </div>

</div>

      <div className='d-flex flex-column justify-content-center rounded-circle highlight'>
        <i className="bi bi-plus-circle-fill d-flex justify-content-center" style={{ fontSize: '70px' }}></i>
        <p className='d-flex justify-content-center'><b>New</b></p>
      </div>

      <div className='d-flex justify-content-center mt-5'>
  <div className='d-flex flex-wrap justify-content-center gap-5 pb-2 w-100 tab-bar'>
    <div className='text-center tab-icon' style={{ cursor: 'pointer' }} onClick={() => setActiveTab('posts')}>
      <i className={`bi bi-grid-3x3 fs-3 ${activeTab === 'posts' ? 'text-dark border-bottom border-dark' : 'text-secondary'}`}></i>
    </div>
    <div className='text-center tab-icon' style={{ cursor: 'pointer' }} onClick={() => setActiveTab('saved')}>
      <i className={`bi bi-bookmark fs-3 ${activeTab === 'saved' ? 'text-dark border-bottom border-dark' : 'text-secondary'}`}></i>
    </div>
    <div className='text-center tab-icon' style={{ cursor: 'pointer' }} onClick={() => setActiveTab('tagged')}>
      <i className={`bi bi-person-square fs-3 ${activeTab === 'tagged' ? 'text-dark border-bottom border-dark' : 'text-secondary'}`}></i>
    </div>
  </div>
</div>



      <div className='d-flex justify-content-center'>
  <hr className="w-50 text-center text-dark mt-0" />
</div>

<div className="container mt-4 ">
  {activeTab === 'posts' && 
      <div className="container mt-4" >
      <div className="row g-2 post-container">
        {userpost.length>0?userpost.map((post, index) => (
          <div key={index} className="col-4 col-md-4 col-sm-6 col-12">
            <div className="position-relative post-item">
              {post.media_type=='image'?(<img
                src={post.media_url}
                alt="post"
                className="img-fluid w-100 h-100 object-fit-cover"
                style={{ aspectRatio: '1 / 1', borderRadius: '5px' }}
              />):(<video controls className='w-100 rounded'>
                 <source src={post.media_url} type="video/mp4" />
              </video>)}

              {post.media_type=='image'&&<div className="post-overlay d-flex justify-content-center align-items-center">
                <i className="bi bi-heart-fill text-white mx-2"></i>
                <i className="bi bi-chat-fill text-white mx-2"></i>
              </div>}
            </div>
          </div>
        )):<div className='d-flex flex-column'>
            <p className='text-center'>No posts available</p>
        </div>}
      </div>
    </div>
  }
  {activeTab === 'saved' && <SavedPosts />}
  {activeTab === 'tagged' && <TaggedPosts />}
</div>

    </div>
    </>
  )
}

export default OtherUserProfile