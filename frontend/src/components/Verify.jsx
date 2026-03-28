import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";

function Verify() {
  const navigate = useNavigate();
  useEffect(async () => {
    const access_token = new URLSearchParams(window.location.search).get(
      "access_token"
    );

    const res = await fetch("http://localhost:5000/api/verify", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${access_token}`,
        "Content-Type": "application/json",
      },
    });
   navigate('/')
  }, []);
  return <div>Verifying....</div>;
}

export default Verify;
