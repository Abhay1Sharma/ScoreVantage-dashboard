// import axios from "axios";
// import { jwtDecode } from "jwt-decode";
// import React, { useState } from "react";
// import toast from "react-hot-toast";

// const backendUrl = process.env.REACT_APP_BACKEND_URL;
// // const token = localStorage.token;
// // const userId = token ? jwtDecode(token).id : null;

// // console.log(userId);

// function Hero({ userId }) {
//     const [data, setData] = useState({
//         targetRole: "",
//         portfolioUrl: "",
//         linkedInUrl: "",
//         location: "",
//         bioSummary: ""
//     });

//     const [profilePhoto, setProfilePhoto] = useState(null);
//     const [currentSkill, setCurrentSkill] = useState("");
//     const [skillsList, setSkillsList] = useState(["React", "TypeScript"]);
//     const [focusedField, setFocusedField] = useState(null);
//     const [ready, setReady] = useState(false);
//     // const [profilePhoto, setProfilePhoto] = useState(null);

//     const handleInputChange = (e) => {
//         const { name, value } = e.target;
//         setData(prev => ({ ...prev, [name]: value }));
//     };

//     const handleFileChange = (e) => {
//         const file = e.target.files[0];
//         if (file) setProfilePhoto(file);
//     };

//     const addSkill = (e) => {
//         if (e.key === "Enter" && currentSkill.trim()) {
//             if (!skillsList.includes(currentSkill.trim())) {
//                 setSkillsList([...skillsList, currentSkill.trim()]);
//             }
//             setCurrentSkill("");
//         }
//     };

//     const removeSkill = (indexToRemove) => {
//         setSkillsList(skillsList.filter((_, i) => i !== indexToRemove));
//     };

//     const handleSubmit = async (e) => {
//         try {
//             const formData = new FormData();
//             formData.append("profileImage", profilePhoto);
//             Object.entries(data).forEach(([key, value]) => {
//                 formData.append(key, value);
//             });
//             formData.append("userId", userId);

//             const studentInfo = await axios.post(`${backendUrl}/studentInfo`, formData);
//             console.log(studentInfo);
//             toast.success("Profile Successfully created!!");
//             setTimeout(() => { window.location.href = `${dashboardUrl}` }, 3000);
//         } catch (error) {
//             console.log(error);
//         }
//     };

//     const getInputStyle = (fieldName) => ({
//         width: "100%",
//         backgroundColor: "#ffffff",
//         border: "1px solid",
//         borderColor: focusedField === fieldName ? "#c488f0" : "#f2eff6",
//         borderRadius: "14px",
//         padding: "16px 20px",
//         fontSize: "14px",
//         color: "#0c090e",
//         fontFamily: "inherit",
//         outline: "none",
//         boxShadow: focusedField === fieldName ? "0 8px 24px rgba(196, 136, 240, 0.04)" : "none",
//         transition: "all 0.3s cubic-bezier(0.16, 1, 0.3, 1)"
//     });

//     return (
//         <main style={{
//             backgroundColor: "#ffffff",
//             minHeight: "max-content",
//             padding: "51px 51px",
//             fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
//             color: "#0c090e",
//             position: "relative",
//             overflow: "clip"
//         }}>

//             {/* Decorative Atmospheric Radial Halos */}
//             <div style={{ position: "absolute", top: "-10%", right: "-5%", width: "600px", height: "600px", borderRadius: "50%", background: "radial-gradient(circle, rgba(224, 176, 255, 0.18) 0%, rgba(255,255,255,0) 70%)", filter: "blur(50px)", pointerEvents: "none" }}></div>
//             <div style={{ position: "absolute", bottom: "-15%", left: "-10%", width: "550px", height: "550px", borderRadius: "50%", background: "radial-gradient(circle, rgba(196, 136, 240, 0.12) 0%, rgba(255,255,255,0) 70%)", filter: "blur(40px)", pointerEvents: "none" }}></div>

//             {/* Axis Framing Separator Line */}
//             <div style={{ position: "absolute", top: "0", left: "420px", bottom: "0", width: "1px", backgroundColor: "#f5f2f8" }}></div>

//             <div style={{ display: "grid", gridTemplateColumns: "320px 1fr", gap: "100px", maxWidth: "1300px", margin: "0 auto", position: "relative", zIndex: 10 }}>

//                 {/* LEFT COLUMN: Structural Subtext Framing */}
//                 <aside style={{ position: "sticky", top: "80px", height: "fit-content" }}>
//                     <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "24px" }}>
//                         <span style={{ fontSize: "10px", fontWeight: "700", textTransform: "uppercase", letterSpacing: "4px", color: "#c488f0" }}>Profile Engine</span>
//                         <div style={{ width: "12px", height: "1px", backgroundColor: "#e0b0ff" }}></div>
//                         <span style={{ fontSize: "11px", color: "#aba4b3" }}>Step // 02</span>
//                     </div>

//                     <h1 style={{ fontSize: "38px", fontWeight: "300", letterSpacing: "-1.5px", margin: "0 0 16px 0", lineHeight: "1.1" }}>
//                         Candidate <span style={{ fontWeight: "500" }}>Credentials</span>
//                     </h1>
//                     <p style={{ fontSize: "14px", color: "#6d6475", lineHeight: "1.6", margin: 0 }}>
//                         Submit your core skill frameworks, workspace expectations, and verification files directly into our machine learning routing matrix.
//                     </p>
//                 </aside>

//                 {/* RIGHT COLUMN: Interactive Entry Shell */}
//                 <section>
//                     <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "48px" }}>


//                         {/* SEGMENT 1: Base Identity Details */}

//                         <div>
//                             <h3 style={{ fontSize: "16px", fontWeight: "600", margin: "0 0 24px 0", letterSpacing: "-0.2px", borderBottom: "1px solid #f8f6fa", paddingBottom: "12px" }}>Identity Coordinates</h3>
//                             <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "24px" }}>
//                                 <div>
//                                     <span style={{ fontSize: "12px", fontWeight: "700", textTransform: "uppercase", letterSpacing: "1px", color: "#9c94a6", display: "block", marginBottom: "12px" }}>Profile Photo</span>
//                                     <label style={{
//                                         display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
//                                         height: "160px", backgroundColor: "#ffffff", borderRadius: "20px", width: "fit-content",
//                                         border: "1px dashed rgba(196, 136, 240, 0.4)", cursor: "pointer", position: "relative", overflow: "hidden",
//                                         transition: "all 0.3s ease"
//                                     }}>
//                                         <input type="file" accept="image/*" onChange={(e) => handleFileChange(e, "profile")} style={{ display: "none", width: "fit-content" }} required />
//                                         {profilePhoto ? (
//                                             <img src={URL.createObjectURL(profilePhoto)} alt="Profile Preview" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
//                                         ) : (
//                                             <div style={{ textAlign: "center", padding: "20px" }}>
//                                                 <span style={{ color: "#c488f0", fontSize: "13px", fontWeight: "600" }}>Upload Portrait</span>
//                                                 <span style={{ display: "block", fontSize: "11px", color: "#aba4b3", marginTop: "4px" }}>SVG, PNG, JPG inside 5MB</span>
//                                             </div>
//                                         )}
//                                     </label>
//                                 </div>
//                                 <div>
//                                     <label style={{ fontSize: "11px", fontWeight: "700", textTransform: "uppercase", letterSpacing: "0.5px", color: "#6d6475", display: "block", marginBottom: "8px" }}>Target Role / Title</label>
//                                     <input
//                                         type="text" name="targetRole" placeholder="Senior Frontend Engineer"
//                                         value={data.targetRole} onChange={handleInputChange}
//                                         onFocus={() => setFocusedField("targetRole")} onBlur={() => setFocusedField(null)}
//                                         style={getInputStyle("targetRole")}
//                                         required
//                                     />
//                                 </div>
//                             </div>
//                         </div>

//                         {/* SEGMENT 2: Professional Infrastructure Links */}
//                         <div>
//                             <h3 style={{ fontSize: "16px", fontWeight: "600", margin: "0 0 24px 0", letterSpacing: "-0.2px", borderBottom: "1px solid #f8f6fa", paddingBottom: "12px" }}>Digital Nodes</h3>
//                             <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "24px" }}>
//                                 <div>
//                                     <label style={{ fontSize: "11px", fontWeight: "700", textTransform: "uppercase", letterSpacing: "0.5px", color: "#6d6475", display: "block", marginBottom: "8px" }}>LinkedIn Matrix URL</label>
//                                     <input
//                                         type="url" name="linkedInUrl" placeholder="linkedin.com/in/username"
//                                         value={data.linkedInUrl} onChange={handleInputChange}
//                                         onFocus={() => setFocusedField("linkedInUrl")} onBlur={() => setFocusedField(null)}
//                                         style={getInputStyle("linkedInUrl")} required
//                                     />
//                                 </div>
//                                 <div>
//                                     <label style={{ fontSize: "11px", fontWeight: "700", textTransform: "uppercase", letterSpacing: "0.5px", color: "#6d6475", display: "block", marginBottom: "8px" }}>Github Matrix URL</label>
//                                     <input
//                                         type="url" name="portfolioUrl" placeholder="github.com/username"
//                                         value={data.portfolioUrl} onChange={handleInputChange}
//                                         onFocus={() => setFocusedField("portfolioUrl")} onBlur={() => setFocusedField(null)}
//                                         style={getInputStyle("portfolioUrl")}
//                                         required
//                                     />
//                                 </div>
//                                 <div>
//                                     <label style={{ fontSize: "11px", fontWeight: "700", textTransform: "uppercase", letterSpacing: "0.5px", color: "#6d6475", display: "block", marginBottom: "8px" }}>Location</label>
//                                     <input
//                                         type="text" name="location" placeholder="Noida, India"
//                                         value={data.location} onChange={handleInputChange}
//                                         onFocus={() => setFocusedField("location")} onBlur={() => setFocusedField(null)}
//                                         style={getInputStyle("location")}
//                                         required
//                                     />
//                                 </div>
//                             </div>
//                         </div>
//                         <div>
//                             <label style={{ fontSize: "11px", fontWeight: "700", textTransform: "uppercase", letterSpacing: "0.5px", color: "#6d6475", display: "block", marginBottom: "8px" }}>biography (Professional)</label>
//                             <textarea
//                                 type="text" name="bioSummary" placeholder="Passionate foundational developer skilled in modern web frameworks, looking to scale academic project insights into high-performance corporate engineering pipelines."
//                                 value={data.bioSummary} onChange={handleInputChange}
//                                 onFocus={() => setFocusedField("bioSummary")} onBlur={() => setFocusedField(null)}
//                                 style={getInputStyle("bioSummary")}
//                                 required
//                             ></textarea>
//                         </div>

//                         {/* Bottom Form Submission Processing Node */}
//                         <div style={{ borderTop: "1px solid #f5f2f8", paddingTop: "32px", display: "flex", justifyContent: "flex-end" }}>
//                             <button type="submit" style={{
//                                 backgroundColor: "#0c090e", color: "#ffffff", border: "none", borderRadius: "100px",
//                                 padding: "18px 40px", fontSize: "14px", fontWeight: "600", cursor: "pointer", letterSpacing: "0.2px",
//                                 boxShadow: "0 16px 32px rgba(12, 9, 14, 0.12)", display: "flex", alignItems: "center", gap: "12px"
//                             }}>
//                                 Broadcast Candidate Node
//                                 <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
//                                     <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
//                                 </svg>
//                             </button>
//                         </div>

//                     </form>
//                 </section>

//             </div>
//         </main>
//     );
// }

// export default Hero;

import axios from "axios";
import { jwtDecode } from "jwt-decode";
import React, { useState } from "react";
import toast from "react-hot-toast";

const backendUrl = process.env.REACT_APP_BACKEND_URL;
// If dashboardUrl is coming from environment variables, grab it here:
const dashboardUrl = process.env.REACT_APP_DASHBOARD_URL || "/dashboard"; 

function Hero({ userId }) {
    const [data, setData] = useState({
        targetRole: "",
        portfolioUrl: "",
        linkedInUrl: "",
        location: "",
        bioSummary: ""
    });

    const [profilePhoto, setProfilePhoto] = useState(null);
    const [currentSkill, setCurrentSkill] = useState("");
    const [skillsList, setSkillsList] = useState(["React", "TypeScript"]);
    const [focusedField, setFocusedField] = useState(null);
    const [ready, setReady] = useState(false);
    const [wait, setWait] = useState(false); // Added wait state for submission tracking

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setData(prev => ({ ...prev, [name]: value }));
    };

    const handleFileChange = (e) => {
        const file = e.target.files[0];
        if (file) setProfilePhoto(file);
    };

    const addSkill = (e) => {
        if (e.key === "Enter" && currentSkill.trim()) {
            e.preventDefault(); // Stop Enter key from accidentally firing form submission
            if (!skillsList.includes(currentSkill.trim())) {
                setSkillsList([...skillsList, currentSkill.trim()]);
            }
            setCurrentSkill("");
        }
    };

    const removeSkill = (indexToRemove) => {
        setSkillsList(skillsList.filter((_, i) => i !== indexToRemove));
    };

    const handleSubmit = async (e) => {
        // FIX 1: Stop the browser from executing a native page reload
        e.preventDefault(); 
        
        setWait(true);

        try {
            const formData = new FormData();
            
            // Append files securely
            if (profilePhoto) {
                formData.append("profileImage", profilePhoto);
            }
            
            // Append standard key-value pairs
            Object.entries(data).forEach(([key, value]) => {
                formData.append(key, value);
            });
            
            // FIX 2: Append the skills list state array so it doesn't get left behind
            formData.append("skills", JSON.stringify(skillsList));
            formData.append("userId", userId);

            console.log("Deploying data package payload...");
            const studentInfo = await axios.post(`${backendUrl}/studentInfo`, formData);
            
            console.log("Server Response:", studentInfo.data);
            toast.success("Profile Successfully created!!");
            
            // FIX 3: dashboardUrl is now safely defined at the top of the file
            setTimeout(() => { 
                window.location.href = `${dashboardUrl}`; 
            }, 3000);
        } catch (error) {
            console.error("Submission pipeline error:", error);
            toast.error("Failed to build candidate profile registry.");
        } finally {
            setWait(false);
        }
    };

    const getInputStyle = (fieldName) => ({
        width: "100%",
        backgroundColor: "#ffffff",
        border: "1px solid",
        borderColor: focusedField === fieldName ? "#c488f0" : "#f2eff6",
        borderRadius: "14px",
        padding: "16px 20px",
        fontSize: "14px",
        color: "#0c090e",
        fontFamily: "inherit",
        outline: "none",
        boxShadow: focusedField === fieldName ? "0 8px 24px rgba(196, 136, 240, 0.04)" : "none",
        transition: "all 0.3s cubic-bezier(0.16, 1, 0.3, 1)"
    });

    return (
        <main style={{
            backgroundColor: "#ffffff",
            minHeight: "max-content",
            padding: "51px 51px",
            fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
            color: "#0c090e",
            position: "relative",
            overflow: "clip"
        }}>

            {/* Decorative Atmospheric Radial Halos */}
            <div style={{ position: "absolute", top: "-10%", right: "-5%", width: "600px", height: "600px", borderRadius: "50%", background: "radial-gradient(circle, rgba(224, 176, 255, 0.18) 0%, rgba(255,255,255,0) 70%)", filter: "blur(50px)", pointerEvents: "none" }}></div>
            <div style={{ position: "absolute", bottom: "-15%", left: "-10%", width: "550px", height: "550px", borderRadius: "50%", background: "radial-gradient(circle, rgba(196, 136, 240, 0.12) 0%, rgba(255,255,255,0) 70%)", filter: "blur(40px)", pointerEvents: "none" }}></div>

            {/* Axis Framing Separator Line */}
            <div style={{ position: "absolute", top: "0", left: "420px", bottom: "0", width: "1px", backgroundColor: "#f5f2f8" }}></div>

            <div style={{ display: "grid", gridTemplateColumns: "320px 1fr", gap: "100px", maxWidth: "1300px", margin: "0 auto", position: "relative", zIndex: 10 }}>

                {/* LEFT COLUMN: Structural Subtext Framing */}
                <aside style={{ position: "sticky", top: "80px", height: "fit-content" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "24px" }}>
                        <span style={{ fontSize: "10px", fontWeight: "700", textTransform: "uppercase", letterSpacing: "4px", color: "#c488f0" }}>Profile Engine</span>
                        <div style={{ width: "12px", height: "1px", backgroundColor: "#e0b0ff" }}></div>
                        <span style={{ fontSize: "11px", color: "#aba4b3" }}>Step // 02</span>
                    </div>

                    <h1 style={{ fontSize: "38px", fontWeight: "300", letterSpacing: "-1.5px", margin: "0 0 16px 0", lineHeight: "1.1" }}>
                        Candidate <span style={{ fontWeight: "500" }}>Credentials</span>
                    </h1>
                    <p style={{ fontSize: "14px", color: "#6d6475", lineHeight: "1.6", margin: 0 }}>
                        Submit your core skill frameworks, workspace expectations, and verification files directly into our machine learning routing matrix.
                    </p>
                </aside>

                {/* RIGHT COLUMN: Interactive Entry Shell */}
                <section>
                    <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "48px" }}>

                        {/* SEGMENT 1: Base Identity Details */}
                        <div>
                            <h3 style={{ fontSize: "16px", fontWeight: "600", margin: "0 0 24px 0", letterSpacing: "-0.2px", borderBottom: "1px solid #f8f6fa", paddingBottom: "12px" }}>Identity Coordinates</h3>
                            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "24px" }}>
                                <div>
                                    <span style={{ fontSize: "12px", fontWeight: "700", textTransform: "uppercase", letterSpacing: "1px", color: "#9c94a6", display: "block", marginBottom: "12px" }}>Profile Photo</span>
                                    <label style={{
                                        display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
                                        height: "160px", backgroundColor: "#ffffff", borderRadius: "20px", width: "fit-content",
                                        border: "1px dashed rgba(196, 136, 240, 0.4)", cursor: "pointer", position: "relative", overflow: "hidden",
                                        transition: "all 0.3s ease"
                                    }}>
                                        <input type="file" accept="image/*" onChange={handleFileChange} style={{ display: "none" }} />
                                        {profilePhoto ? (
                                            <img src={URL.createObjectURL(profilePhoto)} alt="Profile Preview" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                                        ) : (
                                            <div style={{ textAlign: "center", padding: "20px" }}>
                                                <span style={{ color: "#c488f0", fontSize: "13px", fontWeight: "600" }}>Upload Portrait</span>
                                                <span style={{ display: "block", fontSize: "11px", color: "#aba4b3", marginTop: "4px" }}>SVG, PNG, JPG inside 5MB</span>
                                            </div>
                                        )}
                                    </label>
                                </div>
                                <div>
                                    <label style={{ fontSize: "11px", fontWeight: "700", textTransform: "uppercase", letterSpacing: "0.5px", color: "#6d6475", display: "block", marginBottom: "8px" }}>Target Role / Title</label>
                                    <input
                                        type="text" name="targetRole" placeholder="Senior Frontend Engineer"
                                        value={data.targetRole} onChange={handleInputChange}
                                        onFocus={() => setFocusedField("targetRole")} onBlur={() => setFocusedField(null)}
                                        style={getInputStyle("targetRole")}
                                        required
                                    />
                                </div>
                            </div>
                        </div>

                        {/* SKILLS INPUT SECTION (Added layout support for your addSkill mechanism) */}
                        <div>
                            <label style={{ fontSize: "11px", fontWeight: "700", textTransform: "uppercase", letterSpacing: "0.5px", color: "#6d6475", display: "block", marginBottom: "8px" }}>Core Competency Skills (Press Enter to Add)</label>
                            <input
                                type="text"
                                placeholder="Add skill and hit Enter..."
                                value={currentSkill}
                                onChange={(e) => setCurrentSkill(e.target.value)}
                                onKeyDown={addSkill}
                                onFocus={() => setFocusedField("skills")}
                                onBlur={() => setFocusedField(null)}
                                style={getInputStyle("skills")}
                            />
                            <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", marginTop: "12px" }}>
                                {skillsList.map((skill, index) => (
                                    <span key={index} style={{ display: "inline-flex", alignItems: "center", gap: "6px", backgroundColor: "#f5f2f8", color: "#6d6475", padding: "6px 14px", borderRadius: "100px", fontSize: "12px", fontWeight: "500" }}>
                                        {skill}
                                        <button type="button" onClick={() => removeSkill(index)} style={{ border: "none", background: "none", color: "#aba4b3", cursor: "pointer", fontSize: "12px", padding: 0 }}>×</button>
                                    </span>
                                ))}
                            </div>
                        </div>

                        {/* SEGMENT 2: Professional Infrastructure Links */}
                        <div>
                            <h3 style={{ fontSize: "16px", fontWeight: "600", margin: "0 0 24px 0", letterSpacing: "-0.2px", borderBottom: "1px solid #f8f6fa", paddingBottom: "12px" }}>Digital Nodes</h3>
                            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "24px" }}>
                                <div>
                                    <label style={{ fontSize: "11px", fontWeight: "700", textTransform: "uppercase", letterSpacing: "0.5px", color: "#6d6475", display: "block", marginBottom: "8px" }}>LinkedIn Matrix URL</label>
                                    <input
                                        type="url" name="linkedInUrl" placeholder="https://linkedin.com/in/username"
                                        value={data.linkedInUrl} onChange={handleInputChange}
                                        onFocus={() => setFocusedField("linkedInUrl")} onBlur={() => setFocusedField(null)}
                                        style={getInputStyle("linkedInUrl")} required
                                    />
                                </div>
                                <div>
                                    <label style={{ fontSize: "11px", fontWeight: "700", textTransform: "uppercase", letterSpacing: "0.5px", color: "#6d6475", display: "block", marginBottom: "8px" }}>Github Matrix URL</label>
                                    <input
                                        type="url" name="portfolioUrl" placeholder="https://github.com/username"
                                        value={data.portfolioUrl} onChange={handleInputChange}
                                        onFocus={() => setFocusedField("portfolioUrl")} onBlur={() => setFocusedField(null)}
                                        style={getInputStyle("portfolioUrl")}
                                        required
                                    />
                                </div>
                                <div>
                                    <label style={{ fontSize: "11px", fontWeight: "700", textTransform: "uppercase", letterSpacing: "0.5px", color: "#6d6475", display: "block", marginBottom: "8px" }}>Location</label>
                                    <input
                                        type="text" name="location" placeholder="Noida, India"
                                        value={data.location} onChange={handleInputChange}
                                        onFocus={() => setFocusedField("location")} onBlur={() => setFocusedField(null)}
                                        style={getInputStyle("location")}
                                        required
                                    />
                                </div>
                            </div>
                        </div>
                        <div>
                            <label style={{ fontSize: "11px", fontWeight: "700", textTransform: "uppercase", letterSpacing: "0.5px", color: "#6d6475", display: "block", marginBottom: "8px" }}>biography (Professional)</label>
                            <textarea
                                name="bioSummary" placeholder="Passionate foundational developer skilled in modern web frameworks..."
                                value={data.bioSummary} onChange={handleInputChange}
                                onFocus={() => setFocusedField("bioSummary")} onBlur={() => setFocusedField(null)}
                                style={{ ...getInputStyle("bioSummary"), height: "100px", resize: "vertical" }}
                                required
                            ></textarea>
                        </div>

                        {/* Bottom Form Submission Processing Node */}
                        <div style={{ borderTop: "1px solid #f5f2f8", paddingTop: "32px", display: "flex", justifyContent: "flex-end" }}>
                            <button type="submit" disabled={wait} style={{
                                backgroundColor: wait ? "#9c94a6" : "#0c090e", color: "#ffffff", border: "none", borderRadius: "100px",
                                padding: "18px 40px", fontSize: "14px", fontWeight: "600", cursor: wait ? "not-allowed" : "pointer", letterSpacing: "0.2px",
                                boxShadow: "0 16px 32px rgba(12, 9, 14, 0.12)", display: "flex", alignItems: "center", gap: "12px"
                            }}>
                                {wait ? "Broadcasting Matrix..." : "Broadcast Candidate Node"}
                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                                </svg>
                            </button>
                        </div>

                    </form>
                </section>

            </div>
        </main>
    );
}

export default Hero;