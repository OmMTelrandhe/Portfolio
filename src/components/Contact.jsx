import React, { useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { Mail, Linkedin, Phone, Send, ArrowRight, Github, Home, CheckCircle2, AlertCircle } from 'lucide-react'
import emailjs from '@emailjs/browser'
import CursorFollower from './CursorFollower'

const Contact = () => {
  const navigate = useNavigate()
  const formRef = useRef()
  const [status, setStatus] = useState('idle') // idle, sending, success, error

  const sendEmail = (e) => {
    e.preventDefault()
    setStatus('sending')

    emailjs.sendForm(
      import.meta.env.VITE_EMAILJS_SERVICE_ID,
      import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
      formRef.current,
      import.meta.env.VITE_EMAILJS_PUBLIC_KEY
    )
    .then((result) => {
      console.log(result.text)
      setStatus('success')
      formRef.current.reset()
      setTimeout(() => setStatus('idle'), 5000)
    }, (error) => {
      console.log(error.text)
      setStatus('error')
      setTimeout(() => setStatus('idle'), 5000)
    })
  }

  return (
    <div className="ride-layout detail-page-wrapper">
      {/* <CursorFollower /> */}
      <nav className="ride-nav glass">
        <button onClick={() => navigate('/ride')} className="nav-btn">
          <ArrowRight size={20} style={{ transform: 'rotate(180deg)' }} /> Back to Ride
        </button>
        <div className="nav-logo">CONTACT</div>
        <button onClick={() => navigate('/')} className="nav-btn">
          <Home size={20} /> Home
        </button>
      </nav>

      <main className="detail-page" style={{ padding: '4rem 2rem' }}>
        <div className="detail-container">
          <header className="detail-header">
            <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>Get in Touch</motion.h1>
            <p>Let's build the future together.</p>
          </header>

          <div className="contact-grid">
            <div className="contact-info">
              <motion.div className="info-item" initial={{ x: -20, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: 0.1 }}>
                <div className="info-icon"><Mail size={24} /></div>
                <div className="info-content">
                  <h4>Email</h4>
                  <a href="mailto:omtelrandhe30@gmail.com" className="contact-link">omtelrandhe30@gmail.com</a>
                </div>
              </motion.div>
              
              <motion.div className="info-item" initial={{ x: -20, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: 0.2 }}>
                <div className="info-icon"><Linkedin size={24} /></div>
                <div className="info-content">
                  <h4>LinkedIn</h4>
                  <a href="https://www.linkedin.com/in/omtel3004" target="_blank" rel="noopener noreferrer" className="contact-link">omtel3004</a>
                </div>
              </motion.div>

              <motion.div className="info-item" initial={{ x: -20, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: 0.3 }}>
                <div className="info-icon"><Github size={24} /></div>
                <div className="info-content">
                  <h4>Github</h4>
                  <a href="https://github.com/OmMTelrandhe" target="_blank" rel="noopener noreferrer" className="contact-link">OmMTelrandhe</a>
                </div>
              </motion.div>

              <motion.div className="info-item" initial={{ x: -20, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: 0.4 }}>
                <div className="info-icon"><Phone size={24} /></div>
                <div className="info-content">
                  <h4>Phone</h4>
                  <p>+91 7499694886</p>
                </div>
              </motion.div>
            </div>

            <motion.div 
              className="contact-card glass"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              <form ref={formRef} className="contact-form" onSubmit={sendEmail}>
                <input type="text" name="name" placeholder="Your Name" className="glass-input" required />
                <input type="email" name="user_email" placeholder="Your Email" className="glass-input" required />
                <textarea name="message" placeholder="Your Message" className="glass-input" rows="5" style={{ resize: 'none' }} required></textarea>
                
                <button 
                  type="submit" 
                  className={`cta-button ${status === 'sending' ? 'loading' : ''}`} 
                  disabled={status === 'sending'}
                  style={{ width: '100%', marginTop: '1rem' }}
                >
                  <span style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', justifyContent: 'center' }}>
                    {status === 'sending' ? 'Sending...' : 'Send Message'}
                    {status !== 'sending' && <Send size={18} />}
                  </span>
                </button>

                <AnimatePresence>
                  {status === 'success' && (
                    <motion.div 
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      style={{ marginTop: '1rem', color: '#10b981', display: 'flex', alignItems: 'center', gap: '0.5rem', justifyContent: 'center', fontSize: '0.9rem' }}
                    >
                      <CheckCircle2 size={18} /> Message sent successfully!
                    </motion.div>
                  )}
                  {status === 'error' && (
                    <motion.div 
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      style={{ marginTop: '1rem', color: '#ef4444', display: 'flex', alignItems: 'center', gap: '0.5rem', justifyContent: 'center', fontSize: '0.9rem' }}
                    >
                      <AlertCircle size={18} /> Failed to send. Please try again.
                    </motion.div>
                  )}
                </AnimatePresence>
              </form>
            </motion.div>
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

export default Contact
