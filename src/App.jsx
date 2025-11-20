import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import Header from './Component/Header'
import Hero from './Component/Hero'
import About from './Component/About'
import Skills from './Component/Skill'
import Projects from './Component/Projects'
import Education from './Component/Education'
import Contact from './Component/Contact'
import Footer from './Component/Footer'
//import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div >
      <Header/>
      <Hero/>
      <About/>
      <Skills/>
      <Projects/>
      <Education/>
      <Contact/>
      <Footer/>
    </div>
  )
}

export default App
