import React from "react";
import { createBrowserRouter } from "react-router"; // ✅ use react-router-dom
import { App } from "./App";
import { Home } from "./Pages/Home";
import { AllPosts } from "./Pages/AllPosts";
import { About } from "./Pages/About";
import { Login } from "./Pages/Login";
import { Contact } from "./Pages/Contact";
import { Protected } from "./Pages/Protected";
import { Search } from "./Pages/Search";
import { CreatePosts } from "./Pages/CreatePosts";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      { index: true, element: <Home /> },
      {
        path: "AllPosts/:postId?",
        element: <Protected element={<AllPosts />} />,
      }, // allow optional postId
     
      { path: "About", element: <About /> },
      { path: "Login", element: <Login /> },
      { path: "Contact", element: <Contact /> },
      { path: "CreatePosts", element: <CreatePosts /> },
    ],
  },
]);
