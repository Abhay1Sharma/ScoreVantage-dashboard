import React from "react";

function Hero() {

    return (
        <>
            <div className="sv-404-screen-container">
                <div class="sv-404-glass-card">
                    <div class="sv-404-badge-tag">Error Code 404</div>

                    <div class="sv-404-visual-wrapper">
                        <div class="sv-404-text-giant">404</div>

                        <div class="sv-404-floating-glass">
                        </div>
                    </div>

                    <h1 class="sv-404-main-heading">Looks like you've gone off-track</h1>
                    <p class="sv-404-sub-paragraph">The page you are trying to reach doesn't exist or has been shifted. Let’s get you back to syncing your profile parameters successfully.</p>

                    <div class="sv-404-btn-row">
                        <a href={process.env.REACT_APP_DASHBOARD_URL} class="sv-404-action-btn sv-404-btn-filled">Return to Dashboard</a>
                        {/* <a href="#" class="sv-404-action-btn sv-404-btn-outlined">Report Route Issue</a> */}
                    </div>
                </div>
            </div>
        </>
    )
}

export default Hero;