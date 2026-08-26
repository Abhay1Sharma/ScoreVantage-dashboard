import axios from "axios";
import toast from "react-hot-toast";
import { jwtDecode } from "jwt-decode";
import React, { useState, useEffect } from "react";
import { BlinkBlur } from "react-loading-indicators";

const backendUrl = process.env.REACT_APP_BACKEND_URL;
const token = localStorage.token;
const userId = token ? jwtDecode(token).id : null;

function Hero() {
    const [user, setUser] = useState(null);
    const [ready, setReady] = useState(false);
    const [allStudents, setAllStudents] = useState(null);

    const allCandidateInfo = async () => {
        try {
            const userInfo = await axios.post(`${backendUrl}/loggedUser`, { Id: userId });
            const res = await axios.get(`${backendUrl}/viewAllCandidate`);
            console.log(userInfo);
            setUser(userInfo.data.user);
            setAllStudents(res.data.allStudents);
            setReady(true);
        } catch (error) {
            console.log(error);
            toast.error("Try again, Something went wrong..");
        }
    }

    const likeCandidate = async (student) => {
        try {
            console.log(student);
            const res = await axios.post(`${backendUrl}/likeCandidate`, { student: student, userId: userId });
            console.log(res);
            setAllStudents(allStudents.map((std) => {
                if (std._id === student._id) {
                    return {
                        ...std,
                        hrLikes: res?.data?.stdUpdate?.hrLikes || res?.data?.stdUpdate?.hrLikes
                    };
                }
                return std;
            }));
        } catch (error) {
            console.log(error);
        }
    }

    const archeiveStudent = async (student) => {
        try {
            const studentId = student?._id;
            const res = await axios.post(`${backendUrl}/archeive`, { studentId: studentId, userId: userId });
            setUser({
                ...user,
                archeive: res?.data?.updateUser?.archeive || res?.data?.updateUser?.archeive
            }
            );
            console.log(res);
        } catch (error) {
            console.log(error);
        }
    }

    const hrView = async (student) => {
        try {
            console.log(student);
            const viewed = await axios.post(`${backendUrl}/hrView`, { studentId: student._id, userId: userId });
            console.log(viewed);
        } catch (error) {
            console.log(error);
        }
    }


    useEffect(() => { allCandidateInfo() }, []);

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

    if (allStudents) {

        return (
            <>
                <div className="AllCandidateEmptyState">
                    <div className="container empty-state-wrapper" style={{ userSelect: "none", padding: "4rem 0" }}>
                        <div className="row justify-content-center">

                            {/* Video Container */}
                            <div className="col-12 d-flex justify-content-center mb-4">
                                <video
                                    autoPlay
                                    muted
                                    loop
                                    playsInline
                                    disablePictureInPicture
                                    className="empty-state-video"
                                    style={{
                                        maxWidth: "65vh",
                                        mixBlendMode: "multiply", // Blends video background if it's white
                                        filter: "grayscale(20%)"   // Gives it a slightly more professional tone
                                    }}
                                    src={'https://cdnl.iconscout.com/lottie/premium/preview-watermark/candidate-searching-for-job-animation-gif-download-9769675.mp4'}
                                />
                            </div>
                            {/* Text Content */}
                            <div className="col-lg-6 text-center" style = {{ width: "100%" }} >
                                <h2 style={{ fontWeight: "600", letterSpacing: "-0.02em", color: "#111" }}>
                                    No candidates are currently available
                                </h2>
                                <p style={{ color: "#666", fontSize: "1.1rem" }}>
                                    No candidates to display yet. Post a job to start receiving applications.
                                </p>
                            </div>

                        </div>
                    </div>
                </div>
            </>
        )
    }

    return (
        <>
            <div className="cadidates" style={{ padding: "1rem" }}>
                {/* <!-- CANDIDATE MODULE --> */}
                {allStudents && allStudents.map((student) => (

                    <article className="violet-candidate-card" key={student?._id}>
                        {/* <!-- Profile Identification Block --> */}
                        <div className="profile-hero-segment">
                            <div className="avatar-frame">
                                <img src={student?.userProfile} alt={student?.username} />
                                <span className="metric-badge">{student?.atsScore}%</span>
                            </div>

                            <div className="hero-meta-data">
                                <h2>{student?.username}</h2>
                                <p className="role-text">{student?.targetRole}</p>
                                <div className="location-flex">
                                    <i className="fa-solid fa-location-dot"></i> {student?.location}
                                </div>
                            </div>
                        </div>

                        {/* <!-- Structured Meta Table --> */}
                        <table className="metadata-structured-table">
                            <tbody>
                                <tr>
                                    <td>
                                        <span className="table-icon-wrapper"><i className="fa-regular fa-envelope"></i> Email</span>
                                    </td>
                                    <td>
                                        <a href="mailto:alexandra.finch@design.io" className="interactive-link">{student?.email}</a>
                                    </td>
                                </tr>
                                {/* <tr>
                                    <td>
                                        <span className="table-icon-wrapper"><i className="fa-solid fa-sliders"></i> Stage Status</span>
                                    </td>
                                    <td>
                                        <span className="violet-status-capsule">
                                            <span className="status-dot"></span> Technical Review
                                        </span>
                                    </td>
                                </tr> */}
                                <tr>
                                    <td>
                                        <span className="table-icon-wrapper"><i className="fa-regular fa-id-card"></i> Executive Bio</span>
                                    </td>
                                    <td>
                                        <p className="bio-paragraph" title="Over 6 years orchestrating production-grade micro-frontends with React and Next.js systems.">
                                            {student?.bioSummary}
                                        </p>
                                    </td>
                                </tr>
                            </tbody>
                        </table>

                        {/* <!-- Document screening panel --> */}
                        {student?.resumeLink ?
                            <div className="document-screening-panel">
                                <div className="doc-meta-core">
                                    <i className="fa-regular fa-file-lines"></i>
                                    <div className="doc-title-stack">
                                        <span>View resume</span>
                                    </div>
                                </div>
                                <a href={student?.resumeLink} style={{ textDecoration: "none" }} rel="noreferrer">
                                    <span className="hr-action-trigger" onClick={() => { hrView(student) }}>
                                        View Resume  <i className="fa-solid fa-arrow-up-right-from-square"></i>
                                    </span></a>
                            </div> :
                            // < !--Document Empty/Missing State Panel -->
                            <div className="document-screening-panel state-empty">
                                <div className="doc-meta-core">
                                    <i className="fa-solid fa-circle-dashed"></i>
                                    <div className="doc-title-stack">
                                        <span className="empty-text">No resume uploaded</span>
                                    </div>
                                </div>
                                <span className="hr-action-trigger">
                                    Missing Document
                                </span>
                            </div>
                        }

                        {/* <!-- Action Workflow Controls --> */}
                        <div className="panel-footer-controls">
                            <div className="networks-cluster">
                                <a href={student?.linkedInUrl} target="_blank" className="network-btn" title="LinkedIn"><i className="fa-brands fa-linkedin-in"></i></a>
                                <a href={student?.githubUrl} target="_blank" className="network-btn" title="GitHub"><i className="fa-brands fa-github"></i></a>
                            </div>

                            <div className="workflow-buttons-group">
                                <button className="btn-reject" onClick={() => { archeiveStudent(student) }}>{user?.archeive?.includes(student._id) ? "Archevied" : "Archeive"}</button>
                                <button type="btn" className="btn-advance" style={{ backgroundColor: student?.hrLikes.includes(userId) ? "" : "white" }} onClick={() => { likeCandidate(student) }}>
                                    {student?.hrLikes.includes(userId) ? <i className="fa-solid fa-thumbs-up"></i> : <i className="fa-regular fa-thumbs-up"></i>}
                                </button>
                            </div>
                        </div>

                    </article>
                ))}
            </div>
        </>
    )
}

export default Hero;