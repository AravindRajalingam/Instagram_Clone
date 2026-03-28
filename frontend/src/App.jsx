import React from 'react'
import Login from './components/Login'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Home from './components/Home'
import Signup from './components/Signup'
import Verify from './components/Verify'
import PostUploadPage from './components/Upload'
import UpdateProfile from './components/UpdateProfile'
import ProfilePage from './components/ProfilePage'
import OtherUserProfile from './components/OtherUserProfile'
import MessageInbox from './components/MessageInbox'

function App() {
  const user_id=sessionStorage.getItem('id');
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path='/' element={<Login/>} />
          <Route path='/home' element={<Home/>}/>
          <Route path='/signup' element={<Signup/>}/>
          <Route path='/verify' element={<Verify/>}/>
          <Route path='/upload' element={<PostUploadPage/>}/>
          <Route path='/profile' element={<ProfilePage/>}/>
          <Route path='/user/:id' element={<OtherUserProfile/>}/>
          <Route path='/message/inbox' element={<MessageInbox receiverId={user_id} />}/>

        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App