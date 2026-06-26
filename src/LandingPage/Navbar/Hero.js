import React from "react";
import axios from "axios";
import { useState } from "react";
import { jwtDecode } from "jwt-decode";
import { Link } from "react-router-dom";

const frontendUrl = "http://localhost:3000";
const backendUrl = "http://localhost:3001";
// const token = localStorage.token;
// const decodeId = jwtDecode(token).id;
// console.log(token);

function Hero() {
    const [user, setUser] = useState();

    const handlelogout = () => {
        localStorage.clear();
        window.location.href = `${frontendUrl}`;
    };


    // const userInfo = async () => {
    //     try {
    //         const userData = await axios.post(`${backendUrl}/loggedUser`, { Id: decodeId });
    //         console.log(userData);
    //         return userData;
    //     } catch (error) {
    //         console.log(error);
    //     }
    // }

    return (
        <>
            < nav className="navbar navbar-expand-lg sticky-top border-bottom" style={{ color: "#b581dc", backgroundColor: "#e9ddf5", height: "4rem", border: "none", position: "sticky", top: 0, zIndex: 100, boxShadow: "none" }
            }>
                <div className="container-fluid" style={{}}>
                    <div class="brand">
                        {/* <i class="fa-solid fa-wand-magic-sparkles brand-icon"></i> */}
                        {/* <img style={{ width: "7.5rem" }} src="https://res.cloudinary.com/duogcdkyj/image/upload/v1782448923/5b7a8eb9-c9a7-461c-b74b-5d3977b844f9_ybzofo.jpg" alt="navbar-logo" /> */}
                        {/* <span>ScoreVantage</span> */}
                        <div class="scorevantage-badge">
                            <i class="fa-solid fa-wand-magic-sparkles brand-icon"></i>
                            <span class="badge-text">ScoreVantage</span>
                        </div>
                    </div>
                    {/* <Link className="navbar-brand" to={"/"} style={{ width: "30%", }}><i className="fa-solid fa-dumbbell" style={{ color: "red", height: "2rem", width: "2rem" }}> < span style={{ color: "#848080ff" }}>Find</span><span style={{ color: "#FF3D00" }}>Buddy</span></i> </Link> */}
                    <button className="navbar-toggler" type="button" style={{ border: "none", color: "white" }} data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
                        <span style={{ border: "none", color: "white" }} className="navbar-toggler-icon"></span>
                    </button>
                    <div style={{ backgroundColor: '#e9ddf5', border: "none" }} className="collapse navbar-collapse" id="navbarSupportedContent">
                        <ul className="navbar-nav mb-2 mb-lg-0" style={{ margin: "0 auto", backgroundColor: "#e9ddf5" }}>
                            <li className="nav-item">
                                <a href="#" class="nav-item"><i class="fa-solid fa-columns"></i> Dashboard</a>
                            </li>
                            <li className="nav-item">
                                <a href="#" class="nav-item"><i class="fa-solid fa-folder-open"></i> My Resumes</a>
                                {/* <Link className="nav-link active m-1.5" to={"/feature"}>My Resumes</Link > */}
                            </li>
                            <li className="nav-item">
                                <a href="#" class="nav-item"><i class="fa-solid fa-chart-line"></i> Job Match</a>
                            </li>
                            <li className="nav-item">
                                <a href="#" class="nav-item"><i class="fa-solid fa-sliders"></i> Preferences</a>
                            </li>
                            {/* LOGGED IN */}
                            <li className="nav-item" onClick={() => { handlelogout() }} >
                                <a href="#" class="nav-item"><i class="fa-solid fa-sliders"></i> LogOut </a>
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

                        <div className="user-profile" style={{ display: "flex", justifyContent: "center", alignItems: "center", gap: "1rem" }}>
                            <div className="user-info">
                                <span className="user-name">Hello, {"Abhay Sharma"}</span>
                                <span className="user-role"></span>
                            </div>
                            <img data-bs-toggle="tooltip" data-bs-placement="bottom" title={`Hello, ${"Abhay Sharma"}`}
                                className="avatar"
                                src={`https://ui-avatars.com/api/?name=${"Abhay-Sharma"}&background=8e6ab3&color=fff&rounded=true`}
                                alt="Avatar"

                            />
                        </div>

                    </div>
                </div>
            </nav>
        </>
    )
}

export default Hero;