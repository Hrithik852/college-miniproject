import React from 'react';
import { Routes, Route, useLocation, Navigate } from 'react-router-dom';
import Home from './pages/Home';
import SignupRole from './pages/SignupRole';
import SignupForm from './pages/SignupForm';
import Login from './pages/Login';
import AboutUs from './pages/AboutUs';
import HowWeCanHelp from './pages/HowWeCanHelp';
import StudentProfile from './pages/StudentProfile';
import FacultyProfile from './pages/FacultyProfile';
import HODProfile from './pages/HODProfile';
import PrincipalProfile from './pages/PrincipalProfile';
import StudentSettings from './pages/StudentSettings';
import FacultySettings from './pages/FacultySettings';
import HODSettings from './pages/HODSettings';
import PrincipalSettings from './pages/PrincipalSettings';
import HomeStudent from './pages/HomeStudent';
import HomeHOD from './pages/HomeHOD';
import HomePrincipal from './pages/HomePrincipal';
import HomeFaculty from './pages/HomeFaculty';
import Tickets from './pages/Tickets';
import Feedback from './pages/Feedback';
import FeedbackManagement from './pages/FeedbackManagement';
import HODFeedbackMonitoring from './pages/HODFeedbackMonitoring';
import { StudentList, FacultyList, HODList } from './pages/ListPages';
import Navbar from './components/Navbar';
import './App.css';

// Layout component to conditionally show Navbar
const Layout = ({ children }) => {
  const location = useLocation();
  
  const hideNavbarPaths = [
    '/login', '/signup', 'student-home', 'hod-home', 'principal-home', 'faculty-home',
    'profile', 'settings',
    'tickets', 'feedback', 'list', 'records'
  ];

  const hideNavbar = hideNavbarPaths.some(path => location.pathname.toLowerCase().includes(path));
  
  return (
    <div className="app">
      {!hideNavbar && <Navbar />}
      {children}
    </div>
  );
};

function App() {
  return (
    <Layout>
      <Routes>
        {/* Landing Pages */}
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<AboutUs />} />
        <Route path="/help" element={<HowWeCanHelp />} />
        
        {/* Auth */}
        <Route path="/signup" element={<SignupRole />} />
        <Route path="/signup/:role" element={<SignupForm />} />
        <Route path="/login" element={<Login />} />
        
        {/* Dashboards - Main Home Pages */}
        <Route path="/student-home" element={<HomeStudent />} />
        <Route path="/hod-home" element={<HomeHOD />} />
        <Route path="/principal-home" element={<HomePrincipal />} />
        <Route path="/faculty-home" element={<HomeFaculty />} />
        
        {/* Profile Routes */}
        <Route path="/student-profile" element={<StudentProfile />} />
        <Route path="/faculty-profile" element={<FacultyProfile />} />
        <Route path="/hod-profile" element={<HODProfile />} />
        <Route path="/principal-profile" element={<PrincipalProfile />} />
        
        {/* Settings Routes */}
        <Route path="/student-settings" element={<StudentSettings />} />
        <Route path="/faculty-settings" element={<FacultySettings />} />
        <Route path="/hod-settings" element={<HODSettings />} />
        <Route path="/principal-settings" element={<PrincipalSettings />} />

        {/* Feature Modules */}
        <Route path="/tickets" element={<Tickets userRole="Student" />} />
        <Route path="/feedback" element={<Feedback userRole="Student" />} />
        <Route path="/faculty-feedback" element={<Feedback userRole="Faculty" />} />
        <Route path="/feedback-edit" element={<FeedbackManagement userRole="Faculty" mode="edit" />} />
        <Route path="/feedback-create" element={<FeedbackManagement userRole="Faculty" mode="edit" />} />
        <Route path="/feedback-fill" element={<FeedbackManagement userRole="Student" mode="fill" />} />
        
        {/* Record/List Routes */}
        <Route path="/student-list" element={<StudentList userRole="Faculty" />} />
        <Route path="/hod-student-list" element={<StudentList userRole="HOD" />} />
        <Route path="/faculty-list" element={<FacultyList userRole="HOD" />} />
        <Route path="/principal-faculty-list" element={<FacultyList userRole="Principal" />} />
        <Route path="/hod-list" element={<HODList userRole="Principal" />} />
        <Route path="/grievance-records" element={<Tickets userRole="HOD" />} />
        <Route path="/hod-feedback-monitoring" element={<HODFeedbackMonitoring />} />
        <Route path="/institutional-records" element={<Tickets userRole="Principal" />} />

        {/* Catch-all to Home */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Layout>
  );
}

export default App;
