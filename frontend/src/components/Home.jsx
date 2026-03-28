import React from "react";
import Sidebar from "./Sidebar";
import Feed from "./Feed";
import Suggestions from "./Suggestions";

function Home() {
  return (
    <>
      <div className="d-flex text-dark bg-white min-vh-100">
       <div className="w-20"><Sidebar/></div>
       <div className="w-50"><Feed/></div>
       <div className="w-30"><Suggestions/></div>
      </div>
    </>
  );
}

export default Home;
