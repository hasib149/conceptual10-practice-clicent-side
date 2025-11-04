import React from "react";
import NavBar from "../Components/Navbar";
import { Outlet } from "react-router";

const Mainlayout = () => {
  return (
    <div>
      <NavBar></NavBar>
      <Outlet></Outlet>
    </div>
  );
};

export default Mainlayout;
