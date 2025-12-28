import React, { createContext, useState } from "react";

export const Authcontext = createContext();

export const AuthProvider = ({ children }) => {
  const [isAuthenticated, setisAuthenticated] = useState(false);
  const [Posts, setPosts] = useState([
    {
      id: 1,
      title: "Introduction to React",
      content: "Content of post 1",
      
    },
    {
      id: 2,
      title: "Understanding React Router",
      content: "Content of post 2",
      
    },
    { id: 3, title: "React Hooks in Depth", content: "Content of post 3" },
  ]);

  const AddPost = (post) => {
    let newPost;
    setPosts((prevPosts) => {
      const newId = prevPosts.length
        ? Math.max(...prevPosts.map((p) => p.id)) + 1
        : 1;
      newPost = { ...post, id: newId };
      return [...prevPosts, newPost];
    });
    return newPost;
  };

  const login = () => setisAuthenticated(true);
  const logout = () => setisAuthenticated(false);

  return (
    <Authcontext.Provider
      value={{ isAuthenticated, login, logout, Posts, AddPost }}
    >
      {children}
    </Authcontext.Provider>
  );
};
