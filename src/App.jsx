import React from "react";

// react-router!
import { Routes, Route } from "react-router-dom";

// pages!
import Login from "./pages/Login";
import SignUp from "./pages/SignUp";

import HomePage from "./pages/HomePage";

const App = () => {
  return (
    <>
      <Routes>
        <Route index element={<Login />} />
        <Route path="/signUp" element={<SignUp />} />
        <Route path="/home" element={<HomePage />} />
      </Routes>
    </>
  );
};

export default App;
