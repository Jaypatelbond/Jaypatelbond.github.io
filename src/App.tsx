import { useEffect, useState } from 'react'
import { Cursor, Nav, Preloader } from './components/chrome'
import { ResumeViewer } from './components/ResumeViewer'
import { startSmoothScroll } from './lib/scroll'
import { About, Marquee } from './sections/About'
import { Contact, Footer } from './sections/Contact'
import { Experience } from './sections/Experience'
import { Hero } from './sections/Hero'
import { OpenSource } from './sections/OpenSource'
import { Work } from './sections/Work'
import { Writing } from './sections/Writing'

export default function App() {
  const [ready, setReady] = useState(false)

  useEffect(() => startSmoothScroll(), [])

  return (
    <>
      <a
        href="#about"
        className="fixed left-4 top-4 z-[110] -translate-y-24 rounded-full bg-accent px-4 py-2 text-sm font-medium text-bg transition-transform focus:translate-y-0"
      >
        Skip to content
      </a>
      <Preloader onDone={() => setReady(true)} />
      <Cursor />
      <Nav />
      <main>
        <Hero ready={ready} />
        <Marquee />
        <About />
        <Experience />
        <Work />
        <OpenSource />
        <Writing />
        <Contact />
      </main>
      <Footer />
      <ResumeViewer />
      <div className="grain" aria-hidden />
    </>
  )
}
