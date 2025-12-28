import React from "react";
import { Nav } from "./components/Nav";
import { Outlet } from "react-router";

export const App = () => {
  return (
    <div>
      
      <Nav />
      <Outlet />
    </div>
  );
};
