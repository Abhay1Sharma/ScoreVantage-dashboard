import React, { useState } from "react";
import { jwtDecode } from "jwt-decode";
import HrForm from "../HrForm/HrForm.js";

const token = localStorage.token;
const userId = token ? jwtDecode(token).id : null;

function Hero() {
  const [hoveredCard, setHoveredCard] = useState(null); // 'student' | 'employee' | null
  const [selectedType, setSelectedType] = useState(null);

  const handleSelection = (type) => {
    setSelectedType(type);
  };

  if (selectedType) {
    return (
      <>
        <HrForm type={selectedType}/>
      </>
    )
  }

  return (
    <main style={{
      backgroundColor: "#ffffff",
      minHeight: "100vh",
      padding: "30px 30px",
      fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
      color: "#0c090e",
      position: "relative",
      overflow: "hidden",
      display: "flex",
      flexDirection: "column"
    }}>

      {/* Dynamic Master Light Leak Orbs based on hover context */}
      <div style={{
        position: "absolute",
        top: "-10%",
        left: hoveredCard === "student" ? "10%" : hoveredCard === "employee" ? "50%" : "30%",
        width: "600px",
        height: "600px",
        borderRadius: "50%",
        background: `radial-gradient(circle, ${hoveredCard === "student" ? "rgba(224, 176, 255, 0.25)" : "rgba(196, 136, 240, 0.2)"} 0%, rgba(255,255,255,0) 70%)`,
        filter: "blur(40px)",
        pointerEvents: "none",
        transition: "all 0.6s cubic-bezier(0.16, 1, 0.3, 1)"
      }}></div>

      {/* Top Identity Matrix Block */}
      <header style={{ position: "relative", zIndex: 10, display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: "80px", borderBottom: "1px solid #f2eff6", paddingBottom: "24px" }}>
        <div>
          <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "12px" }}>
            <span style={{ fontSize: "10px", fontWeight: "700", textTransform: "uppercase", letterSpacing: "4px", color: "#c488f0" }}>Portal Initialization</span>
            <div style={{ width: "12px", height: "1px", backgroundColor: "#e0b0ff" }}></div>
            <span style={{ fontSize: "11px", color: "#aba4b3" }}>Step 01 // Structural Intent</span>
          </div>
          <h1 style={{ fontSize: "36px", fontWeight: "300", letterSpacing: "-1.5px", margin: 0 }}>
            Configure your workspace matrix
          </h1>
        </div>
        <div style={{ fontSize: "12px", color: "#aba4b3", fontWeight: "500", letterSpacing: "0.5px" }}>
          airesumepro.io // v4.02
        </div>
      </header>

      {/* Symmetric Gateway Split Container */}
      <div style={{
        position: "relative",
        zIndex: 5,
        display: "grid",
        gridTemplateColumns: "1fr 1fr",
        gap: "40px",
        flex: 1,
        alignItems: "center",
        maxWidth: "1200px",
        width: "100%",
        margin: "0 auto"
      }}>

        {/* STUDENT PATHWAY BLOCK */}
        <div
          onMouseEnter={() => setHoveredCard("student")}
          onMouseLeave={() => setHoveredCard(null)}
          onClick={() => handleSelection("student")}
          style={{
            backgroundColor: selectedType === "student" ? "rgba(224, 176, 255, 0.08)" : "#ffffff",
            border: selectedType === "student" ? "1px solid #c488f0" : hoveredCard === "student" ? "1px solid #e0b0ff" : "1px solid #f2eff6",
            borderRadius: "24px",
            padding: "56px 48px",
            cursor: "pointer",
            position: "relative",
            transform: hoveredCard === "student" ? "translateY(-8px)" : "none",
            boxShadow: hoveredCard === "student" ? "0 40px 80px rgba(224, 176, 255, 0.08)" : "0 4px 24px rgba(0,0,0,0.01)",
            transition: "all 0.4s cubic-bezier(0.16, 1, 0.3, 1)"
          }}
        >
          {/* Decorative Minimal Geometric Index Indicator */}
          <div style={{
            fontSize: "12px",
            fontWeight: "700",
            color: hoveredCard === "student" || selectedType === "student" ? "#c488f0" : "#aba4b3",
            marginBottom: "40px",
            letterSpacing: "2px"
          }}>
            [ CLASS ALPHA // ACADEMIC ]
          </div>

          <h2 style={{ fontSize: "28px", fontWeight: "500", margin: "0 0 16px 0", letterSpacing: "-0.5px" }}>
            I am a Student
          </h2>
          <p style={{ fontSize: "14px", color: "#6d6475", margin: "0 0 40px 0", lineHeight: "1.6", maxWidth: "85%" }}>
            Optimize research vectors, format entry pipelines, target structured academic fellowships, and generate profile parameters configured for early tenure discovery modules.
          </p>

          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <span style={{
              fontSize: "13px",
              fontWeight: "600",
              textDecoration: "underline",
              textUnderlineOffset: "6px",
              textDecorationColor: hoveredCard === "student" ? "#c488f0" : "transparent",
              transition: "all 0.3s"
            }}>
              Initialize Scholar Desk
            </span>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" style={{ transform: hoveredCard === "student" ? "translateX(4px)" : "none", transition: "transform 0.3s" }}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </div>
        </div>

        {/* EMPLOYEE PATHWAY BLOCK */}
        <div
          onMouseEnter={() => setHoveredCard("employee")}
          onMouseLeave={() => setHoveredCard(null)}
          onClick={() => handleSelection("employee")}
          style={{
            backgroundColor: selectedType === "employee" ? "rgba(196, 136, 240, 0.06)" : "#ffffff",
            border: selectedType === "employee" ? "1px solid #c488f0" : hoveredCard === "employee" ? "1px solid #e0b0ff" : "1px solid #f2eff6",
            borderRadius: "24px",
            padding: "56px 48px",
            cursor: "pointer",
            position: "relative",
            transform: hoveredCard === "employee" ? "translateY(-8px)" : "none",
            boxShadow: hoveredCard === "employee" ? "0 40px 80px rgba(196, 136, 240, 0.08)" : "0 4px 24px rgba(0,0,0,0.01)",
            transition: "all 0.4s cubic-bezier(0.16, 1, 0.3, 1)"
          }}
        >
          {/* Decorative Minimal Geometric Index Indicator */}
          <div style={{
            fontSize: "12px",
            fontWeight: "700",
            color: hoveredCard === "employee" || selectedType === "employee" ? "#c488f0" : "#aba4b3",
            marginBottom: "40px",
            letterSpacing: "2px"
          }}>
            [ CLASS BETA // ENTERPRISE ]
          </div>

          <h2 style={{ fontSize: "28px", fontWeight: "500", margin: "0 0 16px 0", letterSpacing: "-0.5px" }}>
            I am an Employee
          </h2>
          <p style={{ fontSize: "14px", color: "#6d6475", margin: "0 0 40px 0", lineHeight: "1.6", maxWidth: "85%" }}>
            Map cross-functional corporate domains, engineer deep career transition models, scale operational history matrix sets, and execute tactical executive positioning strategies.
          </p>

          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <span style={{
              fontSize: "13px",
              fontWeight: "600",
              textDecoration: "underline",
              textUnderlineOffset: "6px",
              textDecorationColor: hoveredCard === "employee" ? "#c488f0" : "transparent",
              transition: "all 0.3s"
            }}>
              Initialize Executive Panel
            </span>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" style={{ transform: hoveredCard === "employee" ? "translateX(4px)" : "none", transition: "transform 0.3s" }}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </div>
        </div>

      </div>

      {/* Structural Minimal Footer Blueprint Row */}
      <footer style={{ position: "relative", zIndex: 10, borderTop: "1px solid #f2eff6", paddingTop: "24px", display: "flex", justifyContent: "space-between", fontSize: "11px", color: "#aba4b3" }}>
        <span>Secure Identity Processing Node Enabled</span>
        <span>Selected Parameter: <strong style={{ color: selectedType ? "#0c090e" : "#aba4b3", textTransform: "uppercase" }}>{selectedType || "None"}</strong></span>
      </footer>
    </main>
  );
}

export default Hero;