import axios from "axios";
import React from "react";
import { useState } from "react";
import toast from "react-hot-toast";
import { jwtDecode } from "jwt-decode";

const backendUrl = process.env.REACT_APP_BACKEND_URL;
const token = localStorage.token;
const userId = token ? jwtDecode(token).id : null;

function Hero() {
    const [jobData, setJobData] = useState({
        userId: userId,
        links: '',
        skills: '',
        location: '',
        benefits: '',
        job_title: '',
        department: '',
        companyName: '',
        expiry_date: '',
        employeeType: '',
        companyLogo: null,
        responsibilities: '',
        health_insurance: false,
    });

    const [wait, setWait] = useState(false);

    // 2. Handle input changes cleanly
    const handleChange = (e) => {
        const { name, value, type, checked, files } = e.target;
        if (name === "companyLogo") {
            console.log(name, files[0]);
            setJobData(prev => ({ ...prev, [name]: files[0] }));
        } else {
            console.log(name, value);
            setJobData(prev => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
        }
    };

    const sumbitJobData = async (e) => {
        try {
            e.preventDefault();
            setWait(true);
            const formData = new FormData();

            Object.keys(jobData).forEach((key) => {
                formData.append(key, jobData[key]);
            });
            const res = await axios.post(`${backendUrl}/sumbitJobData`, formData);
            toast.success("Job posted successfully!");
            setTimeout(() => { window.location.reload() }, 2000);
        } catch (error) {
            console.log(error);
            toast.error("Some Internal error occured");
            setWait(false);
        } finally {
            setWait(false);
        }
    }


    return (
        <>
            <div className="portal-body">
                <div className="portal-card">
                    <div className="portal-header">
                        <h2>Job Posting Details</h2>
                        <p>Define the core qualifications, responsibilities, and timeline parameters below.</p>
                    </div>

                    <form onSubmit={(e) => { sumbitJobData(e) }} >

                        <div className="form-row">
                            <div className="form-group">
                                <label htmlFor="companyName">Company/Industry/Organization name</label>
                                <input type="text" id="companyName" name="companyName" placeholder="e.g., XYZ Company" onChange={(e) => { handleChange(e) }} required />
                            </div>

                            <div className="form-group">
                                <label htmlFor="employeeType">Employee Type</label>
                                <select id="employeeType" name="employeeType" className="select" onChange={(e) => { handleChange(e) }} required >
                                    <option value="" selected disabled >Select Employee Type</option>
                                    <option value="Full Time">Full Time</option>
                                    <option value="Part Time">Part Time</option>
                                    <option value="Contract">Contract</option>
                                    <option value="Intership">Internship</option>
                                    <option vlaue="Freelancer">Freelancer</option>
                                </select>
                            </div>
                        </div>

                        {/* <!-- Core Info Row --> */}
                        <div className="form-row">
                            <div className="form-group">
                                <label htmlFor="job-title">Job Title</label>
                                <select id="job-title" name="job_title" className="select" onChange={(e) => { handleChange(e) }} required >
                                    <option value="" disabled >Select job preferences</option>
                                    <option value="AI/ML-Analyst">AI ML Analyst</option>
                                    <option value="Android-Developer">Android Developer</option>
                                    <option vlaue="Analyst / Senior Analyst (A4/A5 Band)">Analyst / Senior Analyst (A4/A5 Band)</option>
                                    <option value="Applications-Developer">Applications Developer</option>
                                    <option value="Application Development Associate / Analyst">Application Development Associate / Analyst</option>
                                    <option value="Automation-Engineer">Automation Engineer</option>
                                    <option value="Backend-Engineer">Backend Engineer</option>
                                    <option value="Cloud-Engineer">Cloud Engineer</option>
                                    <option value="Cyber-Security">Cyber Security</option>
                                    <option value="Data-Analysis">Data Analysis</option>
                                    <option value="Data-Engineer">Data Engineer</option>
                                    <option value="Data-Science">Data Science</option>
                                    <option value="Front-End-Developer">Front-End Developer</option>
                                    <option value="Full-Stack-Developer">Full Stack Developer</option>
                                    <option value="Java-Developer">Java Developer</option>
                                    <option value="Operations-Engineer">Operations Engineer</option>
                                    <option value="Programmer Analyst / Associate">Programmer Analyst / Associate</option>
                                    <option value="Python-Developer">Python Developer</option>
                                    <option value="QA-Engineer">QA Engineer</option>
                                    <option value="React-Js">React JS</option>
                                    <option value="SDE Role">SDE Role</option>
                                    <option value="SDE-Intern">SDE Intern</option>
                                    <option value="Software-Engineer">Software Engineer</option>
                                    <option value="Software-Testing">Software Testing</option>
                                    <option value="Systems-Engineer">Systems Engineer</option>
                                    <option value="UI-UX">UI/UX</option>
                                    <option value="Web-Developer">Web Developer</option>
                                    <option value="Web-Development">Web Development</option>
                                    <option value="Others">Others</option>
                                </select>
                            </div>
                            <div className="form-group">
                                <label htmlFor="location">Location</label>
                                <input type="text" id="location" name="location" placeholder="e.g., Remote / New York" onChange={(e) => { handleChange(e) }} required />
                            </div>
                        </div>

                        {/* <!-- Skills Input --> */}
                        <div className="form-group">
                            <label htmlFor="skills">Required Skills <span className="label-desc">(Separated by commas)</span></label>
                            <input type="text" id="skills" name="skills" placeholder="e.g., JavaScript, Project Management, SQL, UI Design" onChange={(e) => { handleChange(e) }} required />
                        </div>

                        {/* Department */}
                        <div className="form-group">
                            <label htmlFor="department">Department</label>
                            <input type="text" id="department" name="department" placeholder="e.g., ETA/Engineering/CDE/Quality Engineering & Assurance" onChange={(e) => { handleChange(e) }} />
                        </div>

                        {/* <!-- Key Responsibilities --> */}
                        <div className="form-group">
                            <label htmlFor="responsibilities">Key Responsibilities</label>
                            <textarea id="responsibilities" name="responsibilities" rows="4" placeholder="• Lead cross-functional sprint planning sessions&#10;• Maintain and prioritize product backlog&#10;• Act as primary client point of contact" onChange={(e) => { handleChange(e) }} required></textarea>
                        </div>


                        {/* <!-- Benefits & Perks (Optional) --> */}
                        <div className="form-group">
                            <label htmlFor="benefits">Benefits & Perks <span className="label-desc">(Optional)</span></label>
                            <textarea id="benefits" name="benefits" rows="3" placeholder="e.g., Unlimited PTO, Remote work stipend, Annual learning budget..." onChange={(e) => { handleChange(e) }}></textarea>
                        </div>

                        {/* <!-- Health Insurance & Expiry Date Row --> */}
                        <div className="form-row" style={{ alignItems: "flex-end" }} >
                            {/* <!-- Health Insurance Toggle Switch --> */}
                            <div className="form-group">
                                <label>Health Insurance Included?</label>
                                <div className="switch-group">
                                    <span style={{ fontSize: "14px", color: "var(--text-light)" }}>Medical, Dental, Vision</span>
                                    <label className="switch">
                                        <input type="checkbox" name="health_insurance" onChange={(e) => { handleChange(e) }} />
                                        <span className="slider"></span>
                                    </label>
                                </div>
                            </div>

                            {/* <!-- Job Post Expiry --> */}
                            <div className="form-group">
                                <label htmlFor="expiry-date">Application Expiry Date</label>
                                <input type="date" id="expiry-date" name="expiry_date" required onChange={(e) => { handleChange(e) }} />
                            </div>
                        </div>

                        {/* Add Google forms  */}
                        <div className="form-group">
                            <label htmlFor="links">Add links for apply</label>
                            <input type="text" id="links" name="links" placeholder="eg. add google link for apply" onChange={(e) => { handleChange(e) }} required />
                        </div>

                        <div className="form-group">
                            <label className="companyLogo" htmlFor="companyLogo">Add Organization photo
                                <br /><br />
                                <span className="upload-photo">Upload Logo <i className="fas fa-cloud-upload-alt"></i> &nbsp; {jobData?.companyLogo?.name} </span>
                                <input type="file" id="companyLogo" name="companyLogo" accept="image/*" style={{ display: "none" }} onChange={(e) => { handleChange(e) }} required />
                            </label>
                        </div>

                        {wait ? <button className="submited">Adding...</button> : <button type="submit" className="submit-btn">Add Job</button>}
                    </form>
                </div>
            </div>
        </>
    )
}

export default Hero;