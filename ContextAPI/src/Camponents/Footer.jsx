import React from 'react'
import { useTheme } from '../Context/ThemeContext'

const Footer = () => {
    const {theme} = useTheme()
    const d = theme === "dark";
  return (
    <div className={`border-t-1p py-14 px-20 text-center text-lg  b- ${d ? "bg-[#1a1b26] text-[#454860]" : "bg-[#f0ede4] text-[#aaa]"}`}>
      <span>Built with React Context API — theme: {theme}</span>
    </div>
  )
}

export default Footer
