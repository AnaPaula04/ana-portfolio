import React from 'react'
import { Routes, Route, Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import './styles.css'
import './i18n'  // <<< IMPORTANTE: inicializa o i18n antes de renderizar
import LanguageSwitcher from './components/LanguageSwitcher'
import Home from './pages/Home'
import About from './pages/About'
import Projects from './pages/Projects'
import Contact from './pages/Contact'

export default function App() {
  const { t } = useTranslation()
  return (
    <>
      <header className="header">
        <nav className="nav">
          <div className="brand">Ana McCullagh</div>
          <div className="navlinks">
            <Link to="/">{t('nav.home')}</Link>
            <Link to="/projects">{t('nav.projects')}</Link>
            <Link to="/about">{t('nav.about')}</Link>
            <Link to="/contact">{t('nav.contact')}</Link>
            <LanguageSwitcher />
          </div>
        </nav>
      </header>
      <main className="container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </main>
      <footer className="footer">© {new Date().getFullYear()} Ana McCullagh</footer>
    </>
  )
}
