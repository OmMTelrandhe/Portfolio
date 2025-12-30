import React from 'react'
import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { Github, ExternalLink, ArrowRight, Home, Linkedin, Mail } from 'lucide-react'
import CursorFollower from './CursorFollower'

const Projects = () => {
  const navigate = useNavigate()
  const projects = [
    {
      title: 'Messmate',
      description: 'A platform to discover local mess services, improving access to affordable daily meals.',
      tech: ['React', 'TypeScript', 'MongoDB', 'Express', 'JWT', 'Google OAuth'],
      features: [
        'Built Messmate, a platform to discover local mess services, improving access to affordable daily meals.',
        'Added community-driven listings and review features for better growth.',
        'Implemented smart search, filters, and Google Maps integration (~40% improvement).',
        'Developed a stateless JWT authentication system with Google OAuth 2.0.'
      ],
      github: 'https://github.com/OmMTelrandhe/Messmate-app',
      demo: 'https://messmate-app.netlify.app/'
    },
    {
      title: 'Paisa Controller',
      description: 'A full-stack finance app with React, TypeScript, and Supabase to track expenses and income.',
      tech: ['React', 'TypeScript', 'Tailwind CSS', 'Supabase', 'PostgreSQL'],
      features: [
        'Built a full-stack finance app with React, TypeScript, and Supabase (PostgreSQL) to track expenses and income.',
        'Implemented data visualization (charts/graphs) to provide financial insights, improving user decision-making by 40%.',
        'Real-time data management with Supabase and secure authentication.'
      ],
      github: 'https://github.com/OmMTelrandhe/Finance_Management',
      demo: 'https://paisacontroller.vercel.app/'
    }
  ]

  return (
    <div className="ride-layout detail-page-wrapper">
      {/* <CursorFollower /> */}
      <nav className="ride-nav glass">
        <button onClick={() => navigate('/ride')} className="nav-btn">
          <ArrowRight size={20} style={{ transform: 'rotate(180deg)' }} /> Back to Ride
        </button>
        <div className="nav-logo">PROJECTS</div>
        <button onClick={() => navigate('/')} className="nav-btn">
          <Home size={20} /> Home
        </button>
      </nav>

      <main className="detail-page" style={{ padding: '4rem 2rem' }}>
        <div className="detail-container">
          <header className="detail-header">
            <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>Projects</motion.h1>
            <p>Some of my favorite building blocks.</p>
          </header>

          <div className="detail-grid">
            {projects.map((project, i) => (
              <motion.div 
                key={i}
                className="project-card"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
              >
                <h3>{project.title}</h3>
                <p style={{ margin: '1rem 0', fontSize: '0.95rem' }}>{project.description}</p>
                
                <div className="project-tech">
                  {project.tech.map(t => <span key={t} className="tech-tag">{t}</span>)}
                </div>

                <ul className="exp-list" style={{ marginTop: '1rem', flex: 1 }}>
                  {project.features.map((f, index) => <li key={index} style={{ fontSize: '0.9rem' }}>{f}</li>)}
                </ul>

                <div className="project-links">
                  <a href={project.github} target="_blank" rel="noopener noreferrer" className="link-btn">
                    <Github size={18} /> Code
                  </a>
                  <a href={project.demo} target="_blank" rel="noopener noreferrer" className="link-btn">
                    <ExternalLink size={18} /> Demo
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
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

export default Projects
