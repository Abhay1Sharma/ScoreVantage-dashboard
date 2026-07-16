// import axios from "axios";
// import { jwtDecode } from "jwt-decode";
// import React, { useEffect, useState } from "react";
// import { Link } from "react-router-dom";

// const backendUrl = process.env.REACT_APP_BACKEND_URL;

// function Hero() {
//   const [user, setUser] = useState(null);
//   const [allJobs, setAllJobs] = useState([]);
//   const [hoveredRow, setHoveredRow] = useState(null);

//   useEffect(() => {
//     const userData = async () => {
//       try {
//         const token = localStorage.getItem("token");
//         if (!token) return;

//         const decoded = jwtDecode(token);
//         const userId = decoded ? decoded.id : null;

//         if (userId) {
//           const userInfo = await axios.post(`${backendUrl}/loggedUser`, { Id: userId });
//           console.log(userInfo);
//           setUser(userInfo.data.user);
//           setAllJobs(userInfo.data.user.jobsCreated || []);
//         }
//       } catch (error) {
//         console.error("Error fetching dashboard data:", error);
//       }
//     };

//     userData();
//   }, []);

//   return (
//     <>
//       {/* Main Canvas Container using white, soft mauve light washes, and system typography */}
//       <main className="lyt-main-stage" style={{ backgroundColor: "#faf8fd", minHeight: "100vh", padding: "40px 48px", fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" }}>

//         {/* Top Sticky Navigation Style Header */}
//         <header style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "36px" }}>
//           <div>
//             <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "4px" }}>
//               <span style={{ width: "6px", height: "6px", borderRadius: "50%", backgroundColor: "#c488f0" }}></span>
//               <span style={{ fontSize: "11px", fontWeight: "700", textTransform: "uppercase", letterSpacing: "1.5px", color: "#c488f0" }}>Talent Operational Hub</span>
//             </div>
//             <h1 style={{ fontSize: "30px", fontWeight: "800", color: "#120e16", margin: 0, letterSpacing: "-0.8px" }}>
//               Welcome back, <span style={{ color: "#c488f0" }}>{user?.username || "Recruiter"}</span>
//             </h1>
//           </div>

//           {/* Real-time Status Badge Component */}
//           <div style={{ display: "flex", gap: "12px", alignItems: "center" }}>
//             <div style={{ padding: "8px 16px", backgroundColor: "#ffffff", border: "1px solid #e0b0ff", borderRadius: "12px", fontSize: "13px", fontWeight: "600", color: "#4c3d59", display: "flex", alignItems: "center", gap: "8px", boxShadow: "0 2px 8px rgba(196,136,240,0.04)" }}>
//               <span style={{ color: "#c488f0", animation: "pulse 2s infinite" }}>●</span> System Sync Active
//             </div>
//           </div>
//         </header>

//         {/* Asymmetric Bento Analytics Grid Matrix */}
//         <section style={{ display: "grid", gridTemplateColumns: "1.7fr 1fr 1fr", gap: "28px", marginBottom: "36px" }}>

//           {/* Card Module 1: Profile & Workspace Anchor Panel */}
//           <div style={{ backgroundColor: "#ffffff", borderRadius: "24px", padding: "32px", border: "1px solid #e0b0ff", position: "relative", overflow: "hidden", display: "flex", flexDirection: "column", justifyContent: "space-between", boxShadow: "0 12px 36px rgba(196, 136, 240, 0.04)" }}>
//             <div style={{ position: "absolute", top: "-40px", right: "-40px", width: "180px", height: "180px", borderRadius: "50%", background: "radial-gradient(circle, rgba(224, 176, 255, 0.25) 0%, rgba(255,255,255,0) 70%)", pointerEvents: "none" }}></div>

//             <div>
//               <div style={{ display: "inline-flex", padding: "6px 12px", backgroundColor: "rgba(224, 176, 255, 0.18)", borderRadius: "8px", fontSize: "11px", fontWeight: "800", color: "#9a52cc", letterSpacing: "0.5px", marginBottom: "18px" }}>
//                 ORGANIZATION IDENTIFIER
//               </div>
//               <h2 style={{ fontSize: "24px", fontWeight: "800", color: "#1a161f", margin: "0 0 6px 0", letterSpacing: "-0.3px" }}>{ user?.organizationName }</h2>
//               <p style={{ color: "#625969", fontSize: "14px", margin: 0, maxWidth: "440px", lineHeight: "1.5" }}>
//                 Deploy system metrics, examine custom global structural algorithms, and monitor multi-channel recruitment funnels cleanly.
//               </p>
//             </div>

//             <div style={{ display: "flex", gap: "40px", marginTop: "32px", borderTop: "1px dotted #e0b0ff", paddingTop: "24px" }}>
//               <div>
//                 <div style={{ fontSize: "11px", color: "#9589a0", fontWeight: "700", letterSpacing: "0.5px" }}>LOCATION BASE</div>
//                 <div style={{ fontSize: "14px", fontWeight: "700", color: "#1a161f", marginTop: "4px" }}>{user?.corporateLocation}</div>
//               </div>
//               <div>
//                 <div style={{ fontSize: "11px", color: "#9589a0", fontWeight: "700", letterSpacing: "0.5px" }}>CONTACT EMAIL</div>
//                 <a type="btn" href={`mailto:${user?.hrContactEmail}`} style={{ fontSize: "14px", fontWeight: "700", color: "#c488f0", marginTop: "4px", textDecoration: "none" }}>{ user?.hrContactEmail }</a>
//               </div>
//             </div>
//           </div>

//           {/* Card Module 2: Active Pipeline Counters */}
//           <div style={{ backgroundColor: "#ffffff", borderRadius: "24px", padding: "32px", border: "1px solid #e0b0ff", display: "flex", flexDirection: "column", justifyContent: "space-between", boxShadow: "0 12px 36px rgba(196, 136, 240, 0.04)" }}>
//             <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
//               <span style={{ fontSize: "13px", fontWeight: "700", color: "#504658", textTransform: "uppercase", letterSpacing: "0.5px" }}>Live Openings</span>
//               <div style={{ width: "40px", height: "40px", borderRadius: "12px", backgroundColor: "rgba(196, 136, 240, 0.12)", color: "#c488f0", display: "flex", alignItems: "center", justifyContent: "center" }}>
//                 <i className="fa-solid fa-briefcase" style={{ color: "rgb(184, 96, 221)" }}></i>
//               </div>
//             </div>
//             <div>
//               <div style={{ fontSize: "52px", fontWeight: "800", color: "#1a161f", lineHeight: "1", letterSpacing: "-1px" }}>{allJobs?.length || 0}</div>
//               <div style={{ fontSize: "12px", color: "#625969", fontWeight: "600", marginTop: "16px", display: "flex", alignItems: "center", gap: "6px" }}>
//                 <span style={{ color: "#ffffff", backgroundColor: "#c488f0", padding: "2px 8px", borderRadius: "6px", fontSize: "11px", fontWeight: "700" }}>+2 New</span> vs trailing month
//               </div>
//             </div>
//           </div>

//           {/* Card Module 3: Control Launchpad Panel */}
//           <div style={{ backgroundColor: "#ffffff", borderRadius: "24px", padding: "32px", border: "2px solid #c488f0", display: "flex", flexDirection: "column", justifyContent: "space-between", boxShadow: "0 12px 36px rgba(196, 136, 240, 0.06)" }}>
//             <div>
//               <div style={{ fontSize: "13px", fontWeight: "700", color: "#1a161f", textTransform: "uppercase", letterSpacing: "0.5px", marginBottom: "6px" }}>Global Control</div>
//               <p style={{ color: "#625969", fontSize: "13px", margin: 0, lineHeight: "1.4" }}>
//                 Initialize high-accuracy profile matching vectors across existing directories instantly.
//               </p>
//             </div>

//             <Link to="/addjobs" style={{ width: "100%", textDecoration: "none", display: "flex", alignItems: "center", justifyContent: "center", gap: "10px", backgroundColor: "#c488f0", color: "#ffffff", border: "none", padding: "14px 16px", borderRadius: "14px", fontWeight: "700", fontSize: "14px", cursor: "pointer", boxShadow: "0 6px 16px rgba(196, 136, 240, 0.3)", transition: "all 0.2s" }}>
//               <svg fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24" style={{ width: "16px", height: "16px" }}>
//                 <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4"></path>
//               </svg>
//               Create New Job
//             </Link>
//           </div>
//         </section>

//         {/* Evaluation Progress Inline Track Banner */}
//         <section style={{ backgroundColor: "#ffffff", borderRadius: "18px", padding: "20px 32px", marginBottom: "36px", border: "1px solid #e0b0ff", display: "flex", alignItems: "center", justifyContent: "space-between", boxShadow: "0 4px 16px rgba(196, 136, 240, 0.02)" }}>
//           <div style={{ display: "flex", alignItems: "center", gap: "24px" }}>
//             <div style={{ fontSize: "13px", fontWeight: "700", color: "#504658", textTransform: "uppercase", letterSpacing: "0.5px" }}>Traffic Engagement Index</div>
//             <div style={{ display: "flex", gap: "4px", alignItems: "center" }}>
//               {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((i) => (
//                 <div key={i} style={{ width: "5px", height: "18px", backgroundColor: i <= 7 ? "#c488f0" : "#e0b0ff", borderRadius: "2px" }}></div>
//               ))}
//             </div>
//           </div>
//           <div style={{ fontSize: "13px", fontWeight: "600", color: "#625969" }}>
//             Aggregate Operations Checked: <span style={{ color: "#1a161f", fontWeight: "700" }}>{user?.totalView || 0} Portals</span>
//           </div>
//         </section>

//         {/* Pipelines Clean Data Table Block */}
//         <section style={{ backgroundColor: "#ffffff", borderRadius: "24px", border: "1px solid #e0b0ff", boxShadow: "0 16px 48px rgba(196, 136, 240, 0.02)", overflow: "hidden" }}>

//           <div style={{ padding: "28px 36px", borderBottom: "1px solid #faf8ff", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
//             <div>
//               <h2 style={{ color: "#1a161f", fontSize: "18px", fontWeight: "800", margin: 0, letterSpacing: "-0.3px" }}>Active Job Pipelines</h2>
//               <p style={{ color: "#9589a0", fontSize: "13px", margin: "4px 0 0 0", fontWeight: "500" }}>Comprehensive candidate matrix mapped to structural components.</p>
//             </div>
//             <div style={{ padding: "6px 14px", backgroundColor: "#faf8fd", border: "1px solid #e0b0ff", borderRadius: "10px", fontSize: "12px", fontWeight: "700", color: "#625969" }}>
//               Active Sets: {allJobs?.length || 0}
//             </div>
//           </div>

//           <div style={{ padding: "0 24px 24px 24px", overflowX: "auto" }}>
//             <table style={{ width: "100%", borderCollapse: "collapse", textAlign: "left" }}>
//               <thead>
//                 <tr style={{ borderBottom: "2px solid #faf8fd", color: "#9589a0", fontSize: "11px", textTransform: "uppercase", letterSpacing: "0.8px" }}>
//                   <th style={{ padding: "20px 16px", fontWeight: "700" }}>Job Title Specification</th>
//                   <th style={{ padding: "20px 16px", fontWeight: "700" }}>Department</th>
//                   <th style={{ padding: "20px 16px", fontWeight: "700" }}>Classification</th>
//                   <th style={{ padding: "20px 16px", fontWeight: "700" }}>Total Traffic</th>
//                   <th style={{ padding: "20px 16px", fontWeight: "700" }}>Pipeline Status</th>
//                   <th style={{ padding: "20px 16px", fontWeight: "700", textAlign: "right" }}>Action Portal</th>
//                 </tr>
//               </thead>
//               <tbody style={{ fontSize: "14px" }}>
//                 {allJobs && allJobs.map((job, index) => (
//                   <tr 
//                     key={job._id} 
//                     onMouseEnter={() => setHoveredRow(index)}
//                     onMouseLeave={() => setHoveredRow(null)}
//                     style={{ 
//                       borderBottom: "1px solid #faf8fd", 
//                       backgroundColor: hoveredRow === index ? "#faf9fe" : "transparent",
//                       transition: "background-color 0.15s ease" 
//                     }}
//                   >
//                     <td style={{ padding: "20px 16px" }}>
//                       <div style={{ fontWeight: "700", color: "#1a161f", fontSize: "15px" }}>{job?.job_title}</div>
//                       <div style={{ fontSize: "11px", color: "#9589a0", marginTop: "4px", fontWeight: "500" }}>
//                         Deployed {job.createdAt ? new Date(job.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) : 'Recent'}
//                       </div>
//                     </td>
//                     <td style={{ padding: "20px 16px", color: "#504658", fontWeight: "600" }}>{job?.department}</td>
//                     <td style={{ padding: "20px 16px" }}>
//                       <span style={{ backgroundColor: "#ffffff", color: "#1a161f", border: "1px solid #c488f0", padding: "4px 12px", borderRadius: "8px", fontSize: "12px", fontWeight: "700" }}>
//                         {job?.employeeType}
//                       </span>
//                     </td>
//                     <td style={{ padding: "20px 16px" }}>
//                       <div style={{ display: "flex", alignItems: "center", gap: "8px", color: "#1a161f", fontWeight: "700" }}>
//                         <div style={{ width: "6px", height: "6px", borderRadius: "50%", backgroundColor: "#e0b0ff" }}></div>
//                         {job?.viewCount?.length || 0} views hits
//                       </div>
//                     </td>
//                     <td style={{ padding: "20px 16px" }}>
//                       <span style={{ display: "inline-flex", alignItems: "center", gap: "6px", fontSize: "12px", fontWeight: "700", textTransform: "uppercase", letterSpacing: "0.5px", color: job?.isExpired ? "#a399a9" : "#c488f0" }}>
//                         {!job?.isExpired ? "● Synchronized" : "○ Terminated"}
//                       </span>
//                     </td>
//                     <td style={{ padding: "20px 16px", textAlign: "right" }}>
//                       <button style={{ backgroundColor: "#ffffff", border: "1px solid #e0b0ff", color: "#1a161f", padding: "8px 16px", borderRadius: "10px", fontWeight: "700", cursor: "pointer", fontSize: "13px", boxShadow: "0 2px 6px rgba(196,136,240,0.02)" }}>
//                         View
//                       </button>
//                     </td>
//                   </tr>
//                 ))}
//               </tbody>
//             </table>
//           </div>
//         </section>
//       </main>
//     </>
//   );
// }

// export default Hero;

import axios from "axios";
import { jwtDecode } from "jwt-decode";
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const backendUrl = process.env.REACT_APP_BACKEND_URL;

function Hero() {
  const [user, setUser] = useState(null);
  const [allJobs, setAllJobs] = useState([]);
  const [hoveredRow, setHoveredRow] = useState(null);

  useEffect(() => {
    const userData = async () => {
      try {
        const token = localStorage.getItem("token");
        if (!token) return;

        const decoded = jwtDecode(token);
        const userId = decoded ? decoded.id : null;

        if (userId) {
          const userInfo = await axios.post(`${backendUrl}/loggedUser`, { Id: userId });
          setUser(userInfo.data.user);
          setAllJobs(userInfo.data.user.jobsCreated || []);
        }
      } catch (error) {
        console.error("Error fetching dashboard data:", error);
        toast.error("Sorry, Try again or reload it.");
      }
    };

    userData();
  }, []);

  return (
    <>
      {/* Main Canvas Container using system typography */}
      <main className="lyt-main-stage" style={{ backgroundColor: "#faf8fd", minHeight: "100vh", padding: "40px 48px", fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" }}>

        {/* Top Sticky Navigation Style Header */}
        <header style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "36px" }}>
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "4px" }}>
              <span style={{ width: "6px", height: "6px", borderRadius: "50%", backgroundColor: "#c488f0" }}></span>
              <span style={{ fontSize: "11px", fontWeight: "700", textTransform: "uppercase", letterSpacing: "1.5px", color: "#c488f0" }}>Talent Operational Hub</span>
            </div>
            <h1 style={{ fontSize: "30px", fontWeight: "800", color: "#120e16", margin: 0, letterSpacing: "-0.8px" }}>
              Welcome back, <span style={{ color: "#c488f0" }}>{user?.username || "Recruiter"}</span>
            </h1>
          </div>

          {/* Real-time Status Badge Component */}
          <div style={{ display: "flex", gap: "12px", alignItems: "center" }}>
            <div style={{ padding: "8px 16px", backgroundColor: "#ffffff", border: "1px solid #e0b0ff", borderRadius: "12px", fontSize: "13px", fontWeight: "600", color: "#4c3d59", display: "flex", alignItems: "center", gap: "8px", boxShadow: "0 2px 8px rgba(196,136,240,0.04)" }}>
              <span style={{ color: "#c488f0" }}>●</span> System Sync Active
            </div>
          </div>
        </header>

        {/* Asymmetric Bento Analytics Grid Matrix */}
        <section style={{ display: "grid", gridTemplateColumns: "1.7fr 1fr 1fr", gap: "28px", marginBottom: "36px" }}>

          {/* Card Module 1: Premium Developer-Aesthetic Identity Panel */}
          <div style={{ backgroundColor: "#ffffff", borderRadius: "24px", padding: "28px", border: "1px solid #e0b0ff", position: "relative", display: "flex", flexDirection: "column", justifyContent: "space-between", boxShadow: "0 12px 36px rgba(196, 136, 240, 0.04)" }}>

            {/* Top Identity Block: Brand Images & Core Names */}
            <div>
              <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: "20px" }}>
                <div style={{ display: "flex", gap: "20px", alignItems: "center" }}> {/* Increased gap slightly for larger images */}
                  {/* Cohesive Double-Avatar Construct */}
                  <div style={{ position: "relative", display: "flex", alignItems: "center" }}>
                    {/* Company Brand Logo Image - Upgraded from 48px to 72px */}
                    <img
                      src={user?.orgPhoto || "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=100&q=80"}
                      alt="Company Logo"
                      style={{ width: "75px", height: "75px", borderRadius: "16px", objectFit: "contain", border: "1px solid #e0b0ff", backgroundColor: "#ffffff" }}
                    />
                    {/* Overlapping User/Recruiter Profile Photo - Upgraded from 32px to 44px */}
                    <img
                      src={user?.profilePhoto || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80"}
                      alt="User Profile"
                      style={{ width: "44px", height: "44px", borderRadius: "50%", objectFit: "cover", border: "2px solid #ffffff", position: "absolute", bottom: "-8px", right: "-12px", boxShadow: "0 4px 12px rgba(0,0,0,0.18)" }}
                    />
                  </div>

                  {/* Core Workspace Identifiers */}
                  <div>
                    <h2 style={{ fontSize: "20px", fontWeight: "800", color: "#1a161f", margin: 0, letterSpacing: "-0.3px", lineHeight: "1.2" }}>
                      {user?.organizationName || "Global Tech Infrastructure"}
                    </h2>
                    <span style={{ fontSize: "14px", color: "#625969", fontWeight: "600", marginTop: "4px", display: "block" }}>
                      Admin: <span style={{ color: "#9a52cc" }}>{user?.name || user?.username || "Lead Partner"}</span>
                    </span>
                  </div>
                </div>

                {/* Developer Tool Structured Badge */}
                <div style={{ padding: "4px 10px", backgroundColor: "rgba(224, 176, 255, 0.15)", border: "1px solid rgba(196,136,240,0.3)", borderRadius: "8px", fontSize: "10px", fontWeight: "800", color: "#9a52cc", letterSpacing: "0.5px" }}>
                  ACTIVE ORG
                </div>
              </div>

              {/* Verified Personal Biography Layer */}
              <div style={{ backgroundColor: "#faf8fd", padding: "14px 16px", borderRadius: "14px", border: "1px dashed rgba(196, 136, 240, 0.35)", marginBottom: "18px" }}>
                <span style={{ display: "block", fontSize: "10px", fontWeight: "700", color: "#9589a0", letterSpacing: "0.5px", textTransform: "uppercase", marginBottom: "4px" }}>System Biography</span>
                <p style={{ color: "#504658", fontSize: "12.5px", margin: 0, lineHeight: "1.5", fontWeight: "500" }}>
                  {user?.bio || "Managing end-to-end engineering pipelines, evaluating structural frameworks, and supervising cross-platform deployment matrices cleanly."}
                </p>
              </div>

              {/* Department Scope Sub-Panel */}
              <div style={{ padding: "0 4px", marginBottom: "4px" }}>
                <div style={{ fontSize: "10px", color: "#9589a0", fontWeight: "700", letterSpacing: "0.5px", textTransform: "uppercase", marginBottom: "4px" }}>Department Scope</div>
                <div style={{ fontSize: "13px", fontWeight: "700", color: "#1a161f", lineHeight: "1.4" }}>
                  {user?.departmentScope || "Full-Stack Developer Tracks & Modern System Framework Architecture"}
                </div>
              </div>
            </div>

            {/* Bottom Meta Bar: Location & Rich Interactive Social Media Icons */}
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: "20px", borderTop: "1px dotted #e0b0ff", paddingTop: "18px" }}>
              <div>
                <div style={{ fontSize: "10px", color: "#9589a0", fontWeight: "700", letterSpacing: "0.5px" }}>LOCATION BASE</div>
                <div style={{ fontSize: "13px", fontWeight: "700", color: "#1a161f", marginTop: "2px" }}>{user?.corporateLocation || "Noida, India"}</div>
              </div>

              {/* Interactive Crisp Icon Hub */}
              <div style={{ display: "flex", gap: "8px" }}>
                {user?.linkedin && (
                  <a href={user.linkedin} target="_blank" rel="noreferrer" title="LinkedIn Profile" style={{ width: "32px", height: "32px", borderRadius: "10px", backgroundColor: "#faf8fd", border: "1px solid #e0b0ff", display: "flex", alignItems: "center", justifyindex: "center", justifyContent: "center", color: "#0a66c2", textDecoration: "none", fontSize: "13px", transition: "all 0.2s" }}>
                    <i className="fa-brands fa-linkedin-in"></i>
                  </a>
                )}
                {user?.github && (
                  <a href={user.github} target="_blank" rel="noreferrer" title="GitHub Infrastructure" style={{ width: "32px", height: "32px", borderRadius: "10px", backgroundColor: "#faf8fd", border: "1px solid #e0b0ff", display: "flex", alignItems: "center", justifyContent: "center", color: "#181717", textDecoration: "none", fontSize: "13px", transition: "all 0.2s" }}>
                    <i className="fa-brands fa-github"></i>
                  </a>
                )}
                <a href={`mailto:${user?.hrContactEmail || "talent@org.com"}`} title="Contact Gateway" style={{ width: "32px", height: "32px", borderRadius: "10px", backgroundColor: "#faf8fd", border: "1px solid #e0b0ff", display: "flex", alignItems: "center", justifyContent: "center", color: "#c488f0", textDecoration: "none", fontSize: "13px", transition: "all 0.2s" }}>
                  <i className="fa-solid fa-envelope"></i>
                </a>
              </div>
            </div>
          </div>

          {/* Card Module 2: Active Pipeline Counters */}
          <div style={{ backgroundColor: "#ffffff", borderRadius: "24px", padding: "32px", border: "1px solid #e0b0ff", display: "flex", flexDirection: "column", justifyContent: "space-between", boxShadow: "0 12px 36px rgba(196, 136, 240, 0.04)" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span style={{ fontSize: "13px", fontWeight: "700", color: "#504658", textTransform: "uppercase", letterSpacing: "0.5px" }}>Live Openings</span>
              <div style={{ width: "40px", height: "40px", borderRadius: "12px", backgroundColor: "rgba(196, 136, 240, 0.12)", color: "#c488f0", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <i className="fa-solid fa-briefcase" style={{ color: "rgb(184, 96, 221)" }}></i>
              </div>
            </div>
            <div>
              <div style={{ fontSize: "52px", fontWeight: "800", color: "#1a161f", lineHeight: "1", letterSpacing: "-1px" }}>{allJobs?.length || 0}</div>
              <div style={{ fontSize: "12px", color: "#625969", fontWeight: "600", marginTop: "16px", display: "flex", alignItems: "center", gap: "6px" }}>
                <span style={{ color: "#ffffff", backgroundColor: "#c488f0", padding: "2px 8px", borderRadius: "6px", fontSize: "11px", fontWeight: "700" }}>+2 New</span> vs trailing month
              </div>
            </div>
          </div>

          {/* Card Module 3: Control Launchpad Panel */}
          <div style={{ backgroundColor: "#ffffff", borderRadius: "24px", padding: "32px", border: "2px solid #c488f0", display: "flex", flexDirection: "column", justifyContent: "space-between", boxShadow: "0 12px 36px rgba(196, 136, 240, 0.06)" }}>
            <div>
              <div style={{ fontSize: "13px", fontWeight: "700", color: "#1a161f", textTransform: "uppercase", letterSpacing: "0.5px", marginBottom: "6px" }}>Global Control</div>
              <p style={{ color: "#625969", fontSize: "13px", margin: 0, lineHeight: "1.4" }}>
                Initialize high-accuracy profile matching vectors across existing directories instantly.
              </p>
            </div>

            <Link to="/addjobs" style={{ width: "100%", textDecoration: "none", display: "flex", alignItems: "center", justifyContent: "center", gap: "10px", backgroundColor: "#c488f0", color: "#ffffff", border: "none", padding: "14px 16px", borderRadius: "14px", fontWeight: "700", fontSize: "14px", cursor: "pointer", boxShadow: "0 6px 16px rgba(196, 136, 240, 0.3)", transition: "all 0.2s" }}>
              <svg fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24" style={{ width: "16px", height: "16px" }}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4"></path>
              </svg>
              Create New Job
            </Link>
          </div>

          <div style={{ backgroundColor: "#ffffff", borderRadius: "24px", padding: "32px", border: "1px solid #e0b0ff", display: "flex", flexDirection: "column", justifyContent: "space-between", boxShadow: "0 12px 36px rgba(196, 136, 240, 0.04)" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span style={{ fontSize: "13px", fontWeight: "700", color: "#504658", textTransform: "uppercase", letterSpacing: "0.5px" }}>Total Views</span>
              <div style={{ width: "40px", height: "40px", borderRadius: "12px", backgroundColor: "rgba(196, 136, 240, 0.12)", color: "#c488f0", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <i className="fa-solid fa-eye" style={{ color: "rgb(184, 96, 221)" }}></i>
              </div>
            </div>
            <div>
              <div style={{ fontSize: "52px", fontWeight: "800", color: "#1a161f", lineHeight: "1", letterSpacing: "-1px" }}>{user?.totalView || 0}</div>
              <div style={{ fontSize: "12px", color: "#625969", fontWeight: "600", marginTop: "16px", display: "flex", alignItems: "center", gap: "6px" }}>
                <span style={{ color: "#ffffff", backgroundColor: "#c488f0", padding: "2px 8px", borderRadius: "6px", fontSize: "11px", fontWeight: "700" }}>+{user?.totalView} New</span> vs trailing month
              </div>
            </div>
          </div>
        </section>

        {/* Evaluation Progress Inline Track Banner */}
        <section style={{ backgroundColor: "#ffffff", borderRadius: "18px", padding: "20px 32px", marginBottom: "36px", border: "1px solid #e0b0ff", display: "flex", alignItems: "center", justifyContent: "space-between", boxShadow: "0 4px 16px rgba(196, 136, 240, 0.02)" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "24px" }}>
            <div style={{ fontSize: "13px", fontWeight: "700", color: "#504658", textTransform: "uppercase", letterSpacing: "0.5px" }}>Traffic Engagement Index</div>
            <div style={{ display: "flex", gap: "4px", alignItems: "center" }}>
              {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((i) => (
                <div key={i} style={{ width: "5px", height: "18px", backgroundColor: i <= 7 ? "#c488f0" : "#e0b0ff", borderRadius: "2px" }}></div>
              ))}
            </div>
          </div>
          <div style={{ fontSize: "13px", fontWeight: "600", color: "#625969" }}>
            Aggregate Operations Checked: <span style={{ color: "#1a161f", fontWeight: "700" }}>{user?.totalView || 0} Portals</span>
          </div>
        </section>

        {/* Pipelines Clean Data Table Block */}
        <section style={{ backgroundColor: "#ffffff", borderRadius: "24px", border: "1px solid #e0b0ff", boxShadow: "0 16px 48px rgba(196, 136, 240, 0.02)", overflow: "hidden" }}>

          <div style={{ padding: "28px 36px", borderBottom: "1px solid #faf8ff", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div>
              <h2 style={{ color: "#1a161f", fontSize: "18px", fontWeight: "800", margin: 0, letterSpacing: "-0.3px" }}>Active Job Pipelines</h2>
              <p style={{ color: "#9589a0", fontSize: "13px", margin: "4px 0 0 0", fontWeight: "500" }}>Comprehensive candidate matrix mapped to structural components.</p>
            </div>
            <div style={{ padding: "6px 14px", backgroundColor: "#faf8fd", border: "1px solid #e0b0ff", borderRadius: "10px", fontSize: "12px", fontWeight: "700", color: "#625969" }}>
              Active Sets: {allJobs?.length || 0}
            </div>
          </div>

          <div style={{ padding: "0 24px 24px 24px", overflowX: "auto" }}>
            <table style={{ width: "100%", borderCollapse: "collapse", textAlign: "left" }}>
              <thead>
                <tr style={{ borderBottom: "2px solid #faf8fd", color: "#9589a0", fontSize: "11px", textTransform: "uppercase", letterSpacing: "0.8px" }}>
                  <th style={{ padding: "20px 16px", fontWeight: "700" }}>Job Title Specification</th>
                  <th style={{ padding: "20px 16px", fontWeight: "700" }}>Department</th>
                  <th style={{ padding: "20px 16px", fontWeight: "700" }}>Classification</th>
                  <th style={{ padding: "20px 16px", fontWeight: "700" }}>Total Traffic</th>
                  <th style={{ padding: "20px 16px", fontWeight: "700" }}>Pipeline Status</th>
                  <th style={{ padding: "20px 16px", fontWeight: "700", textAlign: "right" }}>Action Portal</th>
                </tr>
              </thead>
              <tbody style={{ fontSize: "14px" }}>
                {allJobs && allJobs.map((job, index) => (
                  <tr
                    key={job._id}
                    onMouseEnter={() => setHoveredRow(index)}
                    onMouseLeave={() => setHoveredRow(null)}
                    style={{
                      borderBottom: "1px solid #faf8fd",
                      backgroundColor: hoveredRow === index ? "#faf9fe" : "transparent",
                      transition: "background-color 0.15s ease"
                    }}
                  >
                    <td style={{ padding: "20px 16px" }}>
                      <div style={{ fontWeight: "700", color: "#1a161f", fontSize: "15px" }}>{job?.job_title}</div>
                      <div style={{ fontSize: "11px", color: "#9589a0", marginTop: "4px", fontWeight: "500" }}>
                        Deployed {job.createdAt ? new Date(job.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) : 'Recent'}
                      </div>
                    </td>
                    <td style={{ padding: "20px 16px", color: "#504658", fontWeight: "600" }}>{job?.department}</td>
                    <td style={{ padding: "20px 16px" }}>
                      <span style={{ backgroundColor: "#ffffff", color: "#1a161f", border: "1px solid #c488f0", padding: "4px 12px", borderRadius: "8px", fontSize: "12px", fontWeight: "700" }}>
                        {job?.employeeType}
                      </span>
                    </td>
                    <td style={{ padding: "20px 16px" }}>
                      <div style={{ display: "flex", alignItems: "center", gap: "8px", color: "#1a161f", fontWeight: "700" }}>
                        <div style={{ width: "6px", height: "6px", borderRadius: "50%", backgroundColor: "#e0b0ff" }}></div>
                        {job?.viewCount?.length || 0} views hits
                      </div>
                    </td>
                    <td style={{ padding: "20px 16px" }}>
                      <span style={{ display: "inline-flex", alignItems: "center", gap: "6px", fontSize: "12px", fontWeight: "700", textTransform: "uppercase", letterSpacing: "0.5px", color: job?.isExpired ? "#a399a9" : "#c488f0" }}>
                        {!job?.isExpired ? "● Synchronized" : "○ Terminated"}
                      </span>
                    </td>
                    <td style={{ padding: "20px 16px", textAlign: "right" }}>
                      <button style={{ backgroundColor: "#ffffff", border: "1px solid #e0b0ff", color: "#1a161f", padding: "8px 16px", borderRadius: "10px", fontWeight: "700", cursor: "pointer", fontSize: "13px", boxShadow: "0 2px 6px rgba(196,136,240,0.02)" }}>
                        View
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </main>
    </>
  );
}

export default Hero;