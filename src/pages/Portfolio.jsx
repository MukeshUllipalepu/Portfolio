import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { authService } from '../services/authService'
import { portfolioData } from '../services/portfolioData'
import ThemeToggle from '../components/ThemeToggle'
import Hero from '../components/Hero'
import Skills from '../components/Skills'
import Projects from '../components/Projects'
import Contact from '../components/Contact'
import styles from './Portfolio.module.css'

const Portfolio = () => {
  const navigate = useNavigate()
  const [user] = useState(authService.getCurrentUser())

  const handleLogout = () => {
    authService.logout()
    navigate('/login')
  }

  return (
    <div className={styles.portfolioContainer}>
      <ThemeToggle />
      <nav className={styles.navbar}>
        <div className={styles.navContent}>
          <h2 className={styles.logo}>Portfolio</h2>
          <div className={styles.navRight}>
            <span className={styles.userName}>Welcome, {user?.username || 'User'}</span>
            <button onClick={handleLogout} className={styles.logoutButton}>
              Logout
            </button>
          </div>
        </div>
      </nav>

      <main className={styles.main}>
        <Hero data={portfolioData.personalInfo} />
        <Skills skills={portfolioData.skills} />
        <Projects projects={portfolioData.projects} />
        <Contact />
      </main>
    </div>
  )
}

export default Portfolio


