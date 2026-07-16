import React from "react";
import axios from "axios";
import { useEffect } from "react";
import { useState } from "react";
import { jwtDecode } from "jwt-decode";

const backendUrl = process.env.REACT_APP_BACKEND_URL;
const token = localStorage.token;
const userId = token ? jwtDecode(token).id : null;

function Hero() {
    const [user, setUser] = useState(null);
    const [allStudents, setAllStudents] = useState([]);

    console.log(allStudents);

    const allCandidateInfo = async () => {
        try {
            const userInfo = await axios.get(`${backendUrl}/archeivedCandidate/${userId}`);
            console.log(userInfo);
            setAllStudents(userInfo?.data?.archeiveCandidate.archeive);
        } catch (error) {
            console.log(error);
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

    useEffect(() => { allCandidateInfo() }, []);

    if (allStudents.length == 0) {
        return (
            <>
                <div className="aesthetic-empty-wrapper">
                    <div className="glass-empty-card">
                        {/* Decorative glowing backdrops */}
                        <div className="glow-orb premium-violet"></div>
                        <div className="glow-orb soft-lavender"></div>

                        <div className="premium-illustration-zone">
                            <div className="premium-illustration-zone">
                                <div className="portal-arch-wrapper">
                                    {/* Dynamic floating sparkles */}
                                    <i className="fa-solid fa-sparkles floating-star star-1"></i>
                                    <i className="fa-solid fa-star floating-star star-2"></i>

                                    <div className="icon-badge-floating cap-badge">
                                        <i className="fa-solid fa-graduation-cap"></i>
                                    </div>
                                    <div className="icon-badge-floating user-badge">
                                        <i className="fa-solid fa-user-tie"></i>
                                    </div>

                                    {/* Central Focus Icon - Swapped to highly compatible FontAwesome Free classes */}
                                    <div className="central-portal-core">
                                        <i className="fa-regular fa-folder-open"></i>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <h3 className="aesthetic-title">Archive is Currently Clean</h3>
                        <p className="aesthetic-subtitle">
                            No dynamic <span className="highlight-text">Trainee</span> or <span className="highlight-text">Apprentice</span> profiles have been stored yet. Check back later!
                        </p>

                        <button className="aesthetic-action-btn" onClick={() => window.location.reload()}>
                            Refresh Dashboard <i className="fa-solid fa-arrow-rotate-right"></i>
                        </button>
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
                                    <span className="hr-action-trigger">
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