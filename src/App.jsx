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

function Home() {
  const { currentView } = useNavigation()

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
