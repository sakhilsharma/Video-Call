import { useState, useEffect } from 'react'
import './App.css'
import LandingPage from './pages/landing'
import Auth from './pages/authentication'
import { AuthProvider } from './context/AuthContext'
import { Routes, BrowserRouter as Router, Route, useLocation } from 'react-router-dom'
import VideoMeetComponent from './pages/videoMeet'
import Home from './pages/Home.jsx'
import History from './pages/history.jsx'
import ConnectionSplash from './pages/splashscreen.jsx'

function AppContent() {
    const location = useLocation()
    const [showSplash, setShowSplash] = useState(false)

    useEffect(() => {
        if (location.pathname === '/') {
            setShowSplash(true)
        } else {
            setShowSplash(false)
        }
    }, [location.pathname])

    const handleSplashComplete = () => {
        setShowSplash(false)
    }

    return (
        <>
            {showSplash && (
                <ConnectionSplash
                    open={true}
                    duration={5000}
                    speak={true}
                    onComplete={handleSplashComplete}
                />
            )}

            <Routes>
                <Route path="/" element={<LandingPage />} />
                <Route path="/auth" element={<Auth />} />
                <Route path="/home" element={<Home />} />
                <Route path="/history" element={<History />} />
                <Route path="/:url" element={<VideoMeetComponent />} />
                <Route path="/splash" element={<ConnectionSplash />} />
            </Routes>
        </>
    )
}

function App() {
    return (
        <Router>
            <AuthProvider>
                <AppContent />
            </AuthProvider>
        </Router>
    )
}

export default App