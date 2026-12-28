import React, { useEffect, useRef } from "react";
import "../styles/splashscreen.css";

const ConnectionSplash = ({
    open = true,
    onComplete,
    duration = 5000,
    speak = true,
}) => {
    const completedRef = useRef(false);

    useEffect(() => {
        if (!open) return;

        completedRef.current = false;

        let timer;

        // Voice announcement
        const playAnnouncement = () => {
            if (!speak || !("speechSynthesis" in window)) return;

            window.speechSynthesis.cancel();

            const voices = window.speechSynthesis.getVoices();

            const maleVoice = voices.find(voice =>
                /male|david|mark|guy|christopher/i.test(voice.name)
            ) || voices.find(voice =>
                voice.lang === "en-US"
            );

            const utterance = new SpeechSynthesisUtterance(
                "Welcome to NEXORA. Your connection starts here."
            );

            if (maleVoice) {
                utterance.voice = maleVoice;
            }

            utterance.lang = "en-US";
            utterance.rate = 0.9;
            utterance.pitch = 0.85;
            utterance.volume = 1;

            window.speechSynthesis.speak(utterance);
        };
        playAnnouncement();

        // Complete splash screen
        timer = setTimeout(() => {
            if (!completedRef.current) {
                completedRef.current = true;
                onComplete?.();
            }
        }, duration);

        return () => {
            clearTimeout(timer);

            if ("speechSynthesis" in window) {
                window.speechSynthesis.cancel();
            }
        };

    }, [open, duration, speak, onComplete]);

    if (!open) return null;

    return (
        <div className="apna-splash">

            {/* Background */}
            <div className="splash-background">
                <div className="splash-grid" />

                <div className="splash-orb orb-one" />
                <div className="splash-orb orb-two" />
                <div className="splash-orb orb-three" />
            </div>


            {/* Floating Particles */}
            <div className="splash-particles">
                {Array.from({ length: 30 }).map((_, index) => (
                    <span
                        key={index}
                        className="particle"
                        style={{
                            left: `${(index * 47 + 7) % 100}%`,
                            top: `${(index * 31 + 13) % 100}%`,
                            animationDelay: `${index * -0.3}s`,
                        }}
                    />
                ))}
            </div>


            {/* Main Content */}
            <main className="splash-content">

                {/* Main Logo Animation */}
                <div className="splash-logo-container">

                    <div className="connection-ring ring-one" />
                    <div className="connection-ring ring-two" />
                    <div className="connection-ring ring-three" />

                    <div className="splash-logo-wrapper">

                        <img
                            src="/brand/avatar.png"
                            alt="ApnaVideo"
                            className="splash-main-logo"
                        />

                    </div>

                </div>


                {/* Brand Description */}
                <div className="splash-brand">

                    <h1>
                        Welcome to <span>NEXORA</span>
                    </h1>

                    <p>
                        Closer, no matter the distance.
                    </p>

                </div>


                {/* Connection Animation */}
                <section className="connection-status">

                    <div className="connection-visual">

                        {/* First Avatar */}
                        <div className="connection-avatar avatar-left">
                            <span>Y</span>
                            <div className="avatar-status" />
                        </div>


                        {/* Animated Connection */}
                        <div className="connection-line">

                            <span className="connection-dot dot-one" />
                            <span className="connection-dot dot-two" />
                            <span className="connection-dot dot-three" />

                        </div>


                        {/* Second Avatar */}
                        <div className="connection-avatar avatar-right">
                            <span>U</span>
                            <div className="avatar-status" />
                        </div>

                    </div>


                    <h2>
                        Connecting you to your call
                    </h2>

                    <p className="splash-subtitle">
                        Bringing people closer, one call at a time.
                    </p>


                    {/* Loading Indicator */}
                    <div className="splash-loader">

                        <span />
                        <span />
                        <span />

                    </div>

                </section>


                {/* Connection Footer */}
                <div className="splash-footer">

                    <span className="online-indicator" />

                    <span>
                        Establishing a secure connection
                    </span>

                </div>

            </main>


            {/* Powered By Section */}
            <footer className="splash-powered">

                <span className="powered-label">
                    POWERED BY
                </span>

                <img
                    src="/brand/logo.png"
                    alt="S-Dev"
                    className="powered-logo"
                />

            </footer>

        </div>
    );
};

export default ConnectionSplash;