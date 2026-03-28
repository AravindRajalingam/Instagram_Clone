import React, { useEffect, useState } from "react";
import User from '../assets/user.png';
import { useNavigate } from "react-router-dom";
import Header from '../assets/header1.png';
import HomeIcon from '../assets/home.png';
import Instagram from '../assets/instagram.png';
import SearchIcon from '../assets/search.png';
import ExploreIcon from '../assets/compass.png';
import ReelIcon from '../assets/reel.png';
import MessageIcon from '../assets/paper-plane.png';
import NotificationIcon from '../assets/heart.png';
import UploadIcon from '../assets/add.png';
import MetaIcon from '../assets/rec.png';
import ThreadIcon from '../assets/threads.png';
import MoreIcon from '../assets/menu.png';

function Sidebar() {
  const navigate=useNavigate();
  const [profilepicexist,setProfilepicexist]=useState(false);
  useEffect(()=>{
    if(sessionStorage.getItem('profile_pic')!=''){
    setProfilepicexist(true);
  }
  },[]);
  
  return (
    <>
      <div className="position-fixed bg-white justify-content-center sidebar-container">
        <img
          className="text-center header-logo"
          src={Header}
          alt="Header"
        />
        <img className="text-center header-logo1"
          src={Instagram}
          alt="Header-logo" />
        <div className="text-dark d-flex sidebar-element" onClick={()=>navigate('/home')}>
          <img src={HomeIcon} alt="Home" />
          <p>Home</p>
        </div>
        <div className="text-dark d-flex sidebar-element">
          <img
            src={SearchIcon}
            alt="Search"
           
          />
          <p>Search</p>
        </div>
        <div className="text-dark d-flex sidebar-element">
          <img
            src={ExploreIcon}
            alt="explore"
            
          />
          <p>Explore</p>
        </div>
        <div className="text-dark d-flex sidebar-element">
          <img src={ReelIcon} alt="reels"  />
          <p>Reels</p>
        </div>
        <div className="text-dark d-flex sidebar-element" onClick={()=>navigate('/message/inbox')}>
          <img
            src={MessageIcon}
            alt="messages"
            
          />
          <p>Messages</p>
        </div>
        <div className="text-dark d-flex sidebar-element">
          <img
            src={NotificationIcon}
            alt="notify"
          />
          <p>Notifications</p>
        </div>
        <div className="text-dark d-flex sidebar-element" onClick={()=>navigate('/upload')}>
          <img src={UploadIcon} alt="add"  />
          <p>Create</p>
        </div>
        <div className="text-dark d-flex sidebar-element" onClick={()=>navigate('/profile')}>
          <img
            src={profilepicexist?sessionStorage.getItem('profile_pic'):User}
            alt="profile"
            className="rounded-circle"
            style={{width:'35px',height:'35px'}}
          />
          <p>Profile</p>
        </div>
        <div className="text-dark d-flex sidebar-element">
          <img src={MetaIcon} alt="meta"  />
          <p>Meta AI</p>
        </div>
        <div className="text-dark d-flex sidebar-element">
          <img
            src={ThreadIcon}
            alt="threads"
            
          />
          <p>Threads</p>
        </div>
        <div className="text-dark d-flex sidebar-element">
          <img src={MoreIcon} alt="more"  />
          <p>More</p>
        </div>
      </div>
    </>
  );
}

export default Sidebar;
