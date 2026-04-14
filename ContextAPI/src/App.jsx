import React from 'react'
import { ThemeProvider } from './Context/ThemeContext'
import NavBar from './Camponents/NavBar'
import Footer from './Camponents/Footer'
import HeroCard from './Camponents/HeroCard'

const App = () => {
  return (
    <ThemeProvider>
      <NavBar/>
      <HeroCard/>
      <Footer/>
    </ThemeProvider>
  )
}

export default App
