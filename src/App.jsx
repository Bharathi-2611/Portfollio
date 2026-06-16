import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Cpu,
  Zap,
  BookOpen,
  Award,
  Mail,
  Phone,
  Menu,
  X,
  ExternalLink,
  Code,
  Calendar,
  PenTool,
  Users,
  Layers,
  Heart,
  FileText,
  MapPin,
  Flame,
  CheckCircle,
  ChevronDown
} from 'lucide-react'
import profileImg from './assets/profile.jpg'

function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showTech, setShowTech] = useState(false);
  const [showSoftware, setShowSoftware] = useState(false);
  const [showMarketing, setShowMarketing] = useState(false);
  const [showCompetency, setShowCompetency] = useState(false);
  const [activeTab, setActiveTab] = useState('professional'); // professional | domain
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  // Handle nav background on scroll
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }

      // Simple active section highlights
      const sections = ['home', 'about', 'skills', 'projects', 'experience', 'author', 'achievements', 'contact'];
      const scrollPosition = window.scrollY + 200;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Form submission handler (local mock)
  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Thank you for reaching out! I will get back to you as soon as possible.');
    e.target.reset();
  };

  const navLinks = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About Me' },
    { id: 'skills', label: 'Skills' },
    { id: 'projects', label: 'Projects' },
    { id: 'experience', label: 'Experience' },
    { id: 'author', label: 'Author & Poet' },
    { id: 'achievements', label: 'Achievements' },
    { id: 'contact', label: 'Contact' }
  ];

  return (
    <>
      {/* Header Navigation */}
      <nav className={`navbar ${scrolled ? 'navbar-scrolled' : ''}`}>
        <div className="container navbar-container">
          <a href="#home" className="logo-text">
            <span className="gradient-cyan-purple">MUTHUBHARATHI M</span>
          </a>

          {/* Desktop Nav */}
          <div className="nav-links">
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                className={`nav-link ${activeSection === link.id ? 'active' : ''}`}
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Mobile Nav Button */}
          <button
            className="mobile-menu-btn"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            style={{
              position: 'fixed',
              top: '70px',
              left: 0,
              width: '100%',
              background: 'rgba(8, 9, 13, 0.95)',
              backdropFilter: 'blur(20px)',
              borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
              zIndex: 999,
              padding: '24px'
            }}
          >
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', textAlign: 'center' }}>
              {navLinks.map((link) => (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  className={`nav-link ${activeSection === link.id ? 'active' : ''}`}
                  onClick={() => setMobileMenuOpen(false)}
                  style={{ fontSize: '1.1rem', display: 'block', padding: '10px 0' }}
                >
                  {link.label}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero Section */}
      <section id="home" className="hero-wrapper">
        <div className="container">
          <div className="hero-grid">
            <motion.div
              className="hero-content"
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="badge badge-cyan hero-tagline">
                <Zap size={14} /> final year EEE student
              </div>

              <h1 className="hero-title">
                Building with <span className="gradient-cyan-purple">Precision</span> & <span className="gradient-cyan-purple">Creativity</span>
              </h1>

              <p className="hero-subtitle">
                Electrical & Electronics Engineering Student | EV & Automation Enthusiast | Product Development & Digital Marketing Intern | Author
              </p>

              <blockquote style={{
                borderLeft: '2px solid var(--accent-purple)',
                paddingLeft: '16px',
                color: 'var(--text-secondary)',
                fontStyle: 'italic',
                marginBottom: '32px',
                fontSize: '1.05rem'
              }}>
                "Combining engineering, innovation, and creativity to build impactful solutions for the future."
              </blockquote>

              <div className="hero-cta">
                <a href="#projects" className="btn btn-primary">
                  View Projects <ExternalLink size={16} />
                </a>
                <a href="#contact" className="btn btn-secondary">
                  Contact Me
                </a>
              </div>
            </motion.div>

            <motion.div
              className="hero-image-container"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <div className="hero-image-glow"></div>
              <div className="hero-image-frame">
                <img
                  src={profileImg}
                  alt="Muthubharathi M profile portrait"
                  className="hero-image"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* About Section & Education */}
      <section id="about" style={{ background: 'var(--bg-secondary)' }}>
        <div className="container">
          <h2 className="section-title">About Me</h2>
          <p className="section-subtitle">A blend of analytical engineering rigor and creative storytelling.</p>

          <div className="about-grid">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <p className="about-intro-text">
                I am an Electrical and Electronics Engineering student with a deep interest in electric vehicles, embedded hardware, and emerging technology ecosystems.
              </p>
              <p className="about-desc">
                Throughout my academic journey, I have actively stepped into leadership positions, coordinated technical events under organizations like IEEE, and driven projects combining tech with real-world practicality.
              </p>
              <p className="about-desc">
                Alongside tech, I have a deep passion for Tamil literature, writing, and creative communication. This multi-disciplinary approach allows me to design and solve engineering challenges with both logical rigor and user-centered creative empathy.
              </p>
            </motion.div>

            <motion.div
              className="glass-card"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.4rem', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                <BookOpen className="gradient-cyan-purple" size={24} /> Education
              </h3>

              <div className="education-card">
                <h4>Bachelor of Engineering (B.E.)</h4>
                <p style={{ fontWeight: 600, color: 'var(--accent-cyan)' }}>Electrical and Electronics Engineering</p>
                <p className="education-meta">Sri Krishna College of Technology (SKCT)</p>
                <p className="education-meta">Final Year Student</p>
              </div>

              <div className="education-card" style={{ borderColor: 'var(--accent-purple)', marginBottom: 0 }}>
                <h4>Finalist in Bharath Quest 2026</h4>
                <p style={{ color: 'var(--accent-purple)', fontWeight: 600 }}>Represented Tamil Nadu</p>
                <p className="education-meta">Nationwide essay writing & quiz competition with over 12 lakh participants.</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Technical Skills Matrix */}
      <section id="skills">
        <div className="container">
          <h2 className="section-title">Skills & Toolkit</h2>
          <p className="section-subtitle">Proficiencies in core electrical frameworks, digital strategy, and soft skills.</p>

          <div className="skills-grid">
            {/* Technical Skills Card */}
            <motion.div 
              className="skills-category tech-card"
              onClick={() => setShowTech(!showTech)}
              layout
            >
              <div className="skills-category-header">
                <h3><Cpu size={20} /> Technical & Core EEE</h3>
                <div className="skills-category-summary">
                  <span className="skills-count-badge">14 Skills</span>
                  <ChevronDown className={`skills-chevron ${showTech ? 'rotated' : ''}`} size={18} />
                </div>
              </div>
              {!showTech && (
                <p className="skills-preview-text">
                  Circuit Analysis, Electrical Machines, EV Tech, Embedded Hardware, PLC...
                </p>
              )}
              <AnimatePresence>
                {showTech && (
                  <motion.div 
                    className="skills-grid-list"
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.3 }}
                    style={{ overflow: 'hidden' }}
                    onClick={(e) => e.stopPropagation()} // prevent double toggling when clicking inside card
                  >
                    {[
                      "Circuit Analysis", "Electrical Machines", "Power Systems Basics",
                      "Control Systems Fundamentals", "Analog & Digital Electronics",
                      "IoT Sensors Integration", "Electric Vehicle (EV) Technology",
                      "Battery Electric Vehicle (BEV) Systems", "Hardware & Embedded Systems",
                      "Microcontrollers Fundamentals", "PLC Basics", "Sensors & Actuators",
                      "Embedded Systems Fundamentals", "Electronic Circuit Design"
                    ].map(skill => (
                      <div key={skill} className="skill-item">
                        <CheckCircle className="skill-item-icon" />
                        <span className="skill-item-name">{skill}</span>
                      </div>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>

            {/* Software & Tools Card */}
            <motion.div 
              className="skills-category software-card"
              onClick={() => setShowSoftware(!showSoftware)}
              layout
            >
              <div className="skills-category-header">
                <h3><Code size={20} /> Software & Tools</h3>
                <div className="skills-category-summary">
                  <span className="skills-count-badge">6 Tools</span>
                  <ChevronDown className={`skills-chevron ${showSoftware ? 'rotated' : ''}`} size={18} />
                </div>
              </div>
              {!showSoftware && (
                <p className="skills-preview-text">
                  Etap, Simulink, GitHub, Jira, Canva, MS Excel
                </p>
              )}
              <AnimatePresence>
                {showSoftware && (
                  <motion.div 
                    className="skills-grid-list"
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.3 }}
                    style={{ overflow: 'hidden' }}
                    onClick={(e) => e.stopPropagation()}
                  >
                    {["Etap", "Simulink", "MS Excel", "GitHub", "Jira", "Canva"].map(skill => (
                      <div key={skill} className="skill-item">
                        <CheckCircle className="skill-item-icon" />
                        <span className="skill-item-name">{skill}</span>
                      </div>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>

            {/* Digital & Marketing Card */}
            <motion.div 
              className="skills-category marketing-card"
              onClick={() => setShowMarketing(!showMarketing)}
              layout
            >
              <div className="skills-category-header">
                <h3><Layers size={20} /> Digital & Marketing</h3>
                <div className="skills-category-summary">
                  <span className="skills-count-badge">6 Skills</span>
                  <ChevronDown className={`skills-chevron ${showMarketing ? 'rotated' : ''}`} size={18} />
                </div>
              </div>
              {!showMarketing && (
                <p className="skills-preview-text">
                  Content Planning, Social Media Management, Marketing Strategy, Copywriting...
                </p>
              )}
              <AnimatePresence>
                {showMarketing && (
                  <motion.div 
                    className="skills-grid-list"
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.3 }}
                    style={{ overflow: 'hidden' }}
                    onClick={(e) => e.stopPropagation()}
                  >
                    {[
                      "Content Planning", "Social Media Management", "Digital Marketing Strategy",
                      "Ad Copywriting", "Campaign Planning", "Market Research"
                    ].map(skill => (
                      <div key={skill} className="skill-item">
                        <CheckCircle className="skill-item-icon" />
                        <span className="skill-item-name">{skill}</span>
                      </div>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>

            {/* Core Competencies Card */}
            <motion.div 
              className="skills-category competency-card"
              onClick={() => setShowCompetency(!showCompetency)}
              layout
            >
              <div className="skills-category-header">
                <h3><Users size={20} /> Core Competencies</h3>
                <div className="skills-category-summary">
                  <span className="skills-count-badge">10 Skills</span>
                  <ChevronDown className={`skills-chevron ${showCompetency ? 'rotated' : ''}`} size={18} />
                </div>
              </div>
              {!showCompetency && (
                <p className="skills-preview-text">
                  Problem Solving, Leadership, Public Speaking, Creative Writing, Teamwork...
                </p>
              )}
              <AnimatePresence>
                {showCompetency && (
                  <motion.div 
                    className="skills-grid-list"
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.3 }}
                    style={{ overflow: 'hidden' }}
                    onClick={(e) => e.stopPropagation()}
                  >
                    {[
                      "Problem Solving", "Analytical Thinking", "Team Collaboration",
                      "Leadership", "Public Speaking", "Event Management",
                      "Communication Skills", "Project Coordination", "Creative Writing",
                      "Time Management"
                    ].map(skill => (
                      <div key={skill} className="skill-item">
                        <CheckCircle className="skill-item-icon" />
                        <span className="skill-item-name">{skill}</span>
                      </div>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" style={{ background: 'var(--bg-secondary)' }}>
        <div className="container">
          <h2 className="section-title">Projects</h2>
          <p className="section-subtitle">Engineering solutions combining software development and IoT automation.</p>

          <div className="projects-grid">
            {/* Project 1 */}
            <motion.div
              className="glass-card project-card"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="project-icon-wrapper">
                <Code size={24} />
              </div>
              <h3 className="project-title">College Feedback System</h3>
              <p className="project-desc">
                A MERN Stack-based web application developed to automate student feedback collection and management, improving efficiency, transparency, and data-driven decision-making within educational institutions.
              </p>
              <div className="project-tech">
                {["MongoDB", "Express.js", "React", "Node.js", "HTML", "CSS", "JavaScript"].map(tech => (
                  <span key={tech} className="tech-tag">{tech}</span>
                ))}
              </div>
            </motion.div>

            {/* Project 2 */}
            <motion.div
              className="glass-card project-card"
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="project-icon-wrapper" style={{ background: 'rgba(52, 211, 153, 0.1)', color: 'var(--accent-green)' }}>
                <Cpu size={24} />
              </div>
              <h3 className="project-title">Smart Power Reduction System Using IoT</h3>
              <p className="project-desc">
                An IoT-enabled energy management solution designed to monitor power consumption and reduce energy wastage through intelligent automation and real-time control.
              </p>
              <div className="project-tech">
                {["Microcontroller", "IoT Sensors", "Embedded Systems", "Circuit Design", "Power Monitoring"].map(tech => (
                  <span key={tech} className="tech-tag" style={{ color: 'var(--accent-green)' }}>{tech}</span>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Internship & Domain Training Experience */}
      <section id="experience">
        <div className="container">
          <h2 className="section-title">Professional Experience</h2>
          <p className="section-subtitle">A journey through startup projects, industrial training, and domain automations.</p>

          <div className="experience-tabs">
            <button
              className={`tab-btn ${activeTab === 'professional' ? 'active' : ''}`}
              onClick={() => setActiveTab('professional')}
            >
              Professional Experience
            </button>
            <button
              className={`tab-btn ${activeTab === 'domain' ? 'active' : ''}`}
              onClick={() => setActiveTab('domain')}
            >
              Domain Internships
            </button>
          </div>

          <div className="timeline">
            {activeTab === 'professional' ? (
              <>
                <motion.div
                  className="timeline-item"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5 }}
                >
                  <div className="timeline-dot" style={{ borderColor: 'var(--accent-purple)' }}></div>
                  <div className="timeline-content">
                    <div className="timeline-header">
                      <div>
                        <h3 className="timeline-role">Product Development & Digital Marketing Intern</h3>
                        <span className="timeline-company">Spigle India</span>
                      </div>
                      <span className="timeline-date">Current</span>
                    </div>
                    <ul className="timeline-desc">
                      <li>Supporting product development and growth initiatives.</li>
                      <li>Assisting in digital marketing campaigns, content creation, branding, and user engagement activities.</li>
                      <li>Contributing to product positioning and customer outreach strategies.</li>
                      <li>Worked on ad copywriting, content planning, campaign strategy, and social media marketing initiatives.</li>
                    </ul>
                  </div>
                </motion.div>

                <motion.div
                  className="timeline-item"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.1 }}
                >
                  <div className="timeline-dot"></div>
                  <div className="timeline-content">
                    <div className="timeline-header">
                      <div>
                        <h3 className="timeline-role">Project Intern</h3>
                        <span className="timeline-company">StartupTN CBE Hub</span>
                      </div>
                      <span className="timeline-date">Internship</span>
                    </div>
                    <ul className="timeline-desc">
                      <li>Gained exposure to entrepreneurship, startup ecosystems, innovation frameworks, and business development activities.</li>
                      <li>Collaborated with startup-oriented initiatives and learned about venture growth and ecosystem engagement.</li>
                    </ul>
                  </div>
                </motion.div>

                <motion.div
                  className="timeline-item"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                >
                  <div className="timeline-dot"></div>
                  <div className="timeline-content">
                    <div className="timeline-header">
                      <div>
                        <h3 className="timeline-role">Industrial Training</h3>
                        <span className="timeline-company">Deccan Industries</span>
                      </div>
                      <span className="timeline-date">Training</span>
                    </div>
                    <ul className="timeline-desc">
                      <li>Gained practical exposure to industrial manufacturing processes and electrical equipment used in production environments.</li>
                      <li>Observed industry-standard operational procedures, quality control practices, and workplace safety measures.</li>
                    </ul>
                  </div>
                </motion.div>
              </>
            ) : (
              <>
                <motion.div
                  className="timeline-item"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5 }}
                >
                  <div className="timeline-dot" style={{ borderColor: 'var(--accent-cyan)' }}></div>
                  <div className="timeline-content">
                    <div className="timeline-header">
                      <div>
                        <h3 className="timeline-role">Industrial Automation Training</h3>
                        <span className="timeline-company">Ampper Controls & Automation</span>
                      </div>
                      <span className="timeline-date">Domain Training</span>
                    </div>
                    <ul className="timeline-desc">
                      <li>Acquired hands-on exposure to industrial automation systems, control panels, and electrical control circuits.</li>
                      <li>Developed an understanding of automation technologies and their applications in modern industrial operations.</li>
                    </ul>
                  </div>
                </motion.div>

                <motion.div
                  className="timeline-item"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.1 }}
                >
                  <div className="timeline-dot" style={{ borderColor: 'var(--accent-cyan)' }}></div>
                  <div className="timeline-content">
                    <div className="timeline-header">
                      <div>
                        <h3 className="timeline-role">Electrical Systems Training</h3>
                        <span className="timeline-company">Salzer Electronics</span>
                      </div>
                      <span className="timeline-date">Domain Training</span>
                    </div>
                    <ul className="timeline-desc">
                      <li>Learned about the manufacturing and testing of electrical components, switchgear products, and control devices.</li>
                      <li>Gained insights into quality assurance processes and practical applications of electrical engineering in industry.</li>
                    </ul>
                  </div>
                </motion.div>
              </>
            )}
          </div>
        </div>
      </section>

      {/* Author & Poet Dedicated Section */}
      <section id="author" className="author-wrapper" style={{ background: 'var(--bg-secondary)' }}>
        <div className="container">
          <h2 className="section-title">Author & Poet</h2>
          <p className="section-subtitle">Expression through Tamil poetry and creative literary works.</p>

          <div className="author-grid">
            <motion.div
              className="glass-card"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="book-card">
                <div className="book-icon-container">
                  <PenTool size={48} />
                </div>
                <div className="book-details">
                  <h3>உணர்வின் குரல்</h3>
                  <h4>(Unarvin Kural)</h4>
                  <div className="badge badge-purple" style={{ marginBottom: '12px' }}>Published Poetry Book</div>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
                    Recognized in a Women's Special literary category as a Young Debut Author. A compilation of deep reflections on life, nature, and human emotions.
                  </p>
                </div>
              </div>

              <div style={{ marginTop: '28px', borderTop: '1px solid rgba(255, 255, 255, 0.08)', paddingTop: '20px' }}>
                <h4 style={{ fontFamily: 'var(--font-heading)', color: '#fff', marginBottom: '8px' }}>Poetic Milestone</h4>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
                  Authored over 50 Tamil poems exploring creative storytelling, expression, and cultural rhythm, blending a creative writing framework with critical analytical structures.
                </p>
              </div>
            </motion.div>

            <motion.div
              className="poetry-showcase"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <div style={{ position: 'absolute', top: '20px', left: '24px', opacity: 0.15, fontSize: '3rem', fontFamily: 'serif' }}>“</div>
              <div className="poetry-quote">
                விழிவழிப் பயணம், மொழிவழிப் பாடம்,
                மனதின் ஓசை கவிதை வடிவில்...
              </div>
              <div className="poetry-translation">
                "A journey through the eyes, a lesson through language,
                The whispers of the heart crafted in the form of poetry..."
              </div>
              <div style={{ display: 'flex', justifyContent: 'center', marginTop: '24px' }}>
                <span style={{ fontSize: '0.85rem', color: 'var(--accent-purple)', fontStyle: 'italic', display: 'flex', alignItems: 'center', gap: '4px' }}>
                  <Heart size={12} fill="currentColor" /> Extract from Unarvin Kural
                </span>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Leadership & Achievements */}
      <section id="achievements">
        <div className="container">
          <h2 className="section-title">Achievements & Leadership</h2>
          <p className="section-subtitle">Highlights of academic recognitions and key coordinate duties.</p>

          <div className="achievements-grid">
            <motion.div
              className="glass-card achievement-card"
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 15 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4 }}
            >
              <div className="achievement-icon">
                <Award size={20} />
              </div>
              <div className="achievement-text">
                <strong>Young Debut Author</strong>
                Finalist in the Women's Special literary category for the poetry compilation book <em>Unarvin Kural</em>.
              </div>
            </motion.div>

            <motion.div
              className="glass-card achievement-card"
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 15 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.1 }}
            >
              <div className="achievement-icon" style={{ background: 'rgba(56, 189, 248, 0.1)', color: 'var(--accent-cyan)' }}>
                <CheckCircle size={20} />
              </div>
              <div className="achievement-text">
                <strong>Bharath Quest 2026 Finalist</strong>
                Selected as a finalist representing Tamil Nadu among 12 lakh+ candidates in national quiz and essay tournaments.
              </div>
            </motion.div>

            <motion.div
              className="glass-card achievement-card"
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 15 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.2 }}
            >
              <div className="achievement-icon" style={{ background: 'rgba(167, 139, 250, 0.1)', color: 'var(--accent-purple)' }}>
                <Users size={20} />
              </div>
              <div className="achievement-text">
                <strong>Campus Leadership</strong>
                Served as Class Representative, organizing coordinator for IEEE student chapters, secretary roles, and campus-wide events.
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" style={{ background: 'var(--bg-secondary)', borderBottom: '1px solid rgba(255, 255, 255, 0.05)' }}>
        <div className="container contact-wrapper">
          <h2 className="section-title">Get In Touch</h2>
          <p className="section-subtitle">Let's connect to discuss engineering innovations, startup roles, or literature projects.</p>

          <div className="contact-cards-container">
            <motion.a
              href="mailto:muthubharathi2611@gmail.com"
              className="contact-card-item"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <div className="contact-card-icon">
                <Mail size={24} />
              </div>
              <span className="contact-card-title">Gmail</span>
              <span className="contact-card-value">muthubharathi2611@gmail.com</span>
            </motion.a>

            <motion.a
              href="tel:+917904685997"
              className="contact-card-item"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <div className="contact-card-icon" style={{ color: 'var(--accent-purple)', background: 'rgba(167, 139, 250, 0.08)' }}>
                <Phone size={24} />
              </div>
              <span className="contact-card-title">Phone</span>
              <span className="contact-card-value">+91 79046 85997</span>
            </motion.a>

            <div
              className="contact-card-item"
              style={{ cursor: 'default' }}
            >
              <div className="contact-card-icon" style={{ color: 'var(--accent-green)', background: 'rgba(52, 211, 153, 0.08)' }}>
                <MapPin size={24} />
              </div>
              <span className="contact-card-title">Location</span>
              <span className="contact-card-value">Coimbatore, Tamil Nadu, India</span>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <p className="footer-text">© {new Date().getFullYear()} Muthubharathi M. All rights reserved.</p>
          <p className="footer-text" style={{ fontSize: '0.8rem', marginTop: '6px' }}>
            Designed and built combining EEE Principles & Creative Writing.
          </p>
        </div>
      </footer>
    </>
  )
}

export default App
