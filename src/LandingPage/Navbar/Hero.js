import React, { useEffect } from "react";
import axios from "axios";
import { useState } from "react";
import { jwtDecode } from "jwt-decode";
import { Link } from "react-router-dom";

const frontendUrl = process.env.REACT_APP_FRONTEND_URL;
const backendUrl = process.env.REACT_APP_BACKEND_URL;

function Hero() {
    const [user, setUser] = useState();
    const token = localStorage.token;
    const decodeId = token ? jwtDecode(token).id : null;

    const handlelogout = () => {
        localStorage.clear();
        window.location.href = `${frontendUrl}`;
    };


    const userInfo = async () => {
        try {
            const userData = await axios.post(`${backendUrl}/loggedUser`, { Id: decodeId });
            setUser(userData.data.user);
        } catch (error) {
            console.log(error);
        }
    }

    useEffect(() => { userInfo() }, []);

    return (
        <>
            < nav className="navbar navbar-expand-lg sticky-top border-bottom" style={{ color: "#b581dc", backgroundColor: "#e9ddf5", height: "4rem", border: "none", position: "sticky", top: 0, zIndex: 100, boxShadow: "none" }}>
                <div className="container-fluid" style={{}}>
                    <div className="brand">
                        {/* <i className="fa-solid fa-wand-magic-sparkles brand-icon"></i> */}
                        {/* <img style={{ width: "7.5rem" }} src="https://res.cloudinary.com/duogcdkyj/image/upload/v1782448923/5b7a8eb9-c9a7-461c-b74b-5d3977b844f9_ybzofo.jpg" alt="navbar-logo" /> */}
                        {/* <span>ScoreVantage</span> */}
                        <div className="scorevantage-badge">
                            <i className="fa-solid fa-wand-magic-sparkles brand-icon"></i>
                            <Link to={process.env.REACT_APP_DASHBOARD_URL} className="badge-text" style={{ textDecoration: "none", color: "#985eb7" }}>ScoreVantage</Link>
                        </div>
                    </div>
                    {/* <Link className="navbar-brand" to={"/"} style={{ width: "30%", }}><i className="fa-solid fa-dumbbell" style={{ color: "red", height: "2rem", width: "2rem" }}> < span style={{ color: "#848080ff" }}>Find</span><span style={{ color: "#FF3D00" }}>Buddy</span></i> </Link> */}
                    <button className="navbar-toggler" type="button" style={{ border: "none", color: "white" }} data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
                        <span style={{ border: "none", color: "white" }} className="navbar-toggler-icon"></span>
                    </button>
                    <div style={{ backgroundColor: '#e9ddf5', border: "none" }} className="collapse navbar-collapse" id="navbarSupportedContent">
                        <ul className="navbar-nav mb-2 mb-lg-0" style={{ margin: "0 auto", backgroundColor: "#e9ddf5" }}>
                            <li className="nav-item">
                                {
                                    user && user.isStudent ? <Link to="/" className="nav-item"><i className="fa-solid fa-columns"></i> My Dashboard</Link> :
                                        <Link to="/" className="nav-item"><i className="fa-solid fa-columns"></i>My Dashboard</Link>
                                }
                            </li>
                            {user?.isStudent &&
                                <li className="nav-item">
                                    <Link style={{ textDecortion: "none" }} to="/upload-resume" className="nav-item"><i className="fa-solid fa-folder-open"></i> Upload Resume </Link>
                                    {/* <Link className="nav-link active m-1.5" to={"/feature"}>My Resumes</Link > */}
                                </li>
                            }
                            <li className="nav-item">
                                <Link to="/showjobs" className="nav-item"><i className="fa-solid fa-chart-line"></i> Job Match</Link>
                            </li>
                            {user?.isEmployee &&
                                <li className="nav-item">
                                    <Link to="/addJobs" className="nav-item"><i class="fa-solid fa-box-archive"></i> Add Jobs </Link>
                                </li>
                            }
                            {user?.isEmployee &&
                                <li className="nav-item">
                                    <Link to="/archeive" className="nav-item"><i class="fa-solid fa-box-archive"></i> Archeive </Link>
                                </li>
                            }
                            {user?.isEmployee &&
                                <li className="nav-item">
                                    <Link className="nav-item" to="/view-candidates"><i className="fa-solid fa-sliders"></i> View Candidates </Link>
                                </li>
                            }
                            {/* LOGGED IN */}
                            <li className="nav-item" onClick={() => { handlelogout() }} >
                                <a href="#" className="nav-item"><i className="fa-solid fa-right-from-bracket fa-rotate-180"></i> Logout </a>
                            </li>
                        </ul>

                        {/* {user && <div className="user-profile">
                            <div className="user-info">
                                <span className="user-name">Hello, {user.username}</span>
                                <span className="user-role"></span>
                            </div>
                            <img data-bs-toggle="tooltip" data-bs-placement="bottom" title={`Hello, ${user.username}`}
                                className="avatar"
                                src={`https://ui-avatars.com/api/?name=${user.username}&background=random&color=fff&rounded=true`}
                                alt="Avatar"
                            />
                        </div>} */}

                        {user && <div className="user-profile" style={{ display: "flex", justifyContent: "center", alignItems: "center", gap: "1rem" }}>
                            <div className="user-info">
                                <span className="user-name">Hello, {user.username}</span>
                                <span className="user-role"></span>
                            </div>
                            <img data-bs-toggle="tooltip" data-bs-placement="bottom" title={`Hello, ${user.username}`}
                                className="avatar"
                                src={`https://ui-avatars.com/api/?name=${user.username}&background=8e6ab3&color=fff&rounded=true`}
                                alt="Avatar"

                            />
                        </div>}

                    </div>
                </div>
            </nav>
        </>
    )
}

export default Hero;