import { useState } from 'react'

import { BrowserRouter, Routes, Route } from "react-router-dom";
import './App.css'
import Home from './pages/Home'
import Contact from './pages/contact'
import Navbar from './components/Navbar'
import BackgroundIMG from './assets/bg.jpg'
import About from './pages/About';

function App() {
  const [count, setCount] = useState(0)

  return (

    <div className="min-h-screen bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500"  >
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/about" element={<About />} />
      </Routes>
    </BrowserRouter>
    </div>
  )
}

export default App
