import React from 'react'
import { Routes, Route } from 'react-router-dom'
import { NavbarProvider } from './context/NavbarContext'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import AboutUs from './pages/AboutUs'
import HowWeCanHelp from './pages/HowWeCanHelp'
import Signin from './pages/Signin'
import Login from './pages/Login'
import Signup from './pages/Signup'

const App = () => {
  return (
    <NavbarProvider>
      <Navbar />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/AboutUs' element={<AboutUs />} />
        <Route path='/HowWeCanHelp' element={<HowWeCanHelp />} />
        <Route path='/Login' element={<Login />} />
        <Route path='/Signin' element={<Signin />} />
        <Route path='/Signup' element={<Signup />} />
      </Routes>
    </NavbarProvider>
  )
}

export default App
