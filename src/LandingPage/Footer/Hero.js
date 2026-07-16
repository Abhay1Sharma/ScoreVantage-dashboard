import React from "react";

function Hero() {

    return (
        <>
            <footer className="app-footer">
                <div className="footer-top">
                    {/* <!-- BRAND & DESCRIPTION --> */}
                    <div className="footer-brand-section">
                        <div className="footer-logo">
                            <span className="logo-dot"></span>
                            <h2>AI RESUME <span className="text-purple">PRO</span></h2>
                        </div>
                        <p className="brand-bio">Next-generation multi-channel talent operational hub parsing and matching high-accuracy vector directories in real time.</p>
                    </div>

                    {/* <!-- LINK COLUMNS --> */}
                    <div className="footer-links-grid">
                        <div className="footer-column">
                            <span className="column-title">System Navigation</span>
                            <ul className="column-links">
                                <li><a href="/">Dashboard Home</a></li>
                                <li><a href="/showjobs">Explore Directories</a></li>
                                <li><a href="/upload-resume">Vector Parsing Engine</a></li>
                            </ul>
                        </div>

                        <div className="footer-column">
                            <span className="column-title">Developer Vectors</span>
                            <ul className="column-links">
                                <li><a href="#api">API Documentation</a></li>
                                <li><a href="#status">System Metrics Stream</a></li>
                                <li><a href="#security">Cryptographic Compliance</a></li>
                            </ul>
                        </div>
                    </div>
                </div>

                {/* <!-- REQUISITION DIVIDER --> */}
                <div className="footer-divider"></div>

                {/* <!-- FOOTER BOTTOM UTILITIES --> */}
                <div className="footer-bottom">
                    <div className="footer-meta">
                        <span className="meta-pill">v2.0.26 Stable</span>
                        <p className="copyright-text">&copy; 2026 AI RESUME PRO Engine. Built for operational efficiency.</p>
                    </div>

                    <div className="footer-status-indicator">
                        <span className="pulse-dot"></span>
                        <span className="status-text">All Operational Gateways Nominal</span>
                    </div>
                </div>
            </footer>
        </>
    )
}

export default Hero;