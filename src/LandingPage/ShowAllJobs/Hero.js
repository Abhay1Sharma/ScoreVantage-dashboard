import axios from "axios";
import { useEffect } from "react";
import { jwtDecode } from "jwt-decode";
import React, { useState } from "react";
import { BlinkBlur } from "react-loading-indicators";

const backendUrl = process.env.REACT_APP_BACKEND_URL;

function Hero() {
    const [ready, setReady] = useState(false);
    const [allJobs, setAllJobs] = useState(null);
    const [jobDetails, setJobDetails] = useState(null);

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

    const jobData = (job) => {
        console.log(job);
        setJobDetails(job);
    }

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
                    <div className="job-container" key={job._id}>
                        <article className="job-card">
                            <div className="job-header">
                                <div className="company-logo">
                                    <img src={job?.companyLogo} alt="TechCorp Logo" />
                                </div>
                                <div className="job-title-area">
                                    <h2 className="job-title">{job?.job_title}</h2>
                                    <p className="company-name">{job?.companyName}</p>
                                </div>
                                <span className="badge featured">Featured</span>
                            </div>

                            <div className="job-details">
                                <div className="detail-item">
                                    <i className="fa-sharp fa-solid fa-location-dot"></i>
                                    <span>{job?.location}</span>
                                </div>
                                <div className="detail-item">
                                    <svg width="16" height="16" fill="currentColor" viewBox="0 0 16 16"><path d="M4 11a1 1 0 1 1 2 0v1a1 1 0 1 1-2 0v-1zm4-4a1 1 0 1 1 2 0v5a1 1 0 1 1-2 0V7zm4-2a1 1 0 1 1 2 0v7a1 1 0 1 1-2 0V5z" /><path d="M4 1.5H3a2 2 0 0 0-2 2V14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V3.5a2 2 0 0 0-2-2h-1v1h1a1 1 0 0 1 1 1V14a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V3.5a1 1 0 0 1 1-1h1v-1z" /></svg>
                                    <span>{job?.benefits?.split(/[.]/)[0]}....</span>
                                </div>
                            </div>

                            <p className="job-description">
                                {job?.responsibilities?.split(/[.]/)[0]}....
                            </p>

                            <div className="job-footer">
                                <div className="job-tags">
                                    <span className="tag">{job?.employeeType}</span>
                                    {/* <span className="tag">Node.js</span>
                                    <span className="tag">TypeScript</span> */}
                                </div>

                                <div>
                                    <a type="button" className="btn-apply" data-bs-toggle="modal" data-bs-target="#staticBackdrop" style={{ marginRight: "1rem" }} onClick={() => { jobData(job) }}>View Details</a>
                                    <a type="button" href={job?.applyLink} className="btn-apply">Apply Now</a>
                                </div>
                            </div>
                        </article>
                    </div>
                ))}
            </div>

            {/* View Job Details */}
            {/* <!-- Modal --> */}
            <div className="modal fade" id="staticBackdrop" data-bs-backdrop="static" data-bs-keyboard="false" tabIndex="-1" aria-labelledby="staticBackdropLabel" aria-hidden="true">
                <div className="modal-dialog modal-dialog-scrollable">
                    <div className="modal-content">
                        <div className="modal-header">
                            <h1 className="modal-title fs-5" id="staticBackdropLabel">Job Details</h1>
                            <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                        </div>
                        <div className="modal-body">
                            <main className="jswc-details-container">

                                <header className="jswc-detail-header">
                                    <div className="jswc-header-main">
                                        <div className="jswc-company-logo-wrapper">
                                            <div className="company-logo"><span>
                                                <img className="jobDetails-logo" src={jobDetails?.companyLogo} alt={jobDetails?.companyName} />
                                            </span></div>
                                        </div>
                                        <div className="jswc-title-meta">
                                            <h1 className="jswc-job-title">{jobDetails?.job_title}</h1> <div className="jswc-company-dept">
                                                <span className="jswc-company-name">{jobDetails?.companyName}</span> <span className="jswc-meta-divider">•</span>
                                                <span className="jswc-department">{jobDetails?.department}</span> </div>
                                        </div>
                                    </div>
                                    <div className="jswc-header-actions">
                                        <a href={jobDetails?.applyLink} type="button" target="_blank" className="jswc-btn jswc-btn-primary">Apply Now</a>
                                    </div>
                                </header>

                                <div className="jswc-job-grid">

                                    <section className="jswc-main-content">
                                        <div className="jswc-content-card">
                                            <h2 className="jswc-section-heading">Job Responsibilities</h2>
                                            <div className="jswc-preserve-user-format">
                                                {jobDetails?.responsibilities}
                                            </div> </div>

                                        <div className="jswc-content-card">
                                            <h2 className="jswc-section-heading">Skills Required</h2>
                                            <div className="jswc-preserve-user-format">{jobDetails?.skills}</div> </div>
                                    </section>

                                    <aside className="jswc-sidebar">
                                        <div className="jswc-sidebar-card">
                                            <h3 className="jswc-sidebar-heading">Job Overview</h3>

                                            <div className="jswc-meta-item">
                                                <div className="jswc-meta-icon">📍</div>
                                                <div className="jswc-meta-text">
                                                    <span className="jswc-meta-label">Location</span>
                                                    <span className="jswc-meta-value">{jobDetails?.location}</span> </div>
                                            </div>

                                            <div className="jswc-meta-item">
                                                <div className="jswc-meta-icon">⏳</div>
                                                <div className="jswc-meta-text">
                                                    <span className="jswc-meta-label">Application Deadline</span>
                                                    <span className="jswc-meta-value">{jobDetails?.expiryDate
                                                        ? new Date(jobDetails.expiryDate).toLocaleDateString('en-US', {
                                                            year: 'numeric',
                                                            month: 'long',
                                                            day: 'numeric'
                                                        })
                                                        : "No Deadline"}</span> </div>
                                            </div>

                                            <hr className="jswc-sidebar-divider" />

                                            <h3 className="jswc-sidebar-heading">Benefits & Perks</h3>
                                            <ul className="jswc-benefits-list">
                                                <li className="jswc-benefit-item jswc-benefit-highlighted">
                                                    <span className="jswc-benefit-icon">🛡️</span>
                                                    <span>{jobDetails?.benefits}</span>
                                                </li>
                                                {/* <li className="jswc-benefit-item">
                                                    <span className="jswc-benefit-icon">🎁</span>
                                                    <div className="jswc-preserve-user-format">401(k) matching, $1000 remote work stipend, Unlimited PTO.</div>
                                                </li> */}

                                            </ul>
                                        </div>
                                    </aside>

                                </div>
                            </main>
                        </div>
                        <div className="modal-footer">
                            <button type="button" className="btn btn-primary" data-bs-dismiss="modal">Close</button>
                            {/* <button type="button" className="btn btn-primary">Understood</button> */}
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Hero;