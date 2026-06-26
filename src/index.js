import './index.css'
import React, { useEffect } from 'react';
import ReactDOM from "react-dom/client";
import { Toaster } from 'react-hot-toast';
import { ToastContainer } from "react-toastify";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from './LandingPage/Home/Hero.js';
import Navbar from './LandingPage/Navbar/Navbar.js';

const root = ReactDOM.createRoot(document.getElementById('root'));

const frontendUrl = process.env.FRONTEND_URL;

function App() {

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const urlToken = params.get("token");
    const localToken = localStorage.getItem("token");

    if (urlToken) {
      // Case 1: New login, token is in the URL
      localStorage.setItem("token", urlToken);
      window.history.replaceState({}, document.title, window.location.pathname);
      // setReady(true);
    } else if (localToken) {
      // Case 2: Refresh, token is already in localStorage
      // setReady(true);
    } else {
      // Case 3: No token anywhere, redirect to login
      window.location.href = `${frontendUrl}`;
    }
  }, []);


  return (
    <BrowserRouter>
      <div className="page-wrapper">
        <div className="content">
          <Navbar />
          <Toaster toastOptions={{
            // Define default options
            duration: 5000,
            removeDelay: 1000,
            // Default options for specific types
            success: {
              duration: 4000,
            },
          }}
          />
          <Routes>
            <Route path="/" element={<Home />}></Route>
          </Routes>
        </div>
      </div>
    </BrowserRouter>
  )
}

root.render(<App />)