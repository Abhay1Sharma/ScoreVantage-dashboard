import axios from "axios";
import { jwtDecode } from "jwt-decode";
import React, { useState } from "react";
import toast from "react-hot-toast";
import StudentForm from "../StudentForm/StudentForm.js";

const token = localStorage.token;
const userId = token ? jwtDecode(token).id : null;
const backendUrl = process.env.REACT_APP_BACKEND_URL;
const dashboardUrl = process.env.REACT_APP_DASHBOARD_URL;

if (!token) {
    window.location.reload();
}

function Hero({ type }) {
    const [formData, setFormData] = useState({
        organizationName: "",
        workExperience: "",
        hrContactEmail: "",
        hrContactPhone: "",
        departmentScope: "",
        corporateLocation: "",
        userId: userId,
    });

    const [wait, setWait] = useState(false);
    const [orgPhoto, setOrgPhoto] = useState(null);
    const [profilePhoto, setProfilePhoto] = useState(null);
    const [focusedField, setFocusedField] = useState(null);

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleFileChange = (e, type) => {
        const file = e.target.files[0];
        if (!file) return;

        if (type === "profile") setProfilePhoto(file);
        if (type === "organization") setOrgPhoto(file);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const form = new FormData();

            setWait(true);

            // 1. Append standard text data
            Object.entries(formData).forEach((key, value) => {
                console.log(key, value);
                form.append(key, value);
            });

            // 2. Append file binaries safely if they exist
            if (orgPhoto) form.append("orgPhoto", orgPhoto);
            if (profilePhoto) form.append("profilePhoto", profilePhoto);
            form.append("userId", userId);

            console.log("Deploying data package payload...");
            const submitForm = await axios.post(`${backendUrl}/sumbitHrInfo`, form, {
                headers: {
                    "Content-Type": "multipart/form-data"
                }
            });
            console.log("Server Response:", submitForm.data);
            toast.success("Profile Successfully Created!");
            setTimeout(() => { window.location.href = `${dashboardUrl}` }, 3000);
        } catch (error) {
            console.error("Submission Error:", error);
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

    if (type === "student") {

        return (
            <>
                <StudentForm userId={userId} />
            </>
        )
    }

    return (
        <>
            <main style={{
                backgroundColor: "#ffffff",
                height: "auto",
                padding: "80px 100px",
                fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
                color: "#0c090e",
                position: "relative",
                overflow: "clip"
            }}>

                <div style={{ position: "absolute", top: "-15%", right: "-10%", width: "600px", height: "600px", borderRadius: "50%", background: "radial-gradient(circle, rgba(224, 176, 255, 0.2) 0%, rgba(255,255,255,0) 70%)", filter: "blur(50px)", pointerEvents: "none" }}></div>
                <div style={{ position: "absolute", bottom: "-10%", left: "-5%", width: "500px", height: "500px", borderRadius: "50%", background: "radial-gradient(circle, rgba(196, 136, 240, 0.1) 0%, rgba(255,255,255,0) 70%)", filter: "blur(40px)", pointerEvents: "none" }}></div>

                <div style={{ position: "absolute", top: "0", left: "420px", bottom: "0", width: "1px", backgroundColor: "#f5f2f8" }}></div>

                <div style={{ display: "grid", gridTemplateColumns: "320px 1fr", gap: "100px", maxWidth: "1300px", margin: "0 auto", position: "relative", zIndex: 10 }}>

                    <aside style={{ position: "sticky", top: "80px", height: "fit-content" }}>
                        <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "24px" }}>
                            <span style={{ fontSize: "10px", fontWeight: "700", textTransform: "uppercase", letterSpacing: "4px", color: "#c488f0" }}>Enterprise Sync</span>
                            <div style={{ width: "12px", height: "1px", backgroundColor: "#e0b0ff" }}></div>
                            <span style={{ fontSize: "11px", color: "#aba4b3" }}>Node // 02</span>
                        </div>

                        <h1 style={{ fontSize: "38px", fontWeight: "300", letterSpacing: "-1.5px", margin: "0 0 16px 0", lineHeight: "1.1" }}>
                            Corporate <span style={{ fontWeight: "500" }}>Deployment</span> Form
                        </h1>
                        <p style={{ fontSize: "14px", color: "#6d6475", lineHeight: "1.6", margin: 0 }}>
                            Initialize your executive profile structure. Map operational experience indicators and HR authentication contexts into the secure verified cluster.
                        </p>

                        <div style={{ marginTop: "80px", borderTop: "1px dashed #e5e0eb", paddingTop: "32px" }}>
                            <div style={{ fontSize: "11px", fontWeight: "700", textTransform: "uppercase", letterSpacing: "1px", color: "#aba4b3", marginBottom: "4px" }}>Verification Mode</div>
                            <div style={{ fontSize: "13px", fontWeight: "600", color: "#0c090e" }}>Class-Beta Security Layer</div>
                        </div>
                    </aside>

                    <section>
                        <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "48px" }}>

                            <div>
                                <h3 style={{ fontSize: "16px", fontWeight: "600", margin: "0 0 24px 0", letterSpacing: "-0.2px" }}>Visual Identity Vectors</h3>

                                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "32px" }}>

                                    {/* Profile Photo Custom Input Trigger */}
                                    <div>
                                        <span style={{ fontSize: "12px", fontWeight: "700", textTransform: "uppercase", letterSpacing: "1px", color: "#9c94a6", display: "block", marginBottom: "12px" }}>Profile Photo</span>
                                        <label style={{
                                            display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
                                            height: "160px", backgroundColor: "#ffffff", borderRadius: "20px",
                                            border: "1px dashed rgba(196, 136, 240, 0.4)", cursor: "pointer", position: "relative", overflow: "hidden",
                                            transition: "all 0.3s ease"
                                        }}>
                                            <input type="file" accept="image/*" onChange={(e) => handleFileChange(e, "profile")} style={{ display: "none" }} />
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

                                    {/* Organization Photo Custom Input Trigger */}
                                    <div>
                                        <span style={{ fontSize: "12px", fontWeight: "700", textTransform: "uppercase", letterSpacing: "1px", color: "#9c94a6", display: "block", marginBottom: "12px" }}>Organization Asset</span>
                                        <label style={{
                                            display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
                                            height: "160px", backgroundColor: "#ffffff", borderRadius: "20px",
                                            border: "1px dashed rgba(196, 136, 240, 0.4)", cursor: "pointer", position: "relative", overflow: "hidden",
                                            transition: "all 0.3s ease"
                                        }}>
                                            <input type="file" accept="image/*" onChange={(e) => handleFileChange(e, "organization")} style={{ display: "none" }} required/>
                                            {orgPhoto ? (
                                                <img src={URL.createObjectURL(orgPhoto)} alt="Org Preview" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                                            ) : (
                                                <div style={{ textAlign: "center", padding: "20px" }}>
                                                    <span style={{ color: "#c488f0", fontSize: "13px", fontWeight: "600" }}>Upload Brand Mark</span>
                                                    <span style={{ display: "block", fontSize: "11px", color: "#aba4b3", marginTop: "4px" }}>HQ Workspace or Corporate Logo</span>
                                                </div>
                                            )}
                                        </label>
                                    </div>

                                </div>
                            </div>

                            <div>
                                <h3 style={{ fontSize: "16px", fontWeight: "600", margin: "0 0 24px 0", letterSpacing: "-0.2px", borderBottom: "1px solid #f8f6fa", paddingBottom: "12px" }}>Operational Framework</h3>

                                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "24px" }}>
                                    <div>
                                        <label style={{ fontSize: "12px", fontWeight: "700", textTransform: "uppercase", letterSpacing: "0.5px", color: "#6d6475", display: "block", marginBottom: "8px" }}>Organization Name</label>
                                        <input
                                            type="text" name="organizationName" placeholder="e.g. Acme Tech Solutions"
                                            value={formData.organizationName} onChange={handleInputChange}
                                            onFocus={() => setFocusedField("organizationName")} onBlur={() => setFocusedField(null)}
                                            style={getInputStyle("organizationName")} required
                                        />
                                    </div>

                                    <div>
                                        <label style={{ fontSize: "12px", fontWeight: "700", textTransform: "uppercase", letterSpacing: "0.5px", color: "#6d6475", display: "block", marginBottom: "8px" }}>Work Tenure / Experience</label>
                                        <input
                                            type="text" name="workExperience" placeholder="e.g. 4.5 Years"
                                            value={formData.workExperience} onChange={handleInputChange}
                                            onFocus={() => setFocusedField("workExperience")} onBlur={() => setFocusedField(null)}
                                            style={getInputStyle("workExperience")} required
                                        />
                                    </div>

                                    <div>
                                        <label style={{ fontSize: "12px", fontWeight: "700", textTransform: "uppercase", letterSpacing: "0.5px", color: "#6d6475", display: "block", marginBottom: "8px" }}>Department Division</label>
                                        <input
                                            type="text" name="departmentScope" placeholder="e.g. Deep Engineering Frameworks"
                                            value={formData.departmentScope} onChange={handleInputChange}
                                            onFocus={() => setFocusedField("departmentScope")} onBlur={() => setFocusedField(null)}
                                            style={getInputStyle("departmentScope")} required
                                        />
                                    </div>

                                    <div>
                                        <label style={{ fontSize: "12px", fontWeight: "700", textTransform: "uppercase", letterSpacing: "0.5px", color: "#6d6475", display: "block", marginBottom: "8px" }}>Corporate Headquarters</label>
                                        <input
                                            type="text" name="corporateLocation" placeholder="e.g. Noida, India Cluster"
                                            value={formData.corporateLocation} onChange={handleInputChange}
                                            onFocus={() => setFocusedField("corporateLocation")} onBlur={() => setFocusedField(null)}
                                            style={getInputStyle("corporateLocation")} required
                                        />
                                    </div>
                                </div>
                            </div>

                            <div>
                                <h3 style={{ fontSize: "16px", fontWeight: "600", margin: "0 0 24px 0", letterSpacing: "-0.2px", borderBottom: "1px solid #f8f6fa", paddingBottom: "12px" }}>Human Resource Core Anchors</h3>

                                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "24px" }}>
                                    <div>
                                        <label style={{ fontSize: "12px", fontWeight: "700", textTransform: "uppercase", letterSpacing: "0.5px", color: "#6d6475", display: "block", marginBottom: "8px" }}>HR Verification Email</label>
                                        <input
                                            type="email" name="hrContactEmail" placeholder="hr@domain.com"
                                            value={formData.hrContactEmail} onChange={handleInputChange}
                                            onFocus={() => setFocusedField("hrContactEmail")} onBlur={() => setFocusedField(null)}
                                            style={getInputStyle("hrContactEmail")} required
                                        />
                                    </div>

                                    <div>
                                        <label style={{ fontSize: "12px", fontWeight: "700", textTransform: "uppercase", letterSpacing: "0.5px", color: "#6d6475", display: "block", marginBottom: "8px" }}>HR Secure Extension Phone ( Optional )</label>
                                        <input
                                            type="tel" name="hrContactPhone" placeholder="+91 XXXXX XXXXX"
                                            value={formData.hrContactPhone} onChange={handleInputChange}
                                            onFocus={() => setFocusedField("hrContactPhone")} onBlur={() => setFocusedField(null)}
                                            style={getInputStyle("hrContactPhone")} required
                                        />
                                    </div>
                                </div>
                            </div>

                            <div style={{ borderTop: "1px solid #f5f2f8", paddingTop: "32px", display: "flex", justifyContent: "flex-end" }}>
                                {!wait ? <button type="submit" style={{
                                    backgroundColor: "#bc87df",
                                    color: "#ffffff",
                                    border: "none",
                                    borderRadius: "100px",
                                    padding: "18px 40px",
                                    fontSize: "14px",
                                    fontWeight: "600",
                                    cursor: "pointer",
                                    letterSpacing: "0.2px",
                                    boxShadow: "0 16px 32px rgba(12, 9, 14, 0.12)",
                                    display: "flex",
                                    alignItems: "center",
                                    gap: "12px",
                                    transition: "all 0.3s ease"
                                }}>
                                    Deploy Master Registry Set
                                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                                    </svg>
                                </button> : 

                                 <button style={{
                                    backgroundColor: "#c8adda",
                                    color: "#ffffff",
                                    border: "none",
                                    borderRadius: "100px",
                                    coursor: "none",
                                    padding: "18px 40px",
                                    fontSize: "14px",
                                    fontWeight: "600",
                                    cursor: "pointer",
                                    letterSpacing: "0.2px",
                                    boxShadow: "0 16px 32px rgba(12, 9, 14, 0.12)",
                                    display: "flex",
                                    alignItems: "center",
                                    gap: "12px",
                                    transition: "all 0.3s ease"
                                }}>
                                    Wait for seconds..
                                </button>
                                }
                            </div>

                        </form>
                    </section>

                </div>
            </main>
        </>
    );
}

export default Hero;