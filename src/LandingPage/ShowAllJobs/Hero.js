import axios from "axios";
import React, { useState } from "react";
import { useEffect } from "react";
import { BlinkBlur } from "react-loading-indicators";

const backendUrl = process.env.REACT_APP_BACKEND_URL;

function Hero() {
    const [ready, setReady] = useState(false);
    const [allJobs, setAllJobs] = useState(null);

    const fetchAllJobs = async () => {
        try {
            const jobsData = await axios.get(`${backendUrl}/alljobs`);
            setAllJobs(jobsData.data.allJobs);
            console.log(jobsData.data.allJobs);
            setReady(true);
        } catch (error) {
            console.log(error);
        }
    }

    useEffect(() => { fetchAllJobs() }, []);

    if (!ready) {
        return (
            <>
                <div className="allJob-loading" style={{ height: "90vh" }}>
                    <div className="loading">
                        <BlinkBlur color="#9a5eb4" size="small" text="Please Wait " textColor="" />
                    </div>
                </div>
            </>
        )
    }


    return (
        <>
            <div className="alljobs m-4">
                {allJobs.map((job) => (
                    <div className="job-container">
                        <article className="job-card">
                            <div className="job-header">
                                <div className="company-logo">
                                    <img src="https://res.cloudinary.com/duogcdkyj/image/upload/v1782623112/AI_Resume_Pro/user_content/file_1782623109888.jpg" alt="TechCorp Logo" />
                                </div>
                                <div className="job-title-area">
                                    <h2 className="job-title">{job?.job_title}</h2>
                                    <p className="company-name">{job?.companyName}</p>
                                </div>
                                <span className="badge featured">Featured</span>
                            </div>

                            <div className="job-details">
                                <div className="detail-item">
                                    <i class="fa-sharp fa-solid fa-location-dot"></i>
                                    <span>{job?.location}</span>
                                </div>
                                <div className="detail-item">
                                    <svg width="16" height="16" fill="currentColor" viewBox="0 0 16 16"><path d="M4 11a1 1 0 1 1 2 0v1a1 1 0 1 1-2 0v-1zm4-4a1 1 0 1 1 2 0v5a1 1 0 1 1-2 0V7zm4-2a1 1 0 1 1 2 0v7a1 1 0 1 1-2 0V5z" /><path d="M4 1.5H3a2 2 0 0 0-2 2V14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V3.5a2 2 0 0 0-2-2h-1v1h1a1 1 0 0 1 1 1V14a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V3.5a1 1 0 0 1 1-1h1v-1z" /></svg>
                                    <span>{job?.benefits}</span>
                                </div>
                            </div>

                            <p className="job-description">
                                {job?.responsibilities}
                            </p>

                            <div className="job-footer">
                                {/* <div className="job-tags">
                                    <span className="tag">React</span>
                                    <span className="tag">Node.js</span>
                                    <span className="tag">TypeScript</span>
                                </div> */}

                                <div>
                                    <a type="button" className="btn-apply" data-bs-toggle="modal" data-bs-target="#staticBackdrop" style={{ marginRight: "1rem" }}>View Details</a>
                                    <a href={job?.} className="btn-apply">Apply Now</a>
                                </div>
                            </div>
                        </article>
                    </div>
                ))}
            </div>

            {/* View Job Details */}
            {/* <!-- Modal --> */}
            <div className="modal fade" id="staticBackdrop" data-bs-backdrop="static" data-bs-keyboard="false" tabindex="-1" aria-labelledby="staticBackdropLabel" aria-hidden="true">
                <div className="modal-dialog modal-dialog-scrollable">
                    <div className="modal-content">
                        <div className="modal-header">
                            <h1 className="modal-title fs-5" id="staticBackdropLabel">Modal title</h1>
                            <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                        </div>
                        <div className="modal-body">
                            <main class="jswc-details-container">

                                <header class="jswc-detail-header">
                                    <div class="jswc-header-main">
                                        <div class="jswc-company-logo-wrapper">
                                            <div class="jswc-logo-fallback"><span>C</span></div>
                                        </div>
                                        <div class="jswc-title-meta">
                                            <h1 class="jswc-job-title">Senior Frontend Developer</h1> <div class="jswc-company-dept">
                                                <span class="jswc-company-name">PixelCraft Studios</span> <span class="jswc-meta-divider">•</span>
                                                <span class="jswc-department">Engineering Department</span> </div>
                                        </div>
                                    </div>
                                    <div class="jswc-header-actions">
                                        <a href="https://example.com/apply" target="_blank" class="jswc-btn jswc-btn-primary">Apply Now</a>
                                    </div>
                                </header>

                                <div class="jswc-job-grid">

                                    <section class="jswc-main-content">
                                        <div class="jswc-content-card">
                                            <h2 class="jswc-section-heading">Job Responsibilities</h2>
                                            <div class="jswc-preserve-user-format">
                                                • Lead frontend architecture using modern frameworks.
                                                • Collaborate with design teams to build pristine UI/UX.

                                                Key Requirements:
                                                - 5+ years of experience.
                                                - Deep understanding of optimization.
                                            </div> </div>

                                        <div class="jswc-content-card">
                                            <h2 class="jswc-section-heading">Skills Required</h2>
                                            <div class="jswc-preserve-user-format">JavaScript, React, TypeScript, CSS Grid, REST APIs, Git</div> </div>
                                    </section>

                                    <aside class="jswc-sidebar">
                                        <div class="jswc-sidebar-card">
                                            <h3 class="jswc-sidebar-heading">Job Overview</h3>

                                            <div class="jswc-meta-item">
                                                <div class="jswc-meta-icon">📍</div>
                                                <div class="jswc-meta-text">
                                                    <span class="jswc-meta-label">Location</span>
                                                    <span class="jswc-meta-value">Remote (US/Canada)</span> </div>
                                            </div>

                                            <div class="jswc-meta-item">
                                                <div class="jswc-meta-icon">⏳</div>
                                                <div class="jswc-meta-text">
                                                    <span class="jswc-meta-label">Application Deadline</span>
                                                    <span class="jswc-meta-value">October 31, 2026</span> </div>
                                            </div>

                                            <hr class="jswc-sidebar-divider" />

                                            <h3 class="jswc-sidebar-heading">Benefits & Perks</h3>
                                            <ul class="jswc-benefits-list">
                                                <li class="jswc-benefit-item jswc-benefit-highlighted">
                                                    <span class="jswc-benefit-icon">🛡️</span>
                                                    <span>Comprehensive Health Insurance Included</span>
                                                </li>
                                                <li class="jswc-benefit-item">
                                                    <span class="jswc-benefit-icon">🎁</span>
                                                    <div class="jswc-preserve-user-format">401(k) matching, $1000 remote work stipend, Unlimited PTO.</div> </li>
                                            </ul>
                                        </div>
                                    </aside>

                                </div>
                            </main>
                        </div>
                        <div className="modal-footer">
                            <button type="button" className="btn btn-secondary" data-bs-dismiss="modal">Close</button>
                            <button type="button" className="btn btn-primary">Understood</button>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Hero;