// import React, { useState } from "react";
// import axios from "axios";

// const backendUrl = "http://localhost:3001";

// export default function Hero() {
//     const [loading, setLoading] = useState(false);
//     const [response, setResponse] = useState(null);
//     const [pdf, setPdf] = useState(false);
//     const [data, setData] = useState(null);
//     const [file, setFile] = useState(null);

//     const handleFileChange = async (e) => {
//         const file = e.target.files[0];
//         console.log(e.target, file);
//         if (!file) return;
//         if ((file.size % 1024) > 1024) return alert("File size to big. Max: 1Mb");

//         console.log("Uploading file:", file.name);
//         setFile(file);
//         setLoading(true);

//         const formData = new FormData();
//         formData.append("pdfFile", file);

//         try {
//             const res = await axios.post(`${backendUrl}/getText`, formData);
//             console.log("Synchronized Dashboard Data Loaded:", res.data);
//             setResponse(res.data);
//         } catch (error) {
//             console.error("Upload error:", error);
//             alert("Failed to parse resume structure.");
//         } finally {
//             setLoading(false);
//         }
//     };

//     if (file) {
//         return (
//             <>
//                 <div className="pdfAnalysis">
//                     <div className="video-container" style={{ display: "flex", justifyContent: "center", alignItems: "center" }}>
//                         <video
//                             autoPlay
//                             loop
//                             muted
//                             playsInline
//                             disablePictureInPicture
//                             className="empty-state-video"
//                             style={{
//                                 maxWidth: "65vh",
//                                 mixBlendMode: "multiply", // Blends video background if it's white
//                                 filter: "grayscale(20%)"   // Gives it a slightly more professional tone
//                             }}
//                             src={'https://res.cloudinary.com/duogcdkyj/video/upload/v1782280091/4VXXRvZfqN_huzlu3.mp4'}
//                         />
//                     </div>
//                     <div className="file">
//                         <div className="file-preview">
//                             <div className="file-icon">📄</div>
//                             <div className="file-info">
//                                 <div className="file-name">{file.name}</div>
//                                 <div className="file-size">3.2 MB</div>
//                             </div>
//                             <span className="status-dot"></span>
//                             {/* <button className="remove-btn" onClick={() => { setFile(null) }}>✕</button> */}
//                         </div>
//                     </div>

//                     <div className="mt-6 flex flex-col items-center gap-3 text-center animate-pulse">
//                         {/* Clean, modern spinner */}
//                         <div className="w-5 h-5 border-2 border-indigo-600 border-t-transparent rounded-full animate-spin" />

//                         <div className="space-y-1">
//                             <h3 className="text-lg font-semibold text-gray-800 tracking-tight">
//                                 Analyzing your resume...
//                             </h3>
//                             <p className="text-sm text-gray-500 max-w-xs">
//                                 Extracting skills, experience, and matching keywords. Please wait a moment.
//                             </p>
//                         </div>
//                     </div>
//                 </div>
//             </>
//         )
//     }

//     if (!data) {
//         return (
//             <>
//                 <div className="uploader">

//                     {/* <!-- Drop Zone --> */}
//                     <label htmlFor="file" style={{ width: "95vh", userSelect: "none" }}>
//                         <div className="drop-zone">
//                             <span className="drop-icon">📁</span>
//                             <h3><mark>Choose</mark> a PDF or drag it here</h3>
//                             <input type="file" id="file" accept="application/pdf" name="file" style={{ display: "none" }} onChange={(e) => { handleFileChange(e) }} />
//                             <div className="hint">Maximum file size: 20 MB</div>
//                             <div className="tags">
//                                 <span>.pdf</span>
//                                 <span>🔒 Encrypted</span>
//                                 <span>⚡ Instant</span>
//                             </div>
//                         </div>
//                     </label>

//                     {/* <!-- File Preview --> */}
//                     {file &&
//                         <div className="file-preview">
//                             <div className="file-icon">📄</div>
//                             <div className="file-info">
//                                 <div className="file-name">{file}</div>
//                                 <div className="file-size">3.2 MB</div>
//                             </div>
//                             <span className="status-dot"></span>
//                             <button className="remove-btn" onClick={() => { setFile(null) }}>✕</button>
//                         </div>}
//                 </div>
//             </>
//         )
//     }

//     return (
//         <>
//             {/* <!-- Dashboard Main Area --> */}
//             <div className="dashboard-container">
//                 {/* Page Header */}
//                 <div className="page-header">
//                     <div>
//                         <h2>{header.title}</h2>
//                         <p>{header.subtitle}</p>
//                     </div>
//                     <div className="btn-primary">
//                         <i className="ti ti-sparkles"></i> Analyze PDF
//                     </div>
//                 </div>

//                 {/* 4 Metric Cards */}
//                 <div className="stats-row">
//                     {statsRow.map((stat) => (
//                         <div className="stat-card" key={stat.id}>
//                             <div className="stat-header">
//                                 <span className="stat-label">{stat.label}</span>
//                                 <i className={`${stat.iconClass} stat-icon-bg`} style={{ color: stat.iconColor }}></i>
//                             </div>
//                             <div className="stat-number">
//                                 {stat.value.replace('%', '')}
//                                 {stat.value.includes('%') && <span style={{ fontSize: "22px" }}>%</span>}
//                             </div>
//                             <div className="stat-footer">
//                                 <i className={stat.footerIconClass}></i> {stat.footerText}
//                             </div>
//                         </div>
//                     ))}
//                 </div>

//                 {/* Two Column Layout Grid */}
//                 <div className="two-grid">

//                     {/* LEFT COLUMN */}
//                     <div>
//                         {layoutGrid.leftColumn.map((card, idx) => {
//                             if (card.cardType === "ats_breakdown") {
//                                 // Perfect SVG math translation based on your static 351.85 dasharray constant
//                                 const strokeDasharray = 351.85;
//                                 const strokeDashoffset = strokeDasharray - (strokeDasharray * card.ringPercent) / 100;

//                                 return (
//                                     <div className="card" key={idx}>
//                                         <div className="card-header">
//                                             <div className="card-title">
//                                                 <i className={card.iconClass}></i> {card.title}
//                                             </div>
//                                             <div className="link-action">{card.linkText}</div>
//                                         </div>
//                                         <div className="ring-section">
//                                             <div className="ring-chart">
//                                                 <svg width="130" height="130" viewBox="0 0 130 130">
//                                                     <circle cx="65" cy="65" r="56" fill="none" stroke="#e9ddf5" strokeWidth="8" />
//                                                     <circle cx="65" cy="65" r="56" fill="none" stroke="#6e4a99" strokeWidth="8"
//                                                         strokeDasharray={strokeDasharray}
//                                                         strokeDashoffset={strokeDashoffset}
//                                                         strokeLinecap="round"
//                                                         transform="rotate(-90 65 65)" />
//                                                 </svg>
//                                                 <div className="ring-center">
//                                                     <div className="ring-percent">{card.ringPercent}%</div>
//                                                     <div className="ring-label">{card.ringLabel}</div>
//                                                 </div>
//                                             </div>
//                                             <div>
//                                                 <div className="badge-score">
//                                                     <i className={card.badgeIconClass}></i> {card.badgeText}
//                                                 </div>
//                                                 <div className="summary-short">{card.summary}</div>
//                                             </div>
//                                         </div>

//                                         {card.progressItems.map((item, itemIdx) => (
//                                             <div className="progress-item" key={itemIdx}>
//                                                 <div className="progress-label">
//                                                     <span>{item.label}</span>
//                                                     <span>{item.percentage}</span>
//                                                 </div>
//                                                 <div className="progress-track">
//                                                     <div className="progress-fill" style={{ width: item.percentage }}></div>
//                                                 </div>
//                                             </div>
//                                         ))}
//                                     </div>
//                                 );
//                             }

//                             if (card.cardType === "keyword_matrix") {
//                                 return (
//                                     <div className="card" key={idx}>
//                                         <div className="card-header">
//                                             <div className="card-title"><i className={card.iconClass}></i> {card.title}</div>
//                                             <div className="link-action">{card.linkText}</div>
//                                         </div>
//                                         <div className="matrix-grid">
//                                             <div>
//                                                 <div className="skill-header matched"><i className="ti ti-checkbox"></i> Matched ({card.matched.count})</div>
//                                                 <div>
//                                                     {card.matched.keywords.map((kw, kwIdx) => (
//                                                         <span className="keyword-pill pill-matched" key={kwIdx}>{kw}</span>
//                                                     ))}
//                                                 </div>
//                                             </div>
//                                             <div>
//                                                 <div className="skill-header missing"><i className="ti ti-alert-circle"></i> Gaps ({card.missing.count})</div>
//                                                 <div>
//                                                     {card.missing.keywords.map((kw, kwIdx) => (
//                                                         <span className="keyword-pill pill-missing" key={kwIdx}>{kw}</span>
//                                                     ))}
//                                                 </div>
//                                             </div>
//                                         </div>
//                                     </div>
//                                 );
//                             }

//                             if (card.cardType === "structural_insights") {
//                                 return (
//                                     <div className="card" key={idx}>
//                                         <div className="card-header">
//                                             <div className="card-title"><i className={card.iconClass}></i> {card.title}</div>
//                                         </div>
//                                         <div className="feedback-list">
//                                             {card.insights.map((insight, insIdx) => (
//                                                 <div className="feedback-row" key={insIdx}>
//                                                     <div className="fb-icon"><i className={insight.iconClass}></i></div>
//                                                     <div className="fb-content">
//                                                         <h4>{insight.title}</h4>
//                                                         <p>{insight.description}</p>
//                                                     </div>
//                                                 </div>
//                                             ))}
//                                         </div>
//                                     </div>
//                                 );
//                             }
//                             return null;
//                         })}
//                     </div>

//                     {/* RIGHT COLUMN */}
//                     <div>
//                         {layoutGrid.rightColumn.map((card, idx) => {
//                             if (card.cardType === "candidate_profile") {
//                                 return (
//                                     <div className="card profile-card" key={idx}>
//                                         <div className="profile-avatar-lg">{card.avatarInitials}</div>
//                                         <div className="profile-name">{card.name}</div>
//                                         <div className="profile-role">{card.role} · {card.experience}</div>
//                                         {card.details.map((detail, detIdx) => (
//                                             <div className="info-row" key={detIdx}>
//                                                 <span className="info-label">{detail.label}</span>
//                                                 <span className={`info-value ${detail.className}`}>{detail.value}</span>
//                                             </div>
//                                         ))}
//                                     </div>
//                                 );
//                             }

//                             if (card.cardType === "quick_wins") {
//                                 return (
//                                     <div className="card" key={idx}>
//                                         <div className="card-header">
//                                             <div className="card-title"><i className={card.iconClass}></i> {card.title}</div>
//                                             <div className="link-action">{card.linkText}</div>
//                                         </div>
//                                         <div className="sug-list">
//                                             {card.suggestions.map((sug) => (
//                                                 <div className="sug-item" key={sug.index}>
//                                                     <div className="sug-num">{sug.index}</div>
//                                                     <div>
//                                                         <div className="sug-title">
//                                                             {sug.title} <span className={`priority-tag ${sug.priorityClass}`}>{sug.priority}</span>
//                                                         </div>
//                                                         <div className="sug-desc">{sug.description}</div>
//                                                     </div>
//                                                 </div>
//                                             ))}
//                                         </div>
//                                     </div>
//                                 );
//                             }

//                             if (card.cardType === "ai_summary") {
//                                 return (
//                                     <div className="card" key={idx}>
//                                         <div className="card-header">
//                                             <div className="card-title"><i className={card.iconClass}></i> {card.title}</div>
//                                         </div>
//                                         <div className="summary-text">{card.summaryText}</div>
//                                     </div>
//                                 );
//                             }

//                             if (card.cardType === "micro_cta") {
//                                 return (
//                                     <div className="card" key={idx} style={{ background: "linear-gradient(115deg, #f8f3ff, white)", border: "1px solid #e0cef0" }}>
//                                         <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
//                                             <i className={card.iconClass} style={{ fontSize: "32px", color: "var(--purple-primary)" }}></i>
//                                             <div>
//                                                 <strong style={{ fontSize: "14px" }}>{card.title}</strong>
//                                                 <br />
//                                                 <span style={{ fontSize: "12px", color: "#5f5b6b" }}>{card.subtitle}</span>
//                                             </div>
//                                         </div>
//                                     </div>
//                                 );
//                             }
//                             return null;
//                         })}
//                     </div>

//                 </div>
//             </div>
//         </>
//     );
// }

// import React, { useState } from "react";
// import axios from "axios";

// // If deployed on Render/Vercel, point this to your production backend URL string env variable
// const backendUrl = "http://localhost:3001";

// export default function Hero() {
//     const [loading, setLoading] = useState(false);
//     const [file, setFile] = useState(null);
//     // This holds the clean structural dashboard payload from your backend
//     const [data, setData] = useState(null);
//     const [resumeData, setResumeData] = useState(null);

//     const handleFileChange = async (e) => {
//         const selectedFile = e.target.files[0];
//         if (!selectedFile) return;

//         // Match backend ceiling limits perfectly up to 50MB
//         if (selectedFile.size > 50 * 1024 * 1024) {
//             return alert("File size too big. Maximum allowed size is 50MB.");
//         }

//         setFile(selectedFile);
//         // loading(true); // Wait, make sure this matches your useState setter: setLoading(true);
//         setLoading(true);

//         const formData = new FormData();
//         formData.append("pdfFile", selectedFile);

//         try {
//             const res = await axios.post(`${backendUrl}/getText`, formData);
//             console.log("Synchronized Dashboard Data Loaded:", res.data);

//             // Set the structured data to trigger the dashboard view condition
//             setData(res.data);
//             setResumeData(res.data);
//         } catch (error) {
//             console.error("Upload error:", error);
//             alert(error.response?.data?.error || "Failed to parse resume structure accurately.");
//             setFile(null); // Reset layout back to upload state on failure
//         } finally {
//             setLoading(false);
//         }
//     };

//     // 1. LOADING / ANALYSIS CONDITIONAL STATE
//     if (loading && file) {
//         return (
//             <div className="pdfAnalysis">
//                 <div className="video-container" style={{ display: "flex", justifyContent: "center", alignItems: "center" }}>
//                     <video
//                         autoPlay
//                         loop
//                         muted
//                         playsInline
//                         disablePictureInPicture
//                         className="empty-state-video"
//                         style={{
//                             maxWidth: "65vh",
//                             mixBlendMode: "multiply",
//                             filter: "grayscale(20%)"
//                         }}
//                         src={'https://res.cloudinary.com/duogcdkyj/video/upload/v1782280091/4VXXRvZfqN_huzlu3.mp4'}
//                     />
//                 </div>
//                 <div className="file">
//                     <div className="file-preview">
//                         <div className="file-icon">📄</div>
//                         <div className="file-info">
//                             <div className="file-name">{file.name}</div>
//                             <div className="file-size">{(file.size / (1024 * 1024)).toFixed(2)} MB</div>
//                         </div>
//                         <span className="status-dot"></span>
//                     </div>
//                 </div>

//                 <div className="mt-6 flex flex-col items-center gap-3 text-center animate-pulse">
//                     <div className="w-5 h-5 border-2 border-indigo-600 border-t-transparent rounded-full animate-spin" />
//                     <div className="space-y-1">
//                         <h3 className="text-lg font-semibold text-gray-800 tracking-tight">
//                             Analyzing your resume...
//                         </h3>
//                         <p className="text-sm text-gray-500 max-w-xs">
//                             Extracting skills, experience, and matching keywords. Please wait a moment.
//                         </p>
//                     </div>
//                 </div>
//             </div>
//         );
//     }

//     // 2. EMPTY / UPLOADER STATE (Shows when no metrics data exists yet)
//     if (!data) {
//         return (
//             <div className="uploader">
//                 <label htmlFor="file" style={{ width: "95vh", userSelect: "none" }}>
//                     <div className="drop-zone">
//                         <span className="drop-zone-icon" style={{ fontSize: "32px", display: "block", marginBottom: "8px" }}>📁</span>
//                         <h3><mark>Choose</mark> a PDF or drag it here</h3>
//                         <input type="file" id="file" accept="application/pdf" name="file" style={{ display: "none" }} onChange={handleFileChange} />
//                         <div className="hint">Maximum file size: 50 MB</div>
//                         <div className="tags">
//                             <span>.pdf</span>
//                             <span>🔒 Encrypted</span>
//                             <span>⚡ Instant</span>
//                         </div>
//                     </div>
//                 </label>
//             </div>
//         );
//     }

//     // 3. DASHBOARD MAIN RENDERED STATE (Destructures values from parsed response schema)
//     const { header, statsRow, layoutGrid } = data;

//     // --- SVG Ring Progress Math ---
//     const radius = 50;
//     const circumference = 2 * Math.PI * radius;
//     const offset = circumference - ((resumeData.atsScore || 0) / 100) * circumference;

//     return (
//         <div className="dashboard-container">
//             {/* Header */}
//             <div className="page-header">
//                 <div>
//                     <h2>Resume health overview</h2>
//                     <p>⚡ Instant ATS compatibility analysis · powered by lavender AI</p>
//                 </div>
//                 <div className="btn-primary">
//                     <i className="ti ti-sparkles"></i> Analyze PDF
//                 </div>
//             </div>

//             {/* 4 Metric Cards */}
//             <div className="stats-row">
//                 <div className="stat-card">
//                     <div className="stat-header">
//                         <span className="stat-label">ATS SCORE</span>
//                         <i className="ti ti-chart-dots stat-icon-bg"></i>
//                     </div>
//                     <div className="stat-number">
//                         {resumeData.atsScore}<span style={{ fontSize: "22px" }}>%</span>
//                     </div>
//                     <div className="stat-footer">
//                         <i className="ti ti-trending-up trend-up"></i>
//                         {resumeData.atsScore >= 80 ? '+7% vs baseline' : 'Needs improvement'}
//                     </div>
//                 </div>

//                 <div className="stat-card">
//                     <div className="stat-header">
//                         <span className="stat-label">KEYWORDS MATCHED</span>
//                         <i className="ti ti-tag stat-icon-bg"></i>
//                     </div>
//                     <div className="stat-number">{resumeData.keywords?.matched?.length || 0}</div>
//                     <div className="stat-footer">
//                         <i className="ti ti-check trend-up"></i>
//                         {Math.round(((resumeData.keywords?.matched?.length || 0) /
//                             ((resumeData.keywords?.matched?.length || 0) + (resumeData.keywords?.gaps?.length || 0)) || 1) * 100)}% coverage
//                     </div>
//                 </div>

//                 <div className="stat-card">
//                     <div className="stat-header">
//                         <span className="stat-label">SKILL GAPS</span>
//                         <i className="ti ti-alert-triangle stat-icon-bg"></i>
//                     </div>
//                     <div className="stat-number">{resumeData.keywords?.gaps?.length || 0}</div>
//                     <div className="stat-footer">
//                         <i className="ti ti-arrow-up trend-warn"></i> actionable items
//                     </div>
//                 </div>

//                 <div className="stat-card">
//                     <div className="stat-header">
//                         <span className="stat-label">SMART TIPS</span>
//                         <i className="ti ti-bulb stat-icon-bg"></i>
//                     </div>
//                     <div className="stat-number">{resumeData.quickWins?.length || 0}</div>
//                     <div className="stat-footer">
//                         <i className="ti ti-star"></i> boost score now
//                     </div>
//                 </div>
//             </div>

//             {/* Two column layout */}
//             <div className="two-grid">
//                 {/* LEFT COLUMN */}
//                 <div>
//                     {/* ATS Score Deep Dive */}
//                     <div className="card">
//                         <div className="card-header">
//                             <div className="card-title">
//                                 <i className="ti ti-target-arrow"></i> ATS Breakdown
//                             </div>
//                             <div className="link-action">Full analysis →</div>
//                         </div>
//                         <div className="ring-section">
//                             <div className="ring-chart">
//                                 <svg width="130" height="130" viewBox="0 0 130 130">
//                                     <circle cx="65" cy="65" r={radius} fill="none" stroke="#e9ddf5" strokeWidth="8" />
//                                     <circle
//                                         cx="65"
//                                         cy="65"
//                                         r={radius}
//                                         fill="none"
//                                         stroke="#6e4a99"
//                                         strokeWidth="8"
//                                         strokeDasharray={circumference}
//                                         strokeDashoffset={offset}
//                                         strokeLinecap="round"
//                                         transform="rotate(-90 65 65)"
//                                     />
//                                 </svg>
//                                 <div className="ring-center">
//                                     <div className="ring-percent">{resumeData.atsScore}%</div>
//                                     <div className="ring-label">ATS Ready</div>
//                                 </div>
//                             </div>
//                             <div>
//                                 <div className="badge-score">
//                                     <i className="ti ti-crown"></i>
//                                     {resumeData.atsScore >= 80 ? 'Strong compatibility' :
//                                         resumeData.atsScore >= 60 ? 'Good compatibility' : 'Needs improvement'}
//                                 </div>
//                                 <div className="summary-short">
//                                     {resumeData.atsScore >= 80
//                                         ? `Great formatting, keyword density is solid. Add ${resumeData.keywords?.gaps?.length || 0} missing terms to reach 95% score.`
//                                         : `Focus on adding ${resumeData.keywords?.gaps?.length || 0} missing keywords to improve your score.`}
//                                 </div>
//                             </div>
//                         </div>

//                         {/* Progress bars */}
//                         {resumeData.atsBreakdown && Object.entries(resumeData.atsBreakdown).map(([key, value]) => {
//                             const labels = {
//                                 formatStructure: 'Format & structure',
//                                 keywordDensity: 'Keyword density',
//                                 experienceImpact: 'Experience impact',
//                                 coreTechSkills: 'Core tech skills'
//                             };
//                             return (
//                                 <div className="progress-item" key={key}>
//                                     <div className="progress-label">
//                                         <span>{labels[key] || key}</span>
//                                         <span>{value}%</span>
//                                     </div>
//                                     <div className="progress-track">
//                                         <div className="progress-fill" style={{ width: `${value}%` }}></div>
//                                     </div>
//                                 </div>
//                             );
//                         })}
//                     </div>

//                     {/* Keyword matrix */}
//                     <div className="card">
//                         <div className="card-header">
//                             <div className="card-title"><i className="ti ti-tags"></i> Keyword match matrix</div>
//                             <div className="link-action">Optimize →</div>
//                         </div>
//                         <div className="matrix-grid">
//                             <div>
//                                 <div className="skill-header matched">
//                                     <i className="ti ti-checkbox"></i> Matched ({resumeData.keywords?.matched?.length || 0})
//                                 </div>
//                                 <div>
//                                     {resumeData.keywords?.matched?.map((keyword, index) => (
//                                         <span className="keyword-pill pill-matched" key={index}>
//                                             {keyword}
//                                         </span>
//                                     ))}
//                                 </div>
//                             </div>
//                             <div>
//                                 <div className="skill-header missing">
//                                     <i className="ti ti-alert-circle"></i> Gaps ({resumeData.keywords?.gaps?.length || 0})
//                                 </div>
//                                 <div>
//                                     {resumeData.keywords?.gaps?.map((gap, index) => (
//                                         <span className="keyword-pill pill-missing" key={index}>
//                                             {gap}
//                                         </span>
//                                     ))}
//                                 </div>
//                             </div>
//                         </div>
//                     </div>

//                     {/* Structural Insights */}
//                     <div className="card">
//                         <div className="card-header">
//                             <div className="card-title"><i className="ti ti-clipboard-list"></i> Structural insights</div>
//                         </div>
//                         <div className="feedback-list">
//                             {resumeData.structuralInsights?.map((insight, index) => (
//                                 <div className="feedback-row" key={index}>
//                                     <div className="fb-icon">
//                                         <i className={`ti ${getInsightIcon(insight.type)}`}></i>
//                                     </div>
//                                     <div className="fb-content">
//                                         <h4>{insight.title}</h4>
//                                         <p>{insight.description}</p>
//                                     </div>
//                                 </div>
//                             ))}
//                         </div>
//                     </div>
//                 </div>

//                 {/* RIGHT COLUMN */}
//                 <div>
//                     {/* Candidate Profile */}
//                     <div className="card profile-card">
//                         <div className="profile-avatar-lg">
//                             {getInitials(resumeData.candidateProfile?.name)}
//                         </div>
//                         <div className="profile-name">{resumeData.candidateProfile?.name}</div>
//                         <div className="profile-role">
//                             {resumeData.candidateProfile?.title} · {resumeData.candidateProfile?.experience}
//                         </div>
//                         <div className="info-row">
//                             <span className="info-label">ATS readiness</span>
//                             <span className="info-value greenish">
//                                 {resumeData.candidateProfile?.atsReadiness} · {resumeData.atsScore >= 80 ? 'Excellent' : 'Good'}
//                             </span>
//                         </div>
//                         <div className="info-row">
//                             <span className="info-label">Keyword match rate</span>
//                             <span className="info-value">{resumeData.candidateProfile?.keywordMatchRate}</span>
//                         </div>
//                         <div className="info-row">
//                             <span className="info-label">Formatting score</span>
//                             <span className="info-value">{resumeData.candidateProfile?.formattingScore}</span>
//                         </div>
//                         <div className="info-row">
//                             <span className="info-label">Experience level</span>
//                             <span className="info-value">{resumeData.candidateProfile?.experienceLevel}</span>
//                         </div>
//                     </div>

//                     {/* Quick Wins */}
//                     <div className="card">
//                         <div className="card-header">
//                             <div className="card-title"><i className="ti ti-lightbulb"></i> Quick wins</div>
//                             <div className="link-action">All tips →</div>
//                         </div>
//                         <div className="sug-list">
//                             {resumeData.quickWins?.map((win) => (
//                                 <div className="sug-item" key={win.id}>
//                                     <div className="sug-num">{win.id}</div>
//                                     <div>
//                                         <div className="sug-title">
//                                             {win.title}
//                                             <span className={`priority-tag ${getPriorityClass(win.priority)}`}>
//                                                 {win.priority === 'high' ? 'high impact' :
//                                                     win.priority === 'medium' ? 'medium' : 'low priority'}
//                                             </span>
//                                         </div>
//                                         <div className="sug-desc">{win.description}</div>
//                                     </div>
//                                 </div>
//                             ))}
//                         </div>
//                     </div>

//                     {/* AI Summary */}
//                     <div className="card">
//                         <div className="card-header">
//                             <div className="card-title"><i className="ti ti-file-description"></i> AI summary</div>
//                         </div>
//                         <div className="summary-text">
//                             {resumeData.aiSummary}
//                         </div>
//                     </div>

//                     {/* Micro CTA */}
//                     <div className="card" style={{
//                         background: "linear-gradient(115deg, #f8f3ff, white)",
//                         border: "1px solid #e0cef0"
//                     }}>
//                         <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
//                             <i className="ti ti-rocket" style={{ fontSize: "32px", color: "#6e4a99" }}></i>
//                             <div>
//                                 <strong style={{ fontSize: "14px" }}>Pro ATS optimizer</strong>
//                                 <br />
//                                 <span style={{ fontSize: "12px", color: "#5f5b6b" }}>
//                                     Upload your PDF to unlock live suggestions
//                                 </span>
//                             </div>
//                         </div>
//                     </div>
//                 </div>
//             </div>
//         </div>
//     );
// }

// // --- Helper Functions to support structural layouts ---

// function getInsightIcon(type) {
//     switch (type) {
//         case 'success': return 'ti-circle-check text-green-500';
//         case 'warning': return 'ti-alert-triangle text-amber-500';
//         case 'error': return 'ti-alert-circle text-red-500';
//         default: return 'ti-info-circle text-blue-500';
//     }
// }

// function getInitials(name) {
//     if (!name) return "??";
//     const parts = name.split(" ");
//     return parts.map(p => p[0]).join("").toUpperCase().slice(0, 2);
// }

// function getPriorityClass(priority) {
//     switch (priority) {
//         case 'high': return 'bg-red-50 text-red-700 border-red-200';
//         case 'medium': return 'bg-amber-50 text-amber-700 border-amber-200';
//         default: return 'bg-gray-50 text-gray-700 border-gray-200';
//     }
// }

import React, { useState, useEffect } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import Box from "@mui/material/Box";
import CircularProgress from "@mui/material/CircularProgress";
import Typography from "@mui/material/Typography";
import { jwtDecode } from "jwt-decode";

// If deployed on Render/Vercel, point this to your production backend URL string env variable
const backendUrl = process.env.REACT_APP_BACKEND_URL;
const token = localStorage.token;
const userId = token ? jwtDecode(token).id : null;

export default function Hero() {
    const [file, setFile] = useState(null);
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(false);
    const [resumeData, setResumeData] = useState(null);
    const [selectedRole, setSelectedRole] = useState(null);

    if (!userId) {
        window.location.reload();
    }

    const addMyScore = async (atsScore) => {
        try {
            const addScore = await axios.post(`${backendUrl}/addMyScore`, { userId: userId, atsScore: atsScore });
            if (addScore.status === 201) {
                toast.success(`ATS Score updated to : ${addScore?.data?.updateAtsScore?.atsScore}%`)
            }
        } catch (error) {
            console.log(error);
        }
    }

    // const addMyResume = async () => {
    //     try {
    //         console.log(file);
    //         const formdata = new FormData();
    //         formdata.append("file", file);
    //         formdata.append("userId", userId);
    //         const addFile = await axios.post(`${backendUrl}/addMyResume`, formdata);
    //         console.log(addFile);
    //     } catch (error) {
    //         console.log(error);
    //     }
    // }

    const addMyResume = async (file, userId) => {
        // 1. Structural Guard Clause
        if (!file || !(file instanceof File)) {
            alert("Please select a valid PDF or Docx file first!");
            return;
        }

        try {
            const formdata = new FormData();
            formdata.append("file", file);
            formdata.append("userId", userId);

            // 2. Perform Network Call
            const addFile = await axios.post(`${backendUrl}/addMyResume`, formdata, {
                headers: {
                    'Content-Type': 'multipart/form-data' // Explicit enforcement (optional but pristine)
                }
            });

            console.log("Server Response:", addFile.data);

            // 3. UI State Application Sync
            if (addFile.data.success) {

                // If you are keeping track of the resume link in local component state:
                // setResumeUrl(addFile.data.url); 

                toast.success("Resume saved successfully!");
            } else {
                alert(`Upload encountered a problem: ${addFile.data.message}`);
            }
        } catch (error) {
            console.error("Axios network error:", error);
            alert(error.response?.data?.message || "An error occurred during verification upload.");
        }
    };

    const handleFileChange = async (e) => {
        const selectedFile = e.target.files[0];
        if (!selectedFile) return;

        // Match backend ceiling limits perfectly up to 5MB
        if (selectedFile.size > 5 * 1024 * 1024) {
            return alert("File size too big. Maximum allowed size is 5MB.");
        }

        setFile(selectedFile);
    };

    const selectJob = async (jobRole) => {
        setSelectedRole(jobRole);
    }

    useEffect(() => {
        if (selectedRole && file) {
            doParsing();
        }
    }, [selectedRole, file]);

    const doParsing = async () => {
        const formData = new FormData();
        formData.append("pdfFile", file);
        if (selectedRole) {
            formData.append("jobRole", selectedRole);
        } else {
            formData.append("jobRole", ""); // Or completely omit it
        }

        try {
            setLoading(true);
            const res = await axios.post(`${backendUrl}/getText`, formData);
            setData(res.data);
            setResumeData(res.data);
        } catch (error) {
            alert(error.response?.data?.error || "Failed to parse resume structure accurately.");
            setFile(null); // Reset layout back to upload state on failure
        } finally {
            setLoading(false);
        }
    }

    // 1. LOADING / ANALYSIS CONDITIONAL STATE
    if (loading && file) {
        return (
            <div className="pdf">
                <div className="pdfAnalysis">
                    <div className="video-container" style={{ display: "flex", justifyContent: "center", alignItems: "center" }}>
                        <video
                            autoPlay
                            loop
                            muted
                            playsInline
                            disablePictureInPicture
                            className="empty-state-video"
                            style={{
                                maxWidth: "65vh",
                                mixBlendMode: "multiply",
                                filter: "grayscale(20%)"
                            }}
                            src={'https://res.cloudinary.com/duogcdkyj/video/upload/v1782280091/4VXXRvZfqN_huzlu3.mp4'}
                        />
                    </div>
                    <div className="file">
                        <div className="file-preview">
                            <div className="file-icon">📄</div>
                            <div className="file-info">
                                <div className="file-name">{file.name}</div>
                                <div className="file-size">{`${(file.size / (1024 * 1024)).toFixed(2)} MB`}</div>
                            </div>
                            <span className="status-dot"></span>
                            <button className="remove-btn" onClick={() => { setLoading(false); setFile(false); setResumeData(null); setData(null) }}><i className="fa-solid fa-xmark fa-float"></i></button>
                        </div>
                    </div>

                    <div className="mt-6 flex flex-col items-center gap-3 text-center animate-pulse">
                        <div className="w-5 h-5 border-2 border-indigo-600 border-t-transparent rounded-full animate-spin" />
                        <div className="space-y-1">
                            <h3 className="text-lg font-semibold text-gray-800 tracking-tight">
                                Analyzing your resume...
                            </h3>
                            <p className="text-sm text-gray-500 max-w-xs">
                                Extracting skills, experience, and matching keywords. Please wait a moment.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    // 2. EMPTY / UPLOADER STATE (Shows when no metrics data exists yet)
    if (!data) {
        return (
            <div className="alluploadBody" style={{}}>

                <div className="upload" style={{
                    display: "flex",
                    flexDirection: "column",
                    height: "51%",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: "32px",
                    fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif",
                    padding: "11px 20px",
                    background: "linear-gradient(180deg, #fdfbf7 0%, #f5f0ff 100%)", // Soft, elegant background tint
                    borderRadius: "24px"
                }}>

                    {/* Headline Area with a creative sub-badge */}
                    <div style={{ textAlign: "center" }}>
                        <span style={{
                            background: "linear-gradient(90deg, #e0d4ff, #f3ebff)",
                            color: "#6f42c1",
                            padding: "6px 16px",
                            borderRadius: "100px",
                            fontSize: "12px",
                            fontWeight: "700",
                            letterSpacing: "1.5px",
                            textTransform: "uppercase",
                            display: "inline-block",
                            marginBottom: "16px",
                            boxShadow: "0 4px 12px rgba(111, 66, 193, 0.08)"
                        }}>
                            ✨ AI-Powered Scanner
                        </span>

                        <h2 style={{
                            background: "linear-gradient(135deg, #4a154b 0%, #6f42c1 100%)",
                            WebkitBackgroundClip: "text",
                            WebkitTextFillColor: "transparent",
                            fontSize: "42px",
                            fontWeight: "800",
                            lineHeight: "1.2",
                            letterSpacing: "-1px",
                            margin: "0 0 12px 0"
                        }}>
                            Check Your ATS Compatibility Score
                        </h2>

                        <p style={{ color: "#7a7485", fontSize: "16px", margin: "0", lineHeight: "1.5" }}>
                            Uncover hidden formatting errors and see exactly how recruiter software reads your resume.
                        </p>
                        {/* <div className="upload"> */}
                        <div className="uploader" style={{ textAlign: "center", marginTop: "3.5rem" }} >
                            <label htmlFor="file" style={{ width: "95vh", userSelect: "none" }}>
                                <div className="drop-zone">
                                    <span className="drop-zone-icon" style={{ fontSize: "32px", display: "block", marginBottom: "8px" }}>📁</span>
                                    <h3><mark>Choose</mark> a PDF or drag it here</h3>
                                    <input type="file" id="file" accept="application/pdf" name="file" style={{ display: "none" }} onChange={handleFileChange} />
                                    <div className="hint">Maximum file size: 5 MB</div>
                                    <div className="tags">
                                        <span>.pdf</span>
                                        <span>🔒 Encrypted</span>
                                        <span>⚡ Instant</span>
                                    </div>
                                </div>
                            </label>
                        </div>
                    </div>

                    <div className="select-container">
                        {/* <label for="job-role">Choose a job role</label> */}
                        <select name="job_role" id="job-role" className="custom-select" onChange={(e) => { selectJob(e.target.value) }} required >
                            <option value="" disabled selected>Select job preferences</option>
                            <option value="ai-ml-analyst">AI ML Analyst</option>
                            <option value="android-developer">Android Developer</option>
                            <option value="applications-developer">Applications Developer</option>
                            <option value="automation-engineer">Automation Engineer</option>
                            <option value="backend-engineer">Backend Engineer</option>
                            <option value="cloud-engineer">Cloud Engineer</option>
                            <option value="cyber-security">Cyber Security</option>
                            <option value="data-analysis">Data Analysis</option>
                            <option value="data-engineer">Data Engineer</option>
                            <option value="data-science">Data Science</option>
                            <option value="front-end-developer">Front-End Developer</option>
                            <option value="full-stack-developer">Full Stack Developer</option>
                            <option value="java-developer">Java Developer</option>
                            <option value="operations-engineer">Operations Engineer</option>
                            <option value="python-developer">Python Developer</option>
                            <option value="qa-engineer">QA Engineer</option>
                            <option value="react-js">React JS</option>
                            <option value="sde">SDE</option>
                            <option value="sde-intern">SDE Intern</option>
                            <option value="software-engineer">Software Engineer</option>
                            <option value="software-testing">Software Testing</option>
                            <option value="systems-engineer">Systems Engineer</option>
                            <option value="ui-ux">UI/UX</option>
                            <option value="web-developer">Web Developer</option>
                            <option value="web-development">Web Development</option>
                            <option value="other">Others</option>
                        </select>
                    </div>
                </div>
            </div>
        );
    }

    // 3. DASHBOARD MAIN RENDERED STATE (Destructures values from parsed response schema)
    const { header, statsRow, layoutGrid } = data;
    const currentAtsScore = resumeData?.atsScore || 0;

    return (
        <div className="dashboard-container">
            {/* Header */}
            <div className="page-header">
                <div>
                    <h2>Resume health overview</h2>
                    <p>⚡ Instant ATS compatibility analysis · powered by lavender AI</p>
                </div>
                <div className="seprate-btns" style={{ display: "grid", justifyContent: "center", alignItems: "center", gap: "7px" }}>

                    <div className="btn-primary" style={{ cursor: "pointer" }} onClick={() => { addMyResume(file, userId) }}>
                        <i className="ti ti-sparkles"></i> Add My Resume
                    </div>
                    <div className="btn-primary" style={{ cursor: "pointer" }} onClick={() => { addMyScore(currentAtsScore) }}>
                        <i className="ti ti-sparkles"></i> Add My Score
                    </div>

                </div>
            </div>

            {/* 4 Metric Cards */}
            <div className="stats-row">
                <div className="stat-card">
                    <div className="stat-header">
                        <span className="stat-label">ATS SCORE</span>
                        <i className="ti ti-chart-dots stat-icon-bg"></i>
                    </div>
                    <div className="stat-number">
                        {currentAtsScore || 0}<span style={{ fontSize: "22px" }}>%</span>
                    </div>
                    <div className="stat-footer">
                        <i className="ti ti-trending-up trend-up"></i>
                        {currentAtsScore >= 80 ? '+7% vs baseline' : 'Needs improvement'}
                    </div>
                </div>

                <div className="stat-card">
                    <div className="stat-header">
                        <span className="stat-label">KEYWORDS MATCHED</span>
                        <i className="ti ti-tag stat-icon-bg"></i>
                    </div>
                    <div className="stat-number">{resumeData.keywords?.matched?.length || 0}</div>
                    <div className="stat-footer">
                        <i className="ti ti-check trend-up"></i>
                        {Math.round(((resumeData.keywords?.matched?.length || 0) /
                            ((resumeData.keywords?.matched?.length || 0) + (resumeData.keywords?.gaps?.length || 0)) || 1) * 100)}% coverage
                    </div>
                </div>

                <div className="stat-card">
                    <div className="stat-header">
                        <span className="stat-label">SKILL GAPS</span>
                        <i className="ti ti-alert-triangle stat-icon-bg"></i>
                    </div>
                    <div className="stat-number">{resumeData.keywords?.gaps?.length || 0}</div>
                    <div className="stat-footer">
                        <i className="ti ti-arrow-up trend-warn"></i> actionable items
                    </div>
                </div>

                <div className="stat-card">
                    <div className="stat-header">
                        <span className="stat-label">SMART TIPS</span>
                        <i className="ti ti-bulb stat-icon-bg"></i>
                    </div>
                    <div className="stat-number">{resumeData.quickWins?.length || 0}</div>
                    <div className="stat-footer">
                        <i className="ti ti-star"></i> boost score now
                    </div>
                </div>
            </div>

            {/* Two column layout */}
            <div className="two-grid">
                {/* LEFT COLUMN */}
                <div>
                    {/* ATS Score Deep Dive */}
                    <div className="card">
                        <div className="card-header">
                            <div className="card-title">
                                <i className="ti ti-target-arrow"></i> ATS Breakdown
                            </div>
                            <div className="link-action">Full analysis →</div>
                        </div>
                        <div className="ring-section" style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>

                            {/* DYNAMIC MUI PROGRESS INDICATOR */}
                            <Box sx={{ position: 'relative', display: 'inline-flex', flexShrink: 0 }}>
                                {/* Background Trace Ring */}
                                <CircularProgress
                                    variant="determinate"
                                    sx={{ color: '#e9ddf5' }}
                                    size={120}
                                    thickness={4.5}
                                    value={100}
                                />
                                {/* Dynamic Indicator Ring */}
                                <CircularProgress
                                    variant="determinate"
                                    sx={{
                                        color: '#6e4a99',
                                        position: 'absolute',
                                        left: 0,
                                        '& .MuiCircularProgress-circle': {
                                            strokeLinecap: 'round',
                                            transition: 'stroke-dashoffset 0.4s ease-in-out',
                                        },
                                    }}
                                    size={120}
                                    thickness={4.5}
                                    value={currentAtsScore}
                                />
                                {/* Centered Layout Stack */}
                                <Box
                                    sx={{
                                        top: 0,
                                        left: 0,
                                        bottom: 0,
                                        right: 0,
                                        position: 'absolute',
                                        display: 'flex',
                                        flexDirection: 'column',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                    }}
                                >
                                    <Typography variant="h5" component="div" sx={{ fontWeight: 700, color: '#111827', lineHeight: 1 }}>
                                        {`${currentAtsScore}%`}
                                    </Typography>
                                    <Typography variant="caption" component="div" sx={{ color: '#6b7280', fontSize: '11px', mt: 0.5, fontWeight: 500 }}>
                                        ATS Ready
                                    </Typography>
                                </Box>
                            </Box>

                            <div>
                                <div className="badge-score">
                                    <i className="ti ti-crown"></i>
                                    {currentAtsScore >= 80 ? 'Strong compatibility' :
                                        currentAtsScore >= 60 ? 'Good compatibility' : 'Needs improvement'}
                                </div>
                                <div className="summary-short">
                                    {currentAtsScore >= 80
                                        ? `Great formatting, keyword density is solid. Add ${resumeData.keywords?.gaps?.length || 0} missing terms to reach 95% score.`
                                        : `Focus on adding ${resumeData.keywords?.gaps?.length || 0} missing keywords to improve your score.`}
                                </div>
                            </div>
                        </div>

                        {/* Progress bars */}
                        {resumeData.atsBreakdown && Object.entries(resumeData.atsBreakdown).map(([key, value]) => {
                            const labels = {
                                formatStructure: 'Format & structure',
                                keywordDensity: 'Keyword density',
                                experienceImpact: 'Experience impact',
                                coreTechSkills: 'Core tech skills'
                            };
                            return (
                                <div className="progress-item" key={key}>
                                    <div className="progress-label">
                                        <span>{labels[key] || key}</span>
                                        <span>{value}%</span>
                                    </div>
                                    <div className="progress-track">
                                        <div className="progress-fill" style={{ width: `${value}%` }}></div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>

                    {/* Keyword matrix */}
                    <div className="card">
                        <div className="card-header">
                            <div className="card-title"><i className="ti ti-tags"></i> Keyword match matrix</div>
                            <div className="link-action">Optimize →</div>
                        </div>
                        <div className="matrix-grid">
                            <div>
                                <div className="skill-header matched">
                                    <i className="ti ti-checkbox"></i> Matched ({resumeData.keywords?.matched?.length || 0})
                                </div>
                                <div>
                                    {resumeData.keywords?.matched?.map((keyword, index) => (
                                        <span className="keyword-pill pill-matched" key={index}>
                                            {keyword}
                                        </span>
                                    ))}
                                </div>
                            </div>
                            <div>
                                <div className="skill-header missing">
                                    <i className="ti ti-alert-circle"></i> Gaps ({resumeData.keywords?.gaps?.length || 0})
                                </div>
                                <div>
                                    {resumeData.keywords?.gaps?.map((gap, index) => (
                                        <span className="keyword-pill pill-missing" key={index}>
                                            {gap}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Structural Insights */}
                    <div className="card">
                        <div className="card-header">
                            <div className="card-title"><i className="ti ti-clipboard-list"></i> Structural insights</div>
                        </div>
                        <div className="feedback-list">
                            {resumeData.structuralInsights?.map((insight, index) => (
                                <div className="feedback-row" key={index}>
                                    <div className="fb-icon">
                                        <i className={`ti ${getInsightIcon(insight.type)}`}></i>
                                    </div>
                                    <div className="fb-content">
                                        <h4>{insight.title}</h4>
                                        <p>{insight.description}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* RIGHT COLUMN */}
                <div>
                    {/* Candidate Profile */}
                    <div className="card profile-card">
                        <div className="profile-avatar-lg">
                            {getInitials(resumeData.candidateProfile?.name)}
                        </div>
                        <div className="profile-name">{resumeData.candidateProfile?.name}</div>
                        <div className="profile-role">
                            {resumeData.candidateProfile?.title} · {resumeData.candidateProfile?.experience}
                        </div>
                        <div className="info-row">
                            <span className="info-label">ATS readiness</span>
                            <span className="info-value greenish">
                                {resumeData.candidateProfile?.atsReadiness} · {currentAtsScore >= 80 ? 'Excellent' : 'Good'}
                            </span>
                        </div>
                        <div className="info-row">
                            <span className="info-label">Keyword match rate</span>
                            <span className="info-value">{resumeData.candidateProfile?.keywordMatchRate}</span>
                        </div>
                        <div className="info-row">
                            <span className="info-label">Formatting score</span>
                            <span className="info-value">{resumeData.candidateProfile?.formattingScore}</span>
                        </div>
                        <div className="info-row">
                            <span className="info-label">Experience level</span>
                            <span className="info-value">{resumeData.candidateProfile?.experienceLevel}</span>
                        </div>
                    </div>

                    {/* Quick Wins */}
                    <div className="card">
                        <div className="card-header">
                            <div className="card-title"><i className="ti ti-lightbulb"></i> Quick wins</div>
                            <div className="link-action">All tips →</div>
                        </div>
                        <div className="sug-list">
                            {resumeData.quickWins?.map((win) => (
                                <div className="sug-item" key={win.id}>
                                    <div className="sug-num">{win.id}</div>
                                    <div>
                                        <div className="sug-title">
                                            {win.title}
                                            <span className={`priority-tag ${getPriorityClass(win.priority)}`}>
                                                {win.priority === 'high' ? 'high impact' :
                                                    win.priority === 'medium' ? 'medium' : 'low priority'}
                                            </span>
                                        </div>
                                        <div className="sug-desc">{win.description}</div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* AI Summary */}
                    <div className="card">
                        <div className="card-header">
                            <div className="card-title"><i className="ti ti-file-description"></i> AI summary</div>
                        </div>
                        <div className="summary-text">
                            {resumeData.aiSummary}
                        </div>
                    </div>

                    {/* Micro CTA */}
                    <div className="card" style={{
                        background: "linear-gradient(115deg, #f8f3ff, white)",
                        border: "1px solid #e0cef0"
                    }}>
                        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                            <i className="ti ti-rocket" style={{ fontSize: "32px", color: "#6e4a99" }}></i>
                            <div>
                                <strong style={{ fontSize: "14px" }}>Pro ATS optimizer</strong>
                                <br />
                                <span style={{ fontSize: "12px", color: "#5f5b6b" }}>
                                    Upload your PDF to unlock live suggestions
                                </span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

// --- Helper Functions to support structural layouts ---
function getInsightIcon(type) {
    switch (type) {
        case 'success': return 'ti-circle-check text-green-500';
        case 'warning': return 'ti-alert-triangle text-amber-500';
        case 'error': return 'ti-alert-circle text-red-500';
        default: return 'ti-info-circle text-blue-500';
    }
}

function getInitials(name) {
    if (!name) return "??";
    const parts = name.split(" ");
    return parts.map(p => p[0]).join("").toUpperCase().slice(0, 2);
}

function getPriorityClass(priority) {
    switch (priority) {
        case 'high': return 'bg-red-50 text-red-700 border-red-200';
        case 'medium': return 'bg-amber-50 text-amber-700 border-amber-200';
        default: return 'bg-gray-50 text-gray-700 border-gray-200';
    }
}