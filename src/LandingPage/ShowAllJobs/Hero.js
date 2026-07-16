import axios from "axios";
import { useEffect } from "react";
import { jwtDecode } from "jwt-decode";
import React, { useState } from "react";
import { BlinkBlur } from "react-loading-indicators";

const backendUrl = process.env.REACT_APP_BACKEND_URL;
const token = localStorage.token;
const Id = token ? jwtDecode(token).id : null;

function Hero() {
    const [ready, setReady] = useState(false);
    const [allJobs, setAllJobs] = useState(null);
    const [pickJob, setPickJob] = useState(null);
    const [filterJob, setFilterJob] = useState(null);
    const [jobDetails, setJobDetails] = useState(null);
    const [appltToJob, setApplyToJob] = useState(null);

    const fetchAllJobs = async () => {
        try {
            const jobsData = await axios.get(`${backendUrl}/alljobs`);
            setAllJobs(jobsData.data.allJobs);
            setReady(true);
        } catch (error) {
            console.log(error);
        }
    }

    useEffect(() => { fetchAllJobs() }, []);

    const jobData = async (job, action) => {

        console.log(action);

        if (action === "Apply") {
            const applyToJobs = await axios.post(`${backendUrl}/applyToJob`, { userId: Id, jobData: job, actionType: action });
            console.log(applyToJobs);
            return;
        }

        setJobDetails(job);
        const res = await axios.post(`${backendUrl}/viewJob`, { jobId: job._id, userId: Id });
        // const viewToJobs = await axios.post(`${backendUrl}/applyToJob`, { userId: Id, jobData: job, actionType: action });
        console.log(res);
    }

    const filteredJob = (job) => {
        if (job === "All") {
            return setFilterJob(null);
        }
        setFilterJob(job);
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

    const alljobsData = allJobs.filter((job) => filterJob !== null ? job.job_title === filterJob : job);


    return (
        <>
            <div className="alljobs m-4">
                <div className="selectJob" >
                    <span type="button" data-value="All" className="job-box" onClick={(e) => { filteredJob(e.target.dataset.value) }}>All</span>
                    <span type="button" data-value="AI/ML-Analyst" className="job-box" onClick={(e) => { filteredJob(e.target.dataset.value) }}>AI ML Analyst</span>
                    <span type="button" data-value="Android-Developer" className="job-box" onClick={(e) => { filteredJob(e.target.dataset.value) }}>Android Developer</span>
                    <span type="button" data-value="Analyst / Senior-Analyst (A4/A5 Band)" className="job-box" onClick={(e) => { filteredJob(e.target.dataset.value) }}>Analyst / Senior Analyst (A4/A5 Band)</span>
                    <span type="button" data-value="Applications-Developer" className="job-box" onClick={(e) => { filteredJob(e.target.dataset.value) }}>Applications Developer</span>
                    <span type="button" data-value="Application-Development-Associate" className="job-box" onClick={(e) => { filteredJob(e.target.dataset.value) }}>Application Development Associate / Analyst</span>
                    <span type="button" data-value="Automation-Engineer" className="job-box" onClick={(e) => { filteredJob(e.target.dataset.value) }}>Automation Engineer</span>
                    <span type="button" data-value="Backend-Engineer" className="job-box" onClick={(e) => { filteredJob(e.target.dataset.value) }}>Backend Engineer</span>
                    <span type="button" data-value="Cloud-Engineer" className="job-box" onClick={(e) => { filteredJob(e.target.dataset.value) }}>Cloud Engineer</span>
                    <span type="button" data-value="Cyber-Security" className="job-box" onClick={(e) => { filteredJob(e.target.dataset.value) }}>Cyber Security</span>
                    <span type="button" data-value="Data-Analysis" className="job-box" onClick={(e) => { filteredJob(e.target.dataset.value) }}>Data Analysis</span>
                    <span type="button" data-value="Data-Engineer" className="job-box" onClick={(e) => { filteredJob(e.target.dataset.value) }}>Data Engineer</span>
                    <span type="button" data-value="Data-Science" className="job-box" onClick={(e) => { filteredJob(e.target.dataset.value) }}>Data Science</span>
                    <span type="button" data-value="Front-End-Developer" className="job-box" onClick={(e) => { filteredJob(e.target.dataset.value) }}>Front-End Developer</span>
                    <span type="button" data-value="Full-Stack-Developer" className="job-box" onClick={(e) => { filteredJob(e.target.dataset.value) }}>Full Stack Developer</span>
                    <span type="button" data-value="Java-Developer" className="job-box" onClick={(e) => { filteredJob(e.target.dataset.value) }}>Java Developer</span>
                    <span type="button" data-value="Operations-Engineer" className="job-box" onClick={(e) => { filteredJob(e.target.dataset.value) }}>Operations Engineer</span>
                    <span type="button" data-value="Programmer-Analyst" className="job-box" onClick={(e) => { filteredJob(e.target.dataset.value) }}>Programmer Analyst / Associate</span>
                    <span type="button" data-value="Python-Developer" className="job-box" onClick={(e) => { filteredJob(e.target.dataset.value) }}>Python Developer</span>
                    <span type="button" data-value="QA-Engineer" className="job-box" onClick={(e) => { filteredJob(e.target.dataset.value) }}>QA Engineer</span>
                    <span type="button" data-value="React-Js" className="job-box" onClick={(e) => { filteredJob(e.target.dataset.value) }}>React JS</span>
                    <span type="button" data-value="SDE-Role" className="job-box" onClick={(e) => { filteredJob(e.target.dataset.value) }}>SDE Role</span>
                    <span type="button" data-value="SDE-Intern" className="job-box" onClick={(e) => { filteredJob(e.target.dataset.value) }}>SDE Intern</span>
                    <span type="button" data-value="Software-Engineer" className="job-box" onClick={(e) => { filteredJob(e.target.dataset.value) }}>Software Engineer</span>
                    <span type="button" data-value="Software-Testing" className="job-box" onClick={(e) => { filteredJob(e.target.dataset.value) }}>Software Testing</span>
                    <span type="button" data-value="Systems-Engineer" className="job-box" onClick={(e) => { filteredJob(e.target.dataset.value) }}>Systems Engineer</span>
                    <span type="button" data-value="UI-UX" className="job-box" onClick={(e) => { filteredJob(e.target.dataset.value) }}>UI/UX</span>
                    <span type="button" data-value="Web-Developer" className="job-box" onClick={(e) => { filteredJob(e.target.dataset.value) }}>Web Developer</span>
                    <span type="button" data-value="Web-Development" className="job-box" onClick={(e) => { filteredJob(e.target.dataset.value) }}>Web Development</span>
                    <span type="button" data-value="Others" className="job-box" onClick={(e) => { filteredJob(e.target.dataset.value) }}>Others</span>
                </div>

                {alljobsData.length === 0 &&
                    <div className="no-jobs-box container" style={{ height: "75vh" }}>
                        <h3 className="heading">No Jobs Found {filterJob}</h3>
                        <p>
                            We couldn't find anything matching your filters. Try adjusting your search!
                        </p>
                    </div>
                }
                {alljobsData.map((job) => (
                    <div className="job-container" key={job._id || job.id}>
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
                                    <a type="button" className="btn-apply" data-bs-toggle="modal" data-bs-target="#staticBackdrop" style={{ marginRight: "1rem" }} onClick={() => { jobData(job, "view") }}>View Details</a>
                                    <a type="button" href={job?.applyLink} className="btn-apply" onClick={() => { jobData(job, "Apply") }}>Apply Now</a>
                                </div>
                            </div>
                        </article>
                    </div>
                ))}
            </div>

            {/* View Job Details */}
            {/* <!-- Modal --> */}
            <div className="modal fade" id="staticBackdrop" data-bs-backdrop="static" data-bs-keyboard="false" tabIndex="-1" aria-labelledby="staticBackdropLabel" aria-hidden="true">
                <div className="modal-dialog modal-dialog-centered modal-dialog-scrollable">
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