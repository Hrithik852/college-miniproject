import React, { useContext, useEffect } from 'react'
import { NavbarContext } from '../context/NavbarContext'
import { Link,useNavigate } from 'react-router-dom'
import '../Home.scss'
import homeIMG from '../assets/images/homeIMG.png'
const Home = () => {
   const navigate = useNavigate();
  const { setNavElements } = useContext(NavbarContext)

  useEffect(() => {
    setNavElements([
      <Link key="home" to="/" className="nav-link-active">
        Home
      </Link>,
      <Link key="aboutus" to="/AboutUs" className="nav-link">
        About Us
      </Link>,
      <Link key="help" to="/HowWeCanHelp" className="nav-link">
        How We Can Help
      </Link>,
      <Link key="getstarted" to="/Login" className="btn-secondary">
        Get Started
      </Link>
    ])

    return () => setNavElements([])
  }, [setNavElements])

  return (
    <div className="home-page">
      <div className='home-left'>
        <h1 className='home-title'>Shape Your Learning Experience</h1>
        <p className='home-text'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Aspernatur nam iure consequuntur molestiae! Illum iure ipsum veniam pariatur neque? Amet, velit? Sequi nulla exercitationem nostrum?</p>
        <div className='home-buttons'>
            <button onClick={
                ()=>{navigate("/signin");}} className='home-button-1'>Sign in</button>
            <button onClick={
                ()=>{navigate("/login");}}  className='home-button-2'>Signup</button>

        </div>
      </div>
      <div className='image'><img height={550} src={homeIMG} alt="" /></div>
    </div>
  )
}

export default Home
