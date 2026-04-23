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

function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Experiences />
        <Education />
        <Skills />
        <Projects />
        <Languages />
        <Contact />
      </main>
      <Footer />
    </>
  )
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/admin" element={<AdminPage />} />
    </Routes>
  )
}
