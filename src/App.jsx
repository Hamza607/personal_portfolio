import { useState, useEffect, useRef } from 'react'
import './App.css'
import LoadingScreen from './components/LoadingScreen'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Projects from './components/Projects'
import Contact from './components/Contact'
import Footer from './components/Footer'
import ToastManager from './components/ToastManager'

function App() {
  const [activeSection, setActiveSection] = useState('home')
  const [isDarkMode, setIsDarkMode] = useState(false)
  const [isLoaded, setIsLoaded] = useState(false)
  const containerRef = useRef()
  
  useEffect(() => {
    setIsLoaded(true)
    
    const handleScroll = () => {
      const sections = document.querySelectorAll('section')
      sections.forEach(section => {
        const sectionTop = section.offsetTop
        if (window.scrollY >= sectionTop - 100) {
          setActiveSection(section.id)
        }
      })
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <>
      {!isLoaded && <LoadingScreen />}
      
      <div className={`app ${isDarkMode ? 'dark-mode' : 'light-mode'}`} ref={containerRef}>
        {/* Lightweight Background */}
        <div className="background-gradient" />
        
        <Navbar activeSection={activeSection} setActiveSection={setActiveSection} />
        <Hero />
        <About />
        <Projects />
        <Contact />
                <Footer />
      </div>
      
      {/* Custom Toast Manager */}
      <ToastManager />
    </>
  )
}

export default App