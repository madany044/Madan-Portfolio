// pages/index.js (Next.js)
import Hero from '../components/Hero'
import Projects from '../components/Projects'
import Skills from '../components/Skills'
import Certificates from '../components/Certificates'
import About from '../components/About'
import Contact from '../components/Contact'
import Sidebar from '../components/Sidebar'

export default function HomePage() {
  return (
    <div className="flex">
      <Sidebar />
      <main className="flex-1 bg-gray-900 text-white min-h-screen">
        <Hero />
        <Projects />
        <Skills />
        <Certificates />
        <About />
        <Contact />
      </main>
    </div>
  )
}
