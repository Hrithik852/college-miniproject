import React, { useContext, useEffect, useState } from 'react'
import { NavbarContext } from '../context/NavbarContext'
import { Link,useNavigate } from 'react-router-dom'
import '../Login.scss'
import facultyImg from '../assets/images/faculty.png';
import hodImg from '../assets/images/hod.png';
import principalImg from '../assets/images/principal.png';
import studentImg from '../assets/images/student.png';


const Login = () => {
  const { setNavElements } = useContext(NavbarContext)
  const [selectedRole, setSelectedRole] = useState(null)
  let Navigate=useNavigate();

  useEffect(() => {
    setNavElements([
      <Link key="home" to="/" className="nav-link">
        Home
      </Link>,
      <Link key="aboutus" to="/AboutUs" className="nav-link">
        About Us
      </Link>,
      <Link key="help" to="/HowWeCanHelp" className="nav-link">
        How We Can Help
      </Link>
    ])

    return () => setNavElements([])
  }, [setNavElements])

  const roles = [
    { name: 'Student', icon: studentImg, color: 'green' },
    { name: 'Faculty', icon:  facultyImg, color: 'green' },
    { name: 'HOD', icon: hodImg, color: 'green' },
    { name: 'Principal', icon: principalImg, color: 'green' }
  ]

  return (
    <div className="login-page">
     <h1>Signup as</h1>

      <div className="role-selection-container">
        {roles.map((role) => (
          <div
            key={role.name}
            className={`role-card role-card--${role.color} ${selectedRole === role.name ? 'role-card--selected' : ''}`}
            onClick={() => setSelectedRole(role.name)}
          >
            <div className="role-card__content">
              <div className="role-card__icon"><img src={role.icon} alt="" /></div>
              <h3 className="role-card__name">{role.name}</h3>
             
            </div>
          </div>
        ))}
      </div>

      {selectedRole && (
        <div className="continue-button-container">
          <button onClick={()=>{
           Navigate('/signup') 
          }} className="btn-primary">
            Continue as {selectedRole}
          </button>
        </div>
      )}
    </div>
  )
}

export default Login
