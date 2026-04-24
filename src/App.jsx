import { useEffect } from 'react'
import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Experiences from './components/Experiences'
import Education from './components/Education'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Languages from './components/Languages'
import Contact from './components/Contact'
import Footer from './components/Footer'
import LoginPage from './pages/Login'
import AdminPage from './pages/Admin'
import { NavigationProvider, useNavigation } from './context/NavigationContext'
import { useLang } from './context/LangContext'
import { useFetch } from './hooks/useFetch'
import { portfolioApi } from './services/api'

function Home() {
  const { currentView } = useNavigation()
  const { locale } = useLang()
  const { data } = useFetch(() => portfolioApi.getProfile(locale), [locale])
  const profile = data?.data

  useEffect(() => {
    if (!profile?.profile_photo) return

    let favicon = document.querySelector("link[rel~='icon']")
    if (!favicon) {
      favicon = document.createElement('link')
      favicon.setAttribute('rel', 'icon')
      document.head.appendChild(favicon)
    }

    favicon.setAttribute('href', profile.profile_photo)
    favicon.setAttribute('type', 'image/png')
  }, [profile?.profile_photo])

  return (
    <>
      <Navbar />
      <main>
        {currentView === 'hero' && <Hero />}
        {currentView === 'about' && <About />}
        {currentView === 'experiences' && <Experiences />}
        {currentView === 'education' && <Education />}
        {currentView === 'skills' && <Skills />}
        {currentView === 'projects' && <Projects />}
        {currentView === 'languages' && <Languages />}
        {currentView === 'contact' && <Contact />}
      </main>
      <Footer />
    </>
  )
}

export default function App() {
  return (
    <NavigationProvider>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/admin" element={<AdminPage />} />
      </Routes>
    </NavigationProvider>
  )
}
