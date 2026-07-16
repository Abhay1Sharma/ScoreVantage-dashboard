import axios from "axios";
import { jwtDecode } from "jwt-decode";
import React, { useState, useEffect } from "react";
import { formatDistanceToNow } from "date-fns";
import { Link } from "react-router-dom";
import { BlinkBlur } from "react-loading-indicators";

const backendUrl = process.env.REACT_APP_BACKEND_URL;
const token = localStorage.token;
const userId = token ? jwtDecode(token).id : null;

function Hero() {
    const [user, setUser] = useState(null);
    const [allJobs, setAllJobs] = useState(null);
    const [mergeAllJobs, setMergeAllJobs] = useState(null);
    const [ready, setReady] = useState(false);

    if(!userId) {
        window.location.reload();
    }

    const userInfo = async () => {
        try {
            const res = await axios.post(`${backendUrl}/loggedUser`, { Id: userId });
            const allJobs = await axios.get(`${backendUrl}/allJobs`);
            setUser(res.data.user);
            setAllJobs(allJobs.data.allJobs);
            const applied = res.data?.user?.applyToJobs || [];
            setMergeAllJobs(applied);
            setReady(true);
        } catch (error) {
            console.log(error);
            toast.error("Sorry, Try again or reload it!");
        } finally {
            setReady(true);
        }
    };

    useEffect(() => {
        userInfo();
    }, []);

    if (!ready) {
        return (
            <div className="loading">
                <BlinkBlur color="#9a5eb4" size="small" text="Please Wait" />
            </div>
        );
    }

    return (
        <>
            <main className="main-content">
                {/* TOP HEADER */}
                <header className="top-header">
                    <div className="welcome-text">
                        <span className="hub-tag"><span className="dot"></span> CANDIDATE PERFORMANCE ENGINE</span>
                        <h1>Welcome back, <span className="highlight-name">{user?.username || "Candidate"}</span></h1>
                    </div>
                    <div className="sync-status">
                        <span className="sync-dot"></span> Profile Match Sync Active
                    </div>
                </header>

                {/* METRICS & PROFILE CONTROL GRID */}
                <section className="control-grid">
                    {/* NEW BIOMETRICS & SOCIAL PROFILE CARD */}
                    <div className="dashboard-card profile-card">
                        <div className="profile-avatar-wrapper">
                            <img
                                src={user?.userProfile || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80"}
                                alt="Profile Avatar"
                                className="profile-avatar"
                            />
                            <div className="profile-status-badge"></div>
                        </div>
                        <div className="profile-meta-details">
                            <h3 className="profile-name">{user?.name || user?.username || "Verified Professional"}</h3>
                            <p className="profile-bio">{user?.bioSummary || "Full-stack software specialist specializing in high-efficiency deployment architectures and automated data syncing systems."}</p>
                        </div>

                        <div className="profile-socials">
                            <a href={user?.linkedInUrl || "https://linkedin.com"} target="_blank" rel="noreferrer" className="social-icon" title="LinkedIn">
                                <i className="fa-brands fa-linkedin-in"></i>
                            </a>
                            <a href={user?.portfolioUrl || "https://github.com"} target="_blank" rel="noreferrer" className="social-icon" title="GitHub">
                                <i className="fa-brands fa-github"></i>
                            </a>
                            <a href={user?.portfolioUrl || "#"} target="_blank" rel="noreferrer" className="social-icon" title="Portfolio">
                                <i className="fa-solid fa-globe"></i>
                            </a>
                            <a href={`mailto:${user?.email}`} className="social-icon" title="Email Contact">
                                <i className="fa-solid fa-envelope"></i>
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
                        {user?.atsScore != 0 ?
                            <div><div className="big-stat text-purple">{user?.atsScore}%</div>
                                <div className="stat-badge-row">
                                    <span className="badge-purple">Excellent</span>
                                    <span className="badge-context">Top 5% pool</span>
                                </div></div> :
                            <div className="check-atsScore-btn" style={{ margin: "3rem 8rem", width: "auto", height: "auto", }}>
                                <Link style={{ textDecoration: "none", width: "3rem", height: "3rem" }} type="btn" to={"/upload-resume"} className="action-btn">Check</Link>
                            </div>
                        }
                    </div>

                    {/* TOTAL HR VIEWS */}
                    {/* <div className="dashboard-card square-card">
                        <div className="square-header">
                            <span className="square-title">TOTAL APPLICATIONS VIEWS</span>
                            <div className="icon-box">
                                <i className="fa-solid fa-eye"></i>
                            </div>
                        </div>
                        {user?.totalView ? <div className="big-stat">{user?.totalView || "0"}
                            <div className="stat-badge-row">
                                <span className="badge-purple">+{user?.totalView} New</span>
                                <span className="badge-context">trailing 7d</span>
                            </div></div> :
                            <div className="big-stat">0</div>
                        }
                    </div> */}

                    {/* TOTAL APPLICATIONS */}
                    {/* <div className="dashboard-card square-card">
                        <div className="square-header">
                            <span className="square-title">APPLICATIONS</span>
                            <div className="icon-box">
                                <i className="fa-solid fa-paper-plane"></i>
                            </div>
                        </div>
                        Fixed variable mapping issue here
                        {mergeAllJobs?.length != 0 ? <div className="big-stat">{mergeAllJobs?.length}
                            <div className="stat-badge-row">
                                <span className="badge-purple">Active</span>
                                <span className="badge-context">5 status adjustments</span>
                            </div></div> :
                            <div className="big-stat">0</div>
                        }
                    </div> */}

                    <div className="dashboard-card square-card">
                        <div className="square-header">
                            <span className="square-title">HR VIEWS</span>
                            <div className="icon-box">
                                <i className="fa-solid fa-eye"></i>
                            </div>
                        </div>
                        {user?.hrView ? <div className="big-stat">{user?.hrView.length || "0"}
                            <div className="stat-badge-row">
                                <span className="badge-purple">+{user?.hrView.length} New</span>
                                <span className="badge-context">trailing 7d</span>
                            </div></div> :
                            <div className="big-stat">0</div>
                        }
                    </div>

                    <div className="dashboard-card square-card">
                        <div className="square-header">
                            <span className="square-title">TOTAL HR LIKES</span>
                            <div className="icon-box">
                                <i className="fa-solid fa-thumbs-down fa-flip-vertical fa-lg"></i>
                            </div>
                        </div>
                        {user?.hrLikes.length ? <div className="big-stat">{user?.hrLikes.length || "0"}
                            <div className="stat-badge-row">
                                <span className="badge-purple">+{user?.hrLikes.length} New</span>
                                <span className="badge-context">trailing 7d</span>
                            </div></div> :
                            <div className="big-stat">0</div>
                        }
                    </div>
                </section>

                {/* BOTTOM JOBS CONSOLE */}
                <div className="content-split-grid">
                    <div className="dashboard-card generic-card">
                        <div className="list-header">
                            <h3>Applied Jobs History</h3>
                            <span className="see-all-text">Track All ({mergeAllJobs.length})</span>
                        </div>
                        <div className="data-list">
                            {mergeAllJobs.length != 0 ? mergeAllJobs.map((job) => (
                                <div className="data-row" key={job._id}>
                                    <div className="row-main">
                                        <strong>{job?.jobId?.job_title}</strong>
                                        <span>• {job?.jobId?.department}, {job?.jobId?.location}</span>
                                        <span>• Applied {formatDistanceToNow(new Date(job?.appliedAt))} ago </span>
                                    </div>
                                    <span className="row-status text-purple">{job?.isExpired ? "Expire" : "Active"}</span>
                                </div>
                            ))
                                : <div className="no-jobs-container">
                                    <div className="icon-box-status">
                                        <i className="fa-solid fa-paper-plane"></i>
                                    </div>
                                    <h4>You Haven't Applied to Any Jobs Yet</h4>
                                    <span className="status-subtext">
                                        Your application history is currently empty. Explore our active openings,
                                        submit your first application, and track your interview journey right here.
                                    </span>
                                </div>
                            }

                        </div>
                    </div>

                    <div className="dashboard-card generic-card intense-border">
                        <div className="list-header">
                            <h3>Active Openings to Apply</h3>
                            <span className="see-all-text text-dark">Based on Selected Role</span>
                        </div>
                        <div className="data-list">
                            {allJobs.length != 0 ? allJobs.map((job) => (
                                <div className="data-row" key={ job._id }>
                                    <div className="row-main">
                                        <strong>{job?.job_title}</strong>
                                        <span>{job?.department}</span>
                                        <small className="match-text"><i className="fa-solid fa-bolt"></i> 96% Match</small>
                                    </div>
                                    <a style={{ textDecoration: "none" }} type="btn" href={job?.applyLink} className="action-btn">Apply Now</a>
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