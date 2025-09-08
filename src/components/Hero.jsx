import React from 'react'
import myimage from '../assets/myimage.png'

const Hero = () => {
  return (
    <section id="home" className="hero">
      <div className="hero-background">
        <div className="background-pattern"></div>
        <div className="background-glow"></div>
      </div>
      
      <div className="hero-container">
        <div className="hero-content">
          <div className="hero-text">
            <div className="greeting-container">
              <span className="greeting">
                Hello, I'm
              </span>
            </div>
            <h1 className="name">
              Hamza Farooq
            </h1>
            <h2 className="title">
              Frontend Developer & UI Designer
            </h2>
            <p className="description">
              I create beautiful, functional web experiences with modern technologies and attention to detail.
            </p>
            <div className="hero-buttons">
              <a 
                href="#projects" 
                className="btn btn-primary"
              >
                <span>View My Work</span>
                <div className="btn-glow"></div>
              </a>
              <a 
                href="#contact" 
                className="btn btn-secondary"
              >
                <span>Contact Me</span>
              </a>
            </div>
          </div>
        </div>
        
        <div className="hero-visual">
          <div className="profile-section">
            <div className="profile-image-container">
              <img 
                src={myimage} 
                alt="Hamza Farooq" 
                className="profile-image"
              />
              <div className="image-border-glow"></div>
            </div>
            <div className="floating-card">
              <div className="card-content">
                <div className="tech-stack">
                  <span className="tech-item">React</span>
                  <span className="tech-item">JavaScript</span>
                  <span className="tech-item">CSS3</span>
                  <span className="tech-item">HTML5</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <div className="scroll-indicator">
        <div className="scroll-arrow"></div>
      </div>
    </section>
  )
}

export default Hero
