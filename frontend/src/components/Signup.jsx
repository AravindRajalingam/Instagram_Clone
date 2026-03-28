import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function Signup() {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fullname, setFullname] = useState("");
  const [signuploading,setSignuploading]=useState(false);
  const [error, setError] = useState(false);
  const navigate = useNavigate();
  const handleSignup = async (event) => {
    event.preventDefault();
   setError(false);
   setSignuploading(true);
    try {
      
      const res = await fetch("http://localhost:5000/api/auth/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password, name: fullname, username }), // you can also send name/username if needed
      });
      
      const data = await res.json();
      
      if (!res.ok) {
        console.error("Signup error:", data.error);
        setError(true);
        return;
      }
      setError(false);
      navigate("/");
    } catch (error) {
      console.error("Signup failed:", error);
      setError(true);
    }finally{
      setSignuploading(false);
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
          <div className="text-white d-flex align-items-center flex-column">
            <p className="text-center" style={{ color: "gray" }}>
              Sign up to see photos and videos from your friends.
            </p>
            <button
              type="submit"
              className="btn btn-primary w-100"
              onClick={() => handleLogin(event)}
            >
              <img
                src="src\assets\facebook.png"
                alt="facebook-logo"
                className="mx-2"
                style={{ width: "6%", cursor: "pointer" }}
              />
              Log in with Facebook
            </button>
          </div>
          <div className="text-center justify-content-center mt-3 d-flex">
            <hr className="w-25 text-center text-white mt-4" />
            <p className="text-center m-3 text-white">OR</p>
            <hr className="w-25 text-center text-white mt-4" />
          </div>
          {error && <p className="text-center text-danger">Error occured during signup proccess.<br/>Try again.</p>}
          <form>
            <div className="mb-1 p-2">
              <input
                type="email"
                className="form-control"
                id="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Mobile number or Email"
                required
              />
            </div>
            <div className="mb-1 p-2">
              <input
                type="password"
                className="form-control"
                id="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Password"
                required
              />
            </div>
            <div className="mb-1 p-2">
              <input
                type="text"
                className="form-control"
                id="name"
                value={fullname}
                onChange={(e) => setFullname(e.target.value)}
                placeholder="Fullname"
                required
              />
            </div>
            <div className="mb-1 p-2">
              <input
                type="text"
                className="form-control"
                id="username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Username"
                required
              />
            </div>
            <div className="text-white d-flex align-items-center flex-column">
              <p
                className="text-center"
                style={{ color: "gray", fontSize: "0.8rem" }}
              >
                People who use our service may have uploaded your contact
                information to Instagram.
                <a href="#" style={{ textDecoration: "none" }}>
                  Learn More
                </a>
              </p>
            </div>
            <div className="text-white d-flex align-items-center flex-column">
              <p
                className="text-center"
                style={{ color: "gray", fontSize: "0.8rem" }}
              >
                By signing up, you agree to our{" "}
                <a href="#" style={{ textDecoration: "none" }}>
                  Terms
                </a>
                ,
                <a href="#" style={{ textDecoration: "none" }}>
                  Privacy Policy
                </a>{" "}
                and{" "}
                <a href="#" style={{ textDecoration: "none" }}>
                  Cookies Policy
                </a>
                .
              </p>
            </div>
            <div className="text-center mt-3">
              <button
                type="submit"
                className="btn btn-primary w-75"
                onClick={() => handleSignup(event)}
              >
                {signuploading?<span>Processing...</span>:<span>Sign up</span>}
              </button>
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
            Have an account?
            <Link to="/" className="p-1" style={{ textDecoration: "none" }}>
              Log in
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
          style={{ width: "10%", height: "50%" }}
        />
        <img
          src="src\assets\microsoft.png"
          alt="Google Play"
          className="mx-3"
          style={{ width: "8%", height: "40%" }}
        />
      </div>
    </>
  );
}

export default Signup;
