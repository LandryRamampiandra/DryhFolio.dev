import DataProvider from './context/DataProvider'
import BackgroundShader from './components/BackgroundShader'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Projects from './components/Projects'
import About from './components/About'
import Skills from './components/Skills'
import Experiences from './components/Experiences'
import Education from './components/Education'
import Contact from './components/Contact'
import Footer from './components/Footer'
import UpdateButton from './components/admin/UpdateButton'

export default function App() {
  return (
    <DataProvider>
      <div className="relative min-h-screen overflow-x-hidden bg-background text-on-background font-body selection:bg-secondary-container selection:text-on-secondary-container">
        <BackgroundShader />
        <Navbar />

        <main className="max-w-container-max mx-auto px-margin-mobile md:px-gutter pt-32 pb-section-padding space-y-section-padding">
          <Hero />
          <Projects />
          <About />
          <Skills />
          <Experiences />
          <Education />
          <Contact />
        </main>

        <UpdateButton />
        {/*<ChatWidget />*/}
        <Footer />
      </div>
    </DataProvider>
  )
}