import './index.css';
import React, { useEffect, useState } from 'react';
import ReactDOM from "react-dom/client";
import { Toaster } from 'react-hot-toast';
import axios from 'axios';
import { jwtDecode } from 'jwt-decode';
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { BlinkBlur } from "react-loading-indicators";

import Home from './LandingPage/Home/Hero.js';
import Footer from './LandingPage/Footer/Footer.js';
import Navbar from './LandingPage/Navbar/Navbar.js';
import NoPage from "./LandingPage/NoPage/NoPage.js";
import AddJobs from './LandingPage/AddJobs/AddJobs.js';
import Archeive from './LandingPage/Archeive/Archeive.js';
import ShowAllJobs from './LandingPage/ShowAllJobs/ShowAllJobs.js';
import HrDashboard from './LandingPage/HrDashboard/HrDashboard.js';
import AllCandidates from './LandingPage/AllCandidates/AllCandidates.js';
import UserTypesGateway from './LandingPage/UserTypesGateway/UserTypesGateway.js';
import CandidateDashboard from "./LandingPage/CandidateDashboard/CandidateDashboard.js";

const root = ReactDOM.createRoot(document.getElementById('root'));

const backendUrl = process.env.REACT_APP_BACKEND_URL;
const frontendUrl = process.env.REACT_APP_FRONTEND_URL;

function App() {
  const [ready, setReady] = useState(false);
  const [user, setUser] = useState(null);

  const fetchUserData = async (token) => {
    try {
      const userId = jwtDecode(token).id;
      const userData = await axios.post(`${backendUrl}/loggedUser`, { Id: userId });
      setUser(userData.data.user);
    } catch (error) {
      console.error("Error fetching user session data:", error);
      localStorage.removeItem("token"); // Clear broken token
    }
  };

  const applyToken = async () => {
    const params = new URLSearchParams(window.location.search);
    const urlToken = params.get("token");
    const localToken = localStorage.getItem("token");

    if (urlToken) {
      // Case 1: New login via URL parameter
      localStorage.setItem("token", urlToken);
      await fetchUserData(urlToken);
      window.history.replaceState({}, document.title, window.location.pathname);
      setReady(true);
    } else if (localToken) {
      // Case 2: Page refresh - now successfully fetches the user profile again!
      await fetchUserData(localToken);
      setReady(true);
    } else {
      // Case 3: No token present. Only redirect if the user isn't already on the landing page
      if (window.location.origin !== frontendUrl) {
        window.location.href = `${frontendUrl}`;
      } else {
        setReady(true); // Let them view the landing page safely without a loop
      }
    }
  };

  useEffect(() => {
    applyToken();
  }, []);

  // Loading state guard
  if (!ready) {
    return (
      <div className="loading">
        <BlinkBlur color="#9a5eb4" size="small" text="Please Wait " />
      </div>
    );
  }

  // Profile completeness check (runs after ready state checks)
  if (user && !user.isProfileCompleted) {
    return <UserTypesGateway />
  }

  return (
    <BrowserRouter>
      <div className="page-wrapper">
        <div className="content">
          <Navbar />
          <Toaster
            toastOptions={{
              duration: 5000,
              removeDelay: 1000,
              success: { duration: 4000 },
            }}
          />
          <Routes>
            {/* Conditional Root Route Configuration */}
            {user && user.isProfileCompleted && user.isStudent ? (
              <Route path="/" element={<CandidateDashboard />} />
            ) :
              <Route path="/" element={<HrDashboard />} />
            }

            <Route path="/addjobs" element={<AddJobs />} />
            <Route path="/upload-resume" element={<Home />} />
            <Route path="/showjobs" element={<ShowAllJobs />} />
            <Route path="/archeive" element={<Archeive />}></Route>
            <Route path="/view-candidates" element={<AllCandidates />} />
            <Route path="/my-dashboard" element={<CandidateDashboard />} />
            <Route path="/*" element={<NoPage />}></Route>
          </Routes>
          <Footer />
        </div>
      </div>
    </BrowserRouter>
  );
}

root.render(<App />);