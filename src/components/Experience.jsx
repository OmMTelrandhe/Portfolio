import React from 'react'
import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { ArrowRight, Home, Github, Linkedin, Mail } from 'lucide-react'
import CursorFollower from './CursorFollower'

const Experience = () => {
  const navigate = useNavigate()
  return (
    <div className="ride-layout detail-page-wrapper">
      {/* <CursorFollower /> */}
      <nav className="ride-nav glass">
        <button onClick={() => navigate('/ride')} className="nav-btn">
          <ArrowRight size={20} style={{ transform: 'rotate(180deg)' }} /> Back to Ride
        </button>
        <div className="nav-logo">EXPERIENCE</div>
        <button onClick={() => navigate('/')} className="nav-btn">
          <Home size={20} /> Home
        </button>
      </nav>

      <main className="detail-page" style={{ padding: '4rem 2rem' }}>
        <div className="detail-container">
          <header className="detail-header">
            <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>Experience</motion.h1>
            <p>Solving real-world problems through technology.</p>
          </header>

          <motion.div 
            className="exp-card"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
          >
            <div className="exp-header">
              <div className="exp-title">
                <h3>Web Developer Intern</h3>
                <span className="exp-company">Youniformwala</span>
              </div>
              <span className="exp-date">JUNE 2024 - SEPT 2024</span>
            </div>

            <ul className="exp-list">
              <li>Developed and launched the startup's WordPress website, boosting online presence and increasing user engagement by 30%.</li>
              <li>Improved organic traffic by 20% through SEO optimization (keyword research, meta tags, structured data) and strengthened security using Cloudflare SSL/TLS.</li>
              <li>Integrated and configured secure payment gateways, streamlining checkout and ensuring compliance with industry standards.</li>
            </ul>
          </motion.div>
        </div>
      </main>

      <footer className="ride-footer glass">
        <div className="footer-links">
          <a href="https://github.com/OmMTelrandhe" target="_blank" rel="noopener noreferrer"><Github size={18} /></a>
          <a href="https://linkedin.com/in/omtel3004" target="_blank" rel="noopener noreferrer"><Linkedin size={18} /></a>
          <a href="mailto:omtelrandhe30@gmail.com"><Mail size={18} /></a>
        </div>
        <div className="footer-info">
          © 2025 Om Telrandhe • Built with Passion
        </div>
      </footer>
    </div>
  )
}

export default Experience
