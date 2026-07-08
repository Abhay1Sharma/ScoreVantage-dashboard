import axios from "axios";
import { jwtDecode } from "jwt-decode";
import React, { useState, useEffect } from "react";

const backendUrl = process.env.REACT_APP_BACKEND_URL;
const token = localStorage.token;
const userId = token ? jwtDecode(token).id : null;

function Hero() {
    const [user, setUser] = useState(null);
    const [allJobs, setAllJobs] = useState(null);

    const userInfo = async () => {
        try {
            const res = await axios.post(`${backendUrl}/loggedUser`, { Id: userId });
            const allJobs = await axios.get(`${backendUrl}/allJobs`);
            console.log(allJobs);
            console.log(res);
            setUser(res.data.user);
            setAllJobs(allJobs.data.allJobs);
        } catch (error) {
            console.log(error);
        }
    };

    useEffect(() => {
        userInfo();
    }, []);

    return (
        <>
            <main className="main-content">
                {/* TOP HEADER */}
                <header className="top-header">
                    <div className="welcome-text">
                        <span className="hub-tag"><span class="dot"></span> CANDIDATE PERFORMANCE ENGINE</span>
                        <h1>Welcome back, <span className="highlight-name">{user?.username || "Candidate"}</span></h1>
                    </div>
                    <div className="sync-status">
                        <span className="sync-dot"></span> Profile Match Sync Active
                    </div>
                </header>

                {/* METRICS & PROFILE CONTROL GRID */}
                <section className="control-grid">
                    {/* NEW BIOMETRICS & SOCIAL PROFILE CARD */}
                    <div class="dashboard-card profile-card">
                        <div class="profile-avatar-wrapper">
                            <img
                                src={user?.userProfile || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80"}
                                alt="Profile Avatar"
                                class="profile-avatar"
                            />
                            <div class="profile-status-badge"></div>
                        </div>
                        <div class="profile-meta-details">
                            <h3 class="profile-name">{user?.name || user?.username || "Verified Professional"}</h3>
                            <p class="profile-bio">{user?.bioSummary || "Full-stack software specialist specializing in high-efficiency deployment architectures and automated data syncing systems."}</p>
                        </div>

                        <div class="profile-socials">
                            <a href={user?.linkedInUrl || "https://linkedin.com"} target="_blank" rel="noreferrer" class="social-icon" title="LinkedIn">
                                <i class="fa-brands fa-linkedin-in"></i>
                            </a>
                            <a href={user?.portfolioUrl || "https://github.com"} target="_blank" rel="noreferrer" class="social-icon" title="GitHub">
                                <i class="fa-brands fa-github"></i>
                            </a>
                            <a href={user?.portfolioUrl || "#"} target="_blank" rel="noreferrer" class="social-icon" title="Portfolio">
                                <i class="fa-solid fa-globe"></i>
                            </a>
                            <a href={`mailto:${user?.email}`} class="social-icon" title="Email Contact">
                                <i class="fa-solid fa-envelope"></i>
                            </a>
                        </div>
                    </div>

                    {/* SELECTED TARGET ROLE */}
                    <div className="dashboard-card wide-card">
                        <span className="card-tag">SELECTED TARGET ROLE</span>
                        <h2 className="card-heading">{user?.targetRole || "Senior UI/UX Engineer"}</h2>
                        <p className="card-desc">Your target profile parameters are actively indexing against premium global product roles.</p>

                        <div className="card-divider"></div>

                        <div className="meta-footer">
                            <div className="meta-item">
                                <span className="meta-label">PRIMARY DEPARTMENT</span>
                                <span className="meta-value text-dark">{user?.department || "Engineering & Product"}</span>
                            </div>
                            <div className="meta-item">
                                <span className="meta-label">DESIRED METRIC</span>
                                <span className="meta-value text-purple">$140k - $180k Base</span>
                            </div>
                        </div>
                    </div>

                    {/* ATS OPTIMIZATION SCORE */}
                    <div className="dashboard-card square-card intense-border">
                        <div className="square-header">
                            <span className="square-title weight-bold">ATS SCORE</span>
                            <div className="icon-box">
                                <i className="fa-solid fa-gauge-high"></i>
                            </div>
                        </div>
                        <div className="big-stat text-purple">{user?.atsScore || "94%"}</div>
                        <div className="stat-badge-row">
                            <span className="badge-purple">Excellent</span>
                            <span className="badge-context">Top 5% pool</span>
                        </div>
                    </div>

                    {/* TOTAL HR VIEWS */}
                    <div className="dashboard-card square-card">
                        <div className="square-header">
                            <span className="square-title">HR VIEWS</span>
                            <div className="icon-box">
                                <i className="fa-solid fa-eye"></i>
                            </div>
                        </div>
                        <div className="big-stat">{user?.totalView || "0"}</div>
                        <div className="stat-badge-row">
                            <span className="badge-purple">+12 New</span>
                            <span className="badge-context">trailing 7d</span>
                        </div>
                    </div>

                    {/* TOTAL APPLICATIONS */}
                    <div className="dashboard-card square-card">
                        <div className="square-header">
                            <span className="square-title">APPLICATIONS</span>
                            <div className="icon-box">
                                <i className="fa-solid fa-paper-plane"></i>
                            </div>
                        </div>
                        {/* Fixed variable mapping issue here */}
                        <div className="big-stat">{user?.totalApplications || "18"}</div>
                        <div className="stat-badge-row">
                            <span className="badge-purple">Active</span>
                            <span className="badge-context">5 status adjustments</span>
                        </div>
                    </div>
                </section>

                {/* BOTTOM JOBS CONSOLE */}
                <div className="content-split-grid">
                    <div className="dashboard-card generic-card">
                        <div className="list-header">
                            <h3>Applied Jobs History</h3>
                            <span className="see-all-text">Track All (18)</span>
                        </div>
                        <div className="data-list">
                            <div className="data-row">
                                <div className="row-main">
                                    <strong>Linear Finance</strong>
                                    <span>Senior UI Engineer • Applied 3 days ago</span>
                                </div>
                                <span className="row-status text-purple">Technical Interview</span>
                            </div>
                            <div className="data-row">
                                <div className="row-main">
                                    <strong>Vercel Inc.</strong>
                                    <span>Frontend Developer • Applied Oct 22</span>
                                </div>
                                <span className="row-status text-dark">Offer Extended</span>
                            </div>
                            <div className="data-row">
                                <div className="row-main">
                                    <strong>Stripe Payments</strong>
                                    <span>Product Designer • Applied Oct 15</span>
                                </div>
                                <span className="row-status text-muted">Under Review</span>
                            </div>
                        </div>
                    </div>

                    <div className="dashboard-card generic-card intense-border">
                        <div className="list-header">
                            <h3>Active Openings to Apply</h3>
                            <span className="see-all-text text-dark">Based on Selected Role</span>
                        </div>
                        <div className="data-list">
                            {allJobs ? allJobs.map((job) => (
                                <div className="data-row">
                                    <div className="row-main">
                                        <strong>{job?.job_title}</strong>
                                        <span>{job?.department}</span>
                                        <small class="match-text"><i className="fa-solid fa-bolt"></i> 96% Match</small>
                                    </div>
                                    <button className="action-btn">Apply Now</button>
                                </div>
                            )) :
                                <div className="no-jobs-container">
                                    <div className="icon-box-status">
                                        <i className="fa-solid fa-magnifying-glass-chart"></i>
                                    </div>
                                    <h4>No Matches Found Yet</h4>
                                    <span className="status-subtext">
                                        We are continuously monitoring active vacancies for your specific target role.
                                        As soon as an HR manager publishes a matching opening, it will instantly appear in your console.
                                    </span>
                                </div>
                            }
                        </div>
                    </div>
                </div>

                {/* STATUS BAR FOOTER */}
                <footer className="bottom-status-bar">
                    <div className="traffic-index">
                        <span className="status-label">SYSTEM METRICS STREAM</span>
                        <div className="indicator-bars">
                            <span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span>
                        </div>
                    </div>
                    <div className="portal-check">
                        Automated Operational Vectors Checked: <strong className="text-dark">24 Active Portals</strong>
                    </div>
                </footer>
            </main>
        </>
    );
}

export default Hero;