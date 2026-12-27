import React from "react";
import "../App.css";
import "../styles/landingpage.css";
import { Link, useNavigate } from "react-router-dom";

export default function LandingPage() {
    const router = useNavigate();

    return (
        <div className="apna-landing">

            {/* Navbar */}
            <nav className="apna-nav">
                <div className="apna-logo">
                    <div className="logo-icon">A</div>
                    <h2>Apna<span>Video</span></h2>
                </div>

                <div className="apna-nav-links">
                    <a href="#features">Features</a>

                    <p onClick={() => router("/guest-join-#123D")}>
                        Join as Guest
                    </p>

                    <p onClick={() => router("/auth")}>
                        Register
                    </p>

                    <button onClick={() => router("/auth")}>
                        Login <span>↗</span>
                    </button>
                </div>
            </nav>


            {/* Hero Section */}
            <main className="apna-hero">

                {/* Left Content */}
                <section className="hero-content">

                    <div className="hero-eyebrow">
                        <span className="eyebrow-line"></span>
                        A LITTLE CLOSER, WHEREVER YOU ARE
                    </div>

                    <h1>
                        Face-to-Face
                        <span className="gradient-text">
                            Conversations,
                        </span>
                        Anywhere.
                    </h1>

                    <p className="hero-description">
                        Connect instantly with crystal-clear video calls,
                        real-time messaging, and seamless screen sharing.
                    </p>

                    <div className="hero-buttons">

                        <Link to="/home" className="primary-btn">
                            Start a Meeting
                            <span>→</span>
                        </Link>

                        <a href="#features" className="secondary-btn">
                            Explore Features
                            <span>↗</span>
                        </a>

                    </div>

                    <div className="hero-note">
                        <span>♧</span>
                        One link. More meaningful conversations.
                    </div>

                </section>


                {/* Right Video Call Preview */}
                <section className="hero-visual">

                    <div className="video-window">

                        {/* Window Header */}
                        <div className="video-header">
                            <span className="live-dot"></span>
                            <span>Studio catch-up</span>
                            <span className="video-time">18:42</span>
                        </div>


                        {/* Main Video Area */}
                        <div className="video-grid">

                            {/* Main Participant */}
                            <div className="main-participant">

                                <div className="avatar avatar-main">
                                    <div className="avatar-hair"></div>
                                    <div className="avatar-face"></div>
                                    <div className="avatar-body">
                                        <div className="avatar-shirt"></div>
                                    </div>
                                </div>

                                <div className="participant-name">
                                    <span className="audio-icon">♫</span>
                                    Anika Sharma
                                </div>

                            </div>


                            {/* Other Participants */}
                            <div className="side-participants">

                                <div className="participant participant-one">
                                    <div className="avatar avatar-small">
                                        <div className="avatar-face"></div>
                                        <div className="avatar-body"></div>
                                    </div>
                                    <span>Amit</span>
                                </div>

                                <div className="participant participant-two">
                                    <div className="avatar avatar-small second-avatar">
                                        <div className="avatar-face"></div>
                                        <div className="avatar-body"></div>
                                    </div>
                                    <span>Rahul</span>
                                </div>

                            </div>

                        </div>


                        {/* Call Controls */}
                        <div className="call-controls">

                            <span className="participant-count">♧ 4</span>

                            <div className="control-buttons">
                                <button title="Microphone">♩</button>
                                <button title="Camera">▣</button>
                                <button className="active-control" title="Screen Share">▣</button>
                                <button className="end-call" title="End Call">☎</button>
                                <button title="More">•••</button>
                            </div>

                            <button className="expand-control">⛶</button>

                        </div>

                    </div>


                    {/* Floating Notification 1 */}
                    <div className="floating-card speaking-card">
                        <div className="floating-avatar">AS</div>
                        <div>
                            <strong>Anika Sharma</strong>
                            <small>is speaking</small>
                        </div>
                        <div className="sound-wave">
                            <i></i><i></i><i></i><i></i><i></i>
                        </div>
                    </div>


                    {/* Floating Notification 2 */}
                    <div className="floating-card people-card">
                        <div className="mini-avatars">
                            <span>AS</span>
                            <span>AM</span>
                            <span>RK</span>
                        </div>
                        <strong>4 people here</strong>
                        <span>⌄</span>
                    </div>


                    {/* Floating Notification 3 */}
                    <div className="floating-card connection-card">
                        <div className="connection-icon">⌁</div>
                        <div>
                            <strong>Crystal clear</strong>
                            <small>Connection is stable</small>
                        </div>
                        <span className="connection-check">✓</span>
                    </div>

                </section>

            </main>


            {/* Bottom Decorative Line */}
            <div className="hero-bottom">
                <span></span>
                <p>BUILT FOR BETTER CONNECTIONS</p>
                <span></span>
            </div>


            {/* Features */}
            <section className="apna-features" id="features">

                <div className="features-heading">
                    <span>EVERYTHING YOU NEED</span>
                    <h2>Connection without limits.</h2>
                    <p>Everything that makes remote communication feel natural.</p>
                </div>

                <div className="feature-grid">

                    <div className="feature-card">
                        <div>◉</div>
                        <h3>HD Video Calling</h3>
                        <p>Enjoy seamless peer-to-peer video communication.</p>
                    </div>

                    <div className="feature-card">
                        <div>✉</div>
                        <h3>Real-Time Chat</h3>
                        <p>Stay connected with instant messaging during calls.</p>
                    </div>

                    <div className="feature-card">
                        <div>▣</div>
                        <h3>Screen Sharing</h3>
                        <p>Share your screen and collaborate effortlessly.</p>
                    </div>

                    <div className="feature-card">
                        <div>⌁</div>
                        <h3>Reliable Connection</h3>
                        <p>WebRTC with STUN and TURN connectivity support.</p>
                    </div>

                </div>

            </section>


            {/* Footer */}
            <footer className="apna-footer">
                <h3>Apna<span>Video</span></h3>
                <p>Bringing people closer, one call at a time.</p>
                <p>© 2026 Apna Video Call. All rights reserved.</p>
            </footer>

        </div>
    );
}