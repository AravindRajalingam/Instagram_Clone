import React, { useEffect, useRef } from 'react';
import Sidebar from './Sidebar';
import { useState } from 'react';
import SavedPosts from './SavedPosts';
import TaggedPosts from './TaggedPosts';
import { Link, useNavigate } from 'react-router-dom';

function ProfilePage() {
  const [userpost,setUserpost]=useState([]);
  const [activeTab, setActiveTab] = useState('posts');
  const navigate=useNavigate();
  useEffect(()=>{
     fetchProfilePosts();
  },[]);
  const fetchProfilePosts=async()=>{
    try {
      const user_id=sessionStorage.getItem('id');
      const res=await fetch(`http://localhost:5000/api/profile/${user_id}`)
      const data=await res.json();
      setUserpost(data);
     } catch (error) {
      console.log('Error fetching posts:',error);
     }
  };
  const fileInputRef = useRef(null);
  const handleImageClick = () => {
    fileInputRef.current.click();
  };

  const handleFileChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const user_id = sessionStorage.getItem('id');
    const formData = new FormData();
    formData.append('user_id', user_id);
    formData.append('profile_pic', file);
    console.log(formData);

    const res = await fetch('http://localhost:5000/api/profile/update', {
      method: 'POST',
      body: formData
    });

    const data = await res.json();
    if (res.ok) {
      sessionStorage.setItem('profile_pic', data.profile_pic); 
      window.location.reload(); 
    } else {
      alert(data.message || 'Failed to update profile picture');
    }
  };

  const profilePic = sessionStorage.getItem('profile_pic');
  
  const handleLogout = () =>{
    try {
      sessionStorage.clear();
      navigate('/')
    } catch (error) {
      console.log(error);
    }
  }
  return (
    <div className="bg-white flex-grow-1" style={{ minHeight: '100vh', overflowY: 'auto' }}>

      <Sidebar />

      <div className='d-flex flex-column flex-md-row justify-content-center align-items-center gap-3 profile-container'>

  <div onClick={handleImageClick} style={{ cursor: 'pointer' }}>
    {
      !profilePic || profilePic === '' ? (
        <div className='rounded-circle profile d-flex justify-content-center align-items-center'>
          <i className="bi bi-camera-fill" style={{ fontSize: '60px', color: 'white' }}></i>
        </div>
      ) : (
        <img src={profilePic} alt='profile' className='rounded-circle profile bg-white' />
      )
    }
  </div>

  <input
    type="file"
    ref={fileInputRef}
    onChange={handleFileChange}
    accept="image/*"
    style={{ display: 'none' }}
  />

  <div className='d-flex flex-column justify-content-center align-items-center p-1 user-details'>
    <div className='d-flex flex-column flex-lg-row justify-content-center align-items-center gap-2 text-center'>
      <p className='fs-3 m-2'>{sessionStorage.getItem('user')}</p>
      <button className='btn text-white' style={{ backgroundColor: 'gray' }}>Edit profile</button>
      <button className='btn text-white' style={{ backgroundColor: 'gray' }} onClick={handleLogout}>Log out</button>
      <i className="bi bi-gear fs-3" style={{ cursor: 'pointer' }}></i>
    </div>

    <div className='d-flex gap-4 align-items-center mt-3'>
      <span className='fs-5'><b>{userpost.length > 0 ? userpost.length : 0}</b> posts</span>
      <span className='fs-5'><b>2</b> followers</span>
      <span className='fs-5'><b>7</b> following</span>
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
            <i className="bi bi-camera" style={{fontSize:'60px',marginLeft:'340px'}}></i>
            <p style={{fontSize:'30px',marginLeft:'280px'}}><b>Share Photos</b></p>
            <p style={{marginLeft:'200px'}}>When you share photos, they will appear on your profile.</p>
            <Link to='/upload' style={{textDecoration:'none',marginLeft:'280px'}}>Share your first photo</Link>
        </div>}
      </div>
    </div>
  }
  {activeTab === 'saved' && <SavedPosts />}
  {activeTab === 'tagged' && <TaggedPosts />}
</div>

    </div>
  );
}

export default ProfilePage;
