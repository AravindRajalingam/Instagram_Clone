import React, { useEffect, useState } from 'react'
import User from '../assets/user.png';
import { useNavigate } from 'react-router-dom';
import OtherUserProfile from './OtherUserProfile';


function Suggestions() {
  const profile_pic=sessionStorage.getItem('profile_pic');
  const username=sessionStorage.getItem('user');
  const currentUserId = sessionStorage.getItem('id');
  const navigate=useNavigate();
  const [otherusers,setOtherusers]=useState([]);
  useEffect(()=>{
     fetchUsers();
  },[]);
  const fetchUsers =async()=>{
    try {
      const res=await fetch('http://localhost:5000/api/users');
      const data=await res.json();
setOtherusers(data.filter(user => user.id !== currentUserId));
     } catch (error) {
      console.log(error);
     }
  }

  return (
    <>
      <div className='d-flex flex-column m-4'>

  <div className='d-flex align-items-center gap-3'>
    <img 
      src={profile_pic!=''?profile_pic:User} 
      alt='Profile' 
      style={{ width: '50px', height: '50px', borderRadius: '50%', cursor: 'pointer' }} 
    />
    <span 
        onClick={() => navigate('/profile')} 
        style={{ cursor: 'pointer', fontWeight: 'bold' }}
      >
        {username}
      </span> 
      <span 
      className='mx-auto'
        onClick={() => navigate('/')} 
        style={{ fontSize: '14px', color: 'blue', cursor: 'pointer' }}
      >
        Switch
      </span>
    
  </div>

  <div className='d-flex justify-content-between mt-4'>
    <span style={{ color: 'gray', fontWeight: 500 }}>Suggested for you</span>
    <span style={{ cursor: 'pointer', fontSize: '14px' }}><b>See all</b></span>
  </div>
  <div className='d-flex flex-column mt-4'>
  {
    otherusers.map(user => (
      <div key={user.id} className="d-flex align-items-center gap-2 mb-2" onClick={()=>{navigate(`/user/${user.id}`)}}>
        <img
          src={user.profile_pic !== '' ? user.profile_pic : User}
          alt="Profile"
          style={{ width: '50px', height: '50px', borderRadius: '50%', cursor: 'pointer' }}
        />
        <div>
          <p className="mb-0" style={{cursor:'pointer'}}><b>{user.username}</b></p>
        </div>
        <span className='ms-auto' style={{ fontSize: '14px', color: 'blue', cursor: 'pointer' }}>Follow</span>
      </div>
    ))
  }
</div>

 
</div>

    </>
  )
}

export default Suggestions;