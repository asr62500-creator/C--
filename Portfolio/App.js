import React from 'react';
import './Portfolio.css';

function App() {
  // Temporary Data Arrays (Easy to update later)
  const skills = ["C++", "HTML/CSS", "JavaScript", "React", "SQL", "Data Analytics"];
  
  const projects = [
    { title: "Smart Solutions Exhibition", desc: "Blockchain-based smart supply chain system.", link: "#" },
    { title: "Animated Greeting", desc: "Pure HTML/CSS animated landing page with glowing effects.", link: "#" },
    { title: "Anti-Keylogger Matrix", desc: "Advanced virtual keyboard security software.", link: "#" }
  ];

  const experience = [
    { role: "Computer Science Student", company: "SMVDU", date: "2023 - Present" },
    { role: "Frontend Developer (Freelance)", company: "Self-Employed", date: "2024 - 2025" }
  ];

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    alert("Portfolio link copied to clipboard!");
  };

  return (
    <div className="portfolio-container">
      {/* Navigation */}
      <nav className="navbar">
        <h2 className="logo">A<span>.</span></h2>
        <div className="nav-links">
          <a href="#about">About</a>
          <a href="#projects">Projects</a>
          <a href="#experience">Experience</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      {/* 1. Hero Section */}
      <section id="hero" className="section hero">
        <div className="hero-content">
          <p className="greeting">Hi, my name is</p>
          <h1 className="name">Amit.</h1>
          <h2 className="tagline">I build digital experiences that matter.</h2>
          <p className="hero-desc">
            I am a Software Developer specializing in frontend web development, C++, and database architecture. I love building powerful, secure, and visually striking software.
          </p>
          <div className="cta-group">
            <a href="#projects" className="btn btn-primary">View My Work</a>
            <a href="/resume.pdf" className="btn btn-outline" download>Download Resume</a>
          </div>
        </div>
        <div className="hero-image-placeholder">
          {/* Replace with actual image later */}
          <div className="avatar-circle"></div>
        </div>
      </section>

      {/* 2. About Section */}
      <section id="about" className="section about">
        <h2 className="section-title">About Me</h2>
        <div className="about-content">
          <p>
            I am a passionate tech enthusiast currently pursuing Computer Science. My journey involves everything from deep-diving into the Analysis of Algorithms to creating beautiful UI animations.
          </p>
          <ul className="skills-grid">
            {skills.map((skill, index) => (
              <li key={index} className="skill-item"><i className="fa-solid fa-caret-right"></i> {skill}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* 3. Projects Section */}
      <section id="projects" className="section projects">
        <h2 className="section-title">Some Things I've Built</h2>
        <div className="project-grid">
          {projects.map((proj, index) => (
            <div key={index} className="project-card">
              <div className="project-img-placeholder">Thumbnail</div>
              <div className="project-info">
                <h3>{proj.title}</h3>
                <p>{proj.desc}</p>
                <a href={proj.link} className="project-link">Live Demo <i className="fa-solid fa-arrow-up-right-from-square"></i></a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. Experience Timeline */}
      <section id="experience" className="section experience">
        <h2 className="section-title">Where I've Been</h2>
        <div className="timeline">
          {experience.map((exp, index) => (
            <div key={index} className="timeline-item">
              <div className="timeline-dot"></div>
              <div className="timeline-content">
                <h3>{exp.role}</h3>
                <h4>{exp.company}</h4>
                <span className="date">{exp.date}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. Contact Section */}
      <section id="contact" className="section contact">
        <h2 className="section-title text-center">Get In Touch</h2>
        <p className="text-center">Whether you have a question or just want to say hi, I'll try my best to get back to you!</p>
        
        <form className="contact-form" onSubmit={(e) => e.preventDefault()}>
          <input type="text" placeholder="Name" required />
          <input type="email" placeholder="Email" required />
          <textarea rows="5" placeholder="Message" required></textarea>
          <button type="submit" className="btn btn-primary">Send Message</button>
        </form>

        <div className="socials">
          <a href="#"><i className="fa-brands fa-github"></i></a>
          <a href="#"><i className="fa-brands fa-linkedin"></i></a>
          <a href="#"><i className="fa-brands fa-twitter"></i></a>
        </div>
        
        <div className="footer-actions">
          <a href="mailto:amithakur62500@gmail.com" className="email-link">amithakur62500@gmail.com</a>
          <button onClick={handleShare} className="btn-share"><i className="fa-solid fa-share-nodes"></i> Share Portfolio</button>
        </div>
      </section>
    </div>
  );
}

export default App;