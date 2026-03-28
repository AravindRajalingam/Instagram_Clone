import React, { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function Login() {
  const [username,setUsername]=useState('');
  const [email,setEmail]=useState('');
  const [password,setPassword]=useState('');
  const [userDetails,setUserDetails]=useState([]);
  const [error,setError]=useState('');
  const [loginloading,setLoginloading]=useState(false);
  const navigate=useNavigate();

  useEffect(()=>{
    
     if(sessionStorage.getItem('user')!=='undefined' && sessionStorage.length>0){
      navigate('/home');
     }
  },[]);
 const handleLogin = async (event) => {
  event.preventDefault();
  setError('');
  setLoginloading(true);
  try {
    const res = await fetch('http://localhost:5000/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    });

    const data = await res.json();
    setUserDetails(data.user);
    if (!res.ok) {
      setError(data.error || 'Login failed');
      return;
    }
    sessionStorage.setItem('id',data.user.id);
    sessionStorage.setItem('user', data.user.username);
    sessionStorage.setItem('profile_pic', data.user.profile_pic || '');
    
    navigate('/home');
    setEmail('');
    setPassword('');
  } catch (err) {
    console.error(err);
    setError('Something went wrong');
  }finally{
    setLoginloading(false);
  }
};

  return (
    <>
      <div className="d-flex justify-content-center">
        <div
          className="p-4 shadow rounded-1 mt-3"
          style={{
            maxWidth: "400px",
            width: "100%",
            backgroundColor: "black",
            border: "1px solid",
          }}
        >
          <div className="d-flex justify-content-center">
            <img
              src="src\assets\header.png"
              alt="Header"
              className="m-2"
              style={{ width: "50%" }}
            />
          </div>
          {error && (<p className="text-center text-danger">{error}</p>)}
          <form>
            <div className="mb-3 p-2">
              <input
                type="email"
                className="form-control"
                id="email"
                value={email}
                onChange={(e)=>setEmail(e.target.value)}
                placeholder="Phone number,username,or email"
                required
              />
            </div>
            <div className="mb-3 p-2">
              <input
                type="password"
                className="form-control"
                id="password"
                value={password}
                onChange={(e)=>setPassword(e.target.value)}
                placeholder="Password"
                required
              />
            </div>
            <div className="mb-3 form-check">
              <input
                type="checkbox"
                className="form-check-input"
                id="remember"
                
              />
              <label className="form-check-label text-white" htmlFor="remember">
                Remember me
              </label>
            </div>
            <button type="submit" className="btn btn-primary w-100" onClick={()=>handleLogin(event)}>
              {loginloading?<span>Processing...</span>:<span>Login</span>}
            </button>
            <div className="text-center justify-content-center mt-3 d-flex">
              <hr className="w-25 text-center text-white mt-4" />
              <p className="text-center m-3 text-white">OR</p>
              <hr className="w-25 text-center text-white mt-4" />
            </div>
            <div className="text-center mt-3">
              <img
                src="src\assets\facebook.png"
                alt="facebook-logo"
                className="p-1 m-2"
                style={{ width: "10%", cursor: "pointer" }}
              />
              <a
                href="#"
                style={{ textDecoration: "none", fontSize: "1.0rem" }}
              >
                Log in with Facebook
              </a>
              <div className="text-center mt-2">
                <a
                  href="#"
                  className="text-white"
                  style={{ textDecoration: "none", fontSize: "1.01rem" }}
                >
                  Forgot password?
                </a>
              </div>
            </div>
          </form>
        </div>
      </div>
      <div className="d-flex justify-content-center mt-3">
        <div
          className="p-2 shadow rounded-1 mt-3"
          style={{
            maxWidth: "400px",
            width: "100%",
            backgroundColor: "black",
            border: "1px solid",
          }}
        >
          <p className="text-center text-white mt-2">
            Don't have an account?
            <Link to="/signup" className="p-1" style={{ textDecoration: "none" }}>
              Sign up
            </Link>
          </p>
        </div>
      </div>
      <div className="d-flex justify-content-center mt-3">
        <p className="text-center text-white">Get the app.</p>
      </div>
      <div className="d-flex justify-content-center mb-3">
        <img
          src="src\assets\google-play.png"
          alt="Google Play"
          style={{ width: "10%",height:'50%' }}
        />
        <img
          src="src\assets\microsoft.png"
          alt="Google Play"
          className="mx-3"
          style={{ width: "8%",height:'40%' }}
        />
      </div>
    </>
  );
}

export default Login;
