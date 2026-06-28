import './index.css'
import React, { useEffect, useState } from 'react';
import ReactDOM from "react-dom/client";
import { Toaster } from 'react-hot-toast';
import { ToastContainer } from "react-toastify";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { BlinkBlur } from "react-loading-indicators"

import Home from './LandingPage/Home/Hero.js';
import Navbar from './LandingPage/Navbar/Navbar.js';
import AddJobs from './LandingPage/AddJobs/AddJobs.js';
import ShowAllJobs from './LandingPage/ShowAllJobs/ShowAllJobs.js';

const root = ReactDOM.createRoot(document.getElementById('root'));

const frontendUrl = process.env.REACT_APP_FRONTEND_URL;

function App() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const urlToken = params.get("token");
    const localToken = localStorage.getItem("token");

    if (urlToken) {
      console.log(urlToken);
      // Case 1: New login, token is in the URL
      localStorage.setItem("token", urlToken);
      window.history.replaceState({}, document.title, window.location.pathname);
      setReady(true);
    } else if (localToken) {
      // Case 2: Refresh, token is already in localStorage
      setReady(true);
    } else {
      // Case 3: No token anywhere, redirect to login
      window.location.href = `${frontendUrl}`;
    }
  }, []);

  if (!ready) {
    return (
      <>
        <div className="loading">
          <BlinkBlur color="#9a5eb4" size="small" text="Please Wait " textColor="" />
        </div>
      </>
    )
  }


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
            <Route path="/addjobs" element={<AddJobs />}></Route>
            <Route path="/showjobs" element={<ShowAllJobs />}></Route>
          </Routes>
        </div>
      </div>
    </BrowserRouter>
  )
}

root.render(<App />)