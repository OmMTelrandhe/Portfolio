import React from 'react'
import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { ArrowRight, Home, Github, Linkedin, Mail, FileText, ExternalLink } from 'lucide-react'
import CursorFollower from './CursorFollower'

const About = () => {
  const navigate = useNavigate()
  
  return (
    <div className="ride-layout detail-page-wrapper">
      {/* <CursorFollower /> */}
      <nav className="ride-nav glass">
        <button onClick={() => navigate('/ride')} className="nav-btn">
          <ArrowRight size={20} style={{ transform: 'rotate(180deg)' }} /> Back to Ride
        </button>
        <div className="nav-logo">ABOUT ME</div>
        <button onClick={() => navigate('/')} className="nav-btn">
          <Home size={20} /> Home
        </button>
      </nav>

      <main className="detail-page" style={{ padding: '4rem 2rem' }}>
        <div className="detail-container" style={{ maxWidth: '800px' }}>
          <header className="detail-header">
            <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>About Me</motion.h1>
            <p>Engineer, Developer, and Problem Solver.</p>
          </header>

          <motion.div 
            className="about-content"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            style={{ color: '#94a3b8', lineHeight: '1.8', fontSize: '1.1rem', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}
          >
            <p>
              I’m Om Telrandhe, a final-year B.Tech Information Technology student at RCOEM, Nagpur, with a strong focus on full-stack web development and building real-world, user-centric products.
            </p>
            
            <p>
              I have hands-on experience developing and deploying scalable web applications using React, TypeScript, Node.js, Express, and modern databases like MongoDB, PostgreSQL, and Supabase. My work emphasizes clean architecture, performance, security, and usability.
            </p>

            <p>
              During my Web Developer Internship at Youniformwala, I built and launched a production-ready WordPress website, improved organic traffic by 20% through SEO, increased user engagement by 30%, and implemented secure payment gateway integrations with Cloudflare SSL/TLS.
            </p>

            <p>
              I’ve independently built impactful projects such as <span style={{ color: 'var(--accent-color)', fontWeight: '600' }}>Messmate</span>, a platform that helps users discover and review local mess services using JWT authentication, Google OAuth, smart search, filters, and Maps integration, and <span style={{ color: 'var(--accent-color)', fontWeight: '600' }}>Paisa Controller</span>, a full-stack finance tracker with data visualization for actionable financial insights.
            </p>

            <p>
              Beyond development, I actively participate in hackathons, research, and tech communities, winning multiple competitions and contributing to entrepreneurship initiatives at TBI RCOEM. I enjoy solving practical problems, learning new technologies, and turning ideas into polished products.
            </p>

            <p>
              I actively participate in hackathons, research, and tech communities, and I enjoy solving practical problems, learning new technologies, and turning ideas into impactful software. I’m currently seeking opportunities as an SDE, Full-Stack, Frontend, or Backend Developer, where I can contribute and grow in a fast-paced engineering environment.
            </p>

            <div className="resume-section" style={{ marginTop: '2rem', padding: '2rem', background: 'rgba(255,255,255,0.02)', borderRadius: '20px', border: '1px solid rgba(255,255,255,0.05)', textAlign: 'center' }}>
              <h3 style={{ color: 'white', marginBottom: '1rem' }}>Interested in my professional background?</h3>
              <p style={{ marginBottom: '1.5rem', fontSize: '0.95rem' }}>View my full resume to see a detailed breakdown of my skills and experience.</p>
              <a 
                href="/Om_Telrandhe_Resume.pdf" 
                target="_blank"
                rel="noopener noreferrer"
                className="cta-button"
                style={{ textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '0.8rem' }}
              >
                View Resume <ExternalLink size={20} />
              </a>
            </div>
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

export default About
