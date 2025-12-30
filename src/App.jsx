import React, { useRef, useState } from 'react'
import { useFrame, Canvas } from '@react-three/fiber'
import { useNavigate, Link, BrowserRouter, Routes, Route } from 'react-router-dom'
import { OrbitControls, PerspectiveCamera, Float, ContactShadows, useGLTF, Environment, ScrollControls, Scroll, useScroll, useTexture } from '@react-three/drei'
import { motion, AnimatePresence } from 'framer-motion'
import { Car, Home, Github, Linkedin, Twitter, Mail, ArrowRight, ExternalLink, Send, Phone } from 'lucide-react'
import CursorFollower from './components/CursorFollower'
import Projects from './components/Projects'
import Experience from './components/Experience'
import Contact from './components/Contact'
import About from './components/About'

// Constants for sections
const SECTIONS = [
  { 
    id: 'snapshot', 
    type: 'identity',
    title: 'Om Telrandhe', 
    content: "Final Year IT @ RCOEM Nagpur | Full-stack Developer | AI Enthusiast"
  },
  { 
    id: 'about', 
    title: 'About Me', 
    content: 'I am an Information Technology student at RCOEM with a passion for building scalable web applications and AI-driven solutions.',
    path: '/about'
  },
  { 
    id: 'education', 
    title: 'Education', 
    content: 'B.Tech. in Information Technology\nShri Ramdeobaba College of Engineering and Management\n2022 - 2026 • CGPA: 8.31' 
  },
  { 
    id: 'skills', 
    title: 'Skills', 
    content: <><strong>Languages</strong>: JavaScript, Java, C/C++ <br /> <strong>Frameworks</strong>: React, Node.js, Express, Tailwind <br /> <strong>Databases</strong>: MongoDB, PostgreSQL, MySQL <br /> <strong>Tools</strong>: Git, Figma, WordPress, Cloudflare</>, 
  },
  { 
    id: 'projects', 
    title: 'Projects', 
    content: <>• <strong>Messmate</strong>: MERN stack platform for local food services with Map integration.<br/>• <strong>Paisa Controller</strong>: Full-stack finance app with data visualization.</>,
    path: '/projects'
  },
  { 
    id: 'experience', 
    title: 'Experience', 
    content: 'Web Developer Intern @ Youniformwala\n Developed and launched the official website for Youniformwala',
    path: '/experience'
  },
  { 
    id: 'achievements', 
    title: 'Achievements', 
    content: '• Winner: Hackotsav GHRCE 2025\n• Winner: Kod-E-Thon 2025\n• Research Paper: ICTIS Thailand 2025' 
  },
  { 
    id: 'contact', 
    title: 'Contact', 
    content: 'Ready to collaborate? Let\'s build something amazing together.',
    path: '/contact'
  },
  {
    id: 'thanks',
    type: 'thanks',
    title: 'Thank You for Riding!',
    content: 'It was a pleasure sharing my journey with you.'
  }
]

function UserCharacter() {
  const { scene } = useGLTF('/textured.glb')
  const groupRef = useRef()
  
  useFrame((state) => {
    if (!groupRef.current) return
    const targetRotationY = state.mouse.x * 0.5
    const targetRotationX = -state.mouse.y * 0.2
    groupRef.current.rotation.y += (targetRotationY - groupRef.current.rotation.y) * 0.1
    groupRef.current.rotation.x += (targetRotationX - groupRef.current.rotation.x) * 0.1
  })

  return (
    <group ref={groupRef}>
      <primitive object={scene} scale={2.5} position={[0, -1, 0]} />
    </group>
  )
}

function FinishingFlag({ position }) {
  return (
    <group position={position}>
      {/* Flag Pole */}
      <mesh position={[0, 0.5, 0]}>
        <cylinderGeometry args={[0.02, 0.02, 2, 8]} />
        <meshStandardMaterial color="#64748b" />
      </mesh>
      {/* Checkered Flag */}
      <group position={[0.4, 1.2, 0]}>
        {Array.from({ length: 4 }).map((_, row) =>
          Array.from({ length: 4 }).map((_, col) => (
            <mesh key={`${row}-${col}`} position={[col * 0.2, -row * 0.2, 0]}>
              <planeGeometry args={[0.2, 0.2]} />
              <meshBasicMaterial color={(row + col) % 2 === 0 ? "#fff" : "#000"} />
            </mesh>
          ))
        )}
      </group>
    </group>
  )
}

function BackgroundMaterial() {
  const texture = useTexture('/backgroundimg.jpg')
  return <meshBasicMaterial map={texture} />
}

function MovingCar() {
  const scroll = useScroll()
  const carRef = useRef()

  useFrame((state) => {
    if (carRef.current) {
      const isEnd = scroll.offset > 0.98
      // Stop bobbing at the end
      const bobbing = isEnd ? 0 : Math.sin(state.clock.elapsedTime * 6) * 0.02
      carRef.current.position.y = -1.25 + bobbing
      carRef.current.rotation.z = isEnd ? 0 : Math.sin(state.clock.elapsedTime * 4) * 0.01
    }
  })

  return (
    <group ref={carRef} position={[-2, -1.25, 0]} rotation={[0, Math.PI / 2, 0]}>
      <mesh castShadow>
        <boxGeometry args={[0.6, 0.3, 1.2]} />
        <meshStandardMaterial color="#3b82f6" metalness={0.8} roughness={0.2} />
      </mesh>
      <mesh position={[0, 0.25, -0.1]}>
        <boxGeometry args={[0.5, 0.25, 0.6]} />
        <meshStandardMaterial color="#ffffff" transparent opacity={0.6} />
      </mesh>
      {[[-0.3, -0.15, 0.4], [0.3, -0.15, 0.4], [-0.3, -0.15, -0.4], [0.3, -0.15, -0.4]].map((pos, i) => (
        <mesh key={i} position={pos} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.12, 0.12, 0.1, 16]} />
          <meshStandardMaterial color="#111" />
        </mesh>
      ))}
      <pointLight position={[0, 0.5, 0]} intensity={1} color="#3b82f6" />
    </group>
  )
}

function Scene() {
  const scroll = useScroll()
  const roadRef = useRef()
  const sceneryRef = useRef()

  // Calculate total road length based on sections
  const totalSections = SECTIONS.length
  const roadLength = (totalSections - 1) * 10

  useFrame(() => {
    if (roadRef.current) {
      // Move road based on scroll, clamp at the end
      const moveAmount = scroll.offset * roadLength
      roadRef.current.position.x = -moveAmount
      if (sceneryRef.current) {
        sceneryRef.current.position.x = -moveAmount * 0.8 // Parallax for scenery
      }
    }
  })

  return (
    <>
      <Environment preset="sunset" />
      <ambientLight intensity={0.5} />
      <pointLight position={[10, 10, 10]} intensity={1} />
      
      <MovingCar />
      
      {/* Background Image Plane */}
      <mesh position={[0, 1, -8]}>
        <planeGeometry args={[40, 20]} />
        <BackgroundMaterial />
      </mesh>
      
      {/* Long Road - Not repeating anymore */}
      <group ref={roadRef}>
        {Array.from({ length: totalSections + 2 }).map((_, i) => (
          <mesh key={i} position={[i * 10, -1.4, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
            <planeGeometry args={[10, 4]} />
            <meshStandardMaterial color="#111" roughness={0.8} />
            <mesh position={[0, 0, 0.01]}>
              <planeGeometry args={[1, 0.1]} />
              <meshBasicMaterial color="#ffffff" transparent opacity={0.5} />
            </mesh>
          </mesh>
        ))}
        {/* Finishing Flag at the end of the road */}
        <FinishingFlag position={[8.5 * 10, -1.4, 1.5]} />
      </group>


      <ContactShadows opacity={0.4} scale={100} blur={2} far={4.5} />
    </>
  )
}


function RideView() {
  const navigate = useNavigate()
  const onHome = () => navigate('/')

  return (
    <div className="ride-layout">
      <nav className="ride-nav glass">
        <button onClick={onHome} className="nav-btn">
          <Home size={20} /> Home
        </button>
        <div className="nav-logo">OM TELRANDHE</div>
        <div className="nav-spacer" />
      </nav>

      <main className="web-view-container">
        <div className="web-view-inner glass">
          <Canvas shadows camera={{ position: [0, 0.5, 5], fov: 35 }}>
            <ScrollControls pages={9} horizontal damping={0.1}>
              <Scene />
              <Scroll html>
                <div className="scroll-content">
                  {SECTIONS.map((section, i) => (
                    <section key={section.id} className="scroll-section" style={{ left: `${i * 100}vw` }}>
                      <motion.div 
                        className={`section-card glass ${section.type === 'identity' || section.type === 'thanks' ? 'identity-card' : ''}`}
                        initial={{ opacity: 0, y: 50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ margin: "-100px" }}
                      >
                        {section.type === 'identity' ? (
                          <div className="identity-content">
                            <div className="profile-circle">
                              <img src="/Photo.jpg" alt="Om Telrandhe" />
                            </div>
                            <div className="identity-text">
                              <h2 className="identity-name">{section.title}</h2>
                              <p className="tagline">{section.content}</p>
                            </div>
                          </div>
                        ) : section.type === 'thanks' ? (
                          <div className="thanks-content">
                            <h2>{section.title}</h2>
                            <p>{section.content}</p>
                            <button onClick={onHome} className="nav-btn" style={{ margin: '2rem auto 0' }}>
                              Back to Home
                            </button>
                          </div>
                        ) : section.id === 'contact' ? (
                          <div className="contact-container" style={{ textAlign: 'center' }}>
                            <h2>{section.title}</h2>
                            <p>{section.content}</p>
                            <button 
                              onClick={() => navigate(section.path)} 
                              className="explore-btn"
                              style={{ marginTop: '2rem' }}
                            >
                              Contact Me <ArrowRight size={18} />
                            </button>
                          </div>
                        ) : (
                          <>
                            <h2>{section.title}</h2>
                            <p style={{ whiteSpace: 'pre-line' }}>{section.content}</p>
                            {section.path && (
                              <button 
                                onClick={() => navigate(section.path)}
                                className="explore-btn"
                              >
                                Explore {section.title} <ArrowRight size={18} />
                              </button>
                            )}
                          </>
                        )}
                      </motion.div>
                    </section>
                  ))}
                </div>
              </Scroll>
            </ScrollControls>
          </Canvas>
          
          <div className="scroll-hint">
            <span>Scroll to ride</span>
            <div className="hint-line" />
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


function HomeView() {
  const navigate = useNavigate()
  const [isHovered, setIsHovered] = useState(false)

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      className="home-wrapper"
    >
      {/* <CursorFollower /> */}
      
      <nav className="ride-nav glass" style={{ position: 'fixed', top: 0, left: 0, width: '100vw', background: 'transparent', borderBottom: 'none' }}>
        <div className="nav-logo">OM TELRANDHE</div>
        <div style={{ display: 'flex', gap: '1.5rem' }}>
          <button onClick={() => navigate('/about')} className="nav-btn">
            About
          </button>
          <button onClick={() => navigate('/contact')} className="nav-btn">
             Contact
          </button>
        </div>
      </nav>

      <div className="home-content">
        <motion.div
          className="text-section"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <motion.h2
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="intro-text"
          >
            Hi, I am <span className="highlight">Om Telrandhe</span>
          </motion.h2>

          <motion.h1
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
          >
            Do you want to know me better?<br /> 
            <span className="sub-text">Let's go for a ride.</span>
          </motion.h1>

          <motion.button
            className="cta-button"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onHoverStart={() => setIsHovered(true)}
            onHoverEnd={() => setIsHovered(false)}
            onClick={() => navigate('/ride')}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
          >
            <span style={{ display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
              Get on a Ride
              <motion.div
                animate={isHovered ? { x: 5 } : { x: 0 }}
              >
                <Car size={20} />
              </motion.div>
            </span>
          </motion.button>
        </motion.div>

        <motion.div 
          className="character-section"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
        >
          <Canvas shadows gl={{ antialias: true }}>
            <PerspectiveCamera
              makeDefault
              position={[0, 0, 6]}
              fov={30}
              near={0.1}
              far={10}
            />
            <Environment preset="city" />
            
            <ambientLight intensity={1} />
            <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={2} />
            <pointLight position={[-10, -10, -10]} intensity={1} color="#3b82f6" />
            
            <pointLight position={[0, 2, -2]} intensity={5} color="#ffffff" />
            <pointLight position={[2, 0, -2]} intensity={2} color="#3b82f6" />

            <Float speed={2} rotationIntensity={0.2} floatIntensity={0.5}>
              <UserCharacter />
            </Float>
            
            <ContactShadows
              opacity={0.4}
              scale={10}
              blur={2.5}
              far={140}
              position={[0, -1.5, 0]}
            />
            <OrbitControls 
              enableZoom={false} 
              enablePan={false}
              minPolarAngle={Math.PI / 2.5}
              maxPolarAngle={Math.PI / 1.5}
            />
          </Canvas>
        </motion.div>
      </div>
    </motion.div>
  )
}



function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomeView />} />
        <Route path="/ride" element={<RideView />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/project" element={<Projects />} />
        <Route path="/about" element={<About />} />
        <Route path="/experience" element={<Experience />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </BrowserRouter>
  )
}


export default App
