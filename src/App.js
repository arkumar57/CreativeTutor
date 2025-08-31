import React from 'react';
import { BrowserRouter as Router, Routes, Route, useNavigate } from 'react-router-dom';
import './App.css';
import TutorRegistration from './components/TutorRegistration';
import Login from './components/login';


function HomePage() {
  const navigate = useNavigate();
  const activities = [
    { title: 'Music Production', icon: '🎵' },
    { title: 'Digital Art', icon: '🎨' },
    { title: 'Photography', icon: '📸' },
    { title: 'Creative Writing', icon: '✍️' },
    { title: 'Game Development', icon: '🎮' },
    { title: 'Dance', icon: '💃' }
  ];

  return (
    <div className="App">
      <nav className="navbar">
        <div className="logo">CreativeTutor</div>
        <div className="nav-links">
          <a href="#how-it-works">How It Works</a>
          <a href="#activities">Activities</a>
          <a href="#join">Join Us</a>
          <button 
          className="login-btn"
          onClick = {() => navigate('/login')}>Log In</button>
        </div>
      </nav>

      <header className="hero-section">
        <h1>Discover Your Creative Potential</h1>
        <p className="hero-text">
          Connect with expert tutors in non-curricular activities and explore your passions
        </p>
        <div className="cta-buttons">
          <button className="primary-btn">Find a Tutor</button>
          <button 
            className="primary-btn"
            onClick={() => navigate('/become-tutor')}
          >
            Become a Tutor
          </button>
          <button className="primary-btn">Become a Student</button>
        </div>
      </header>

      <section className="activities-section" id="activities">
        <h2>Explore Creative Activities</h2>
        <div className="activities-grid">
          {activities.map((activity, index) => (
            <div key={index} className="activity-card">
              <span className="activity-icon">{activity.icon}</span>
              <h3>{activity.title}</h3>
              <button className="explore-btn">Explore</button>
            </div>
          ))}
        </div>
      </section>

      <section className="features-section" id="how-it-works">
        <h2>Why Choose CreativeTutor?</h2>
        <div className="features-grid">
          <div className="feature-card">
            <h3>🎯 Specialized Focus</h3>
            <p>Dedicated to non-curricular and creative activities</p>
          </div>
          <div className="feature-card">
            <h3>👥 Expert Tutors</h3>
            <p>Connect with passionate and verified instructors</p>
          </div>
          <div className="feature-card">
            <h3>💫 Personalized Learning</h3>
            <p>Tailored sessions to match your goals and pace</p>
          </div>
        </div>
      </section>

      <section className="join-section" id="join">
        <h2>Ready to Start Your Creative Journey?</h2>
        <p>Join our community of learners and tutors today</p>
        <button className="primary-btn">Get Started</button>
      </section>

      <footer className="footer">
        <div className="footer-content">
          <div className="footer-section">
            <h4>CreativeTutor</h4>
            <p>Connecting passionate learners with expert tutors</p>
          </div>
          <div className="footer-section">
            <h4>Quick Links</h4>
            <a href="#activities">Browse Activities</a>
            <a href="#how-it-works">How It Works</a>
            <a href="#join">Join Us</a>
          </div>
          <div className="footer-section">
            <h4>Contact</h4>
            <p>support@creativetutor.com</p>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; 2024 CreativeTutor. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/become-tutor" element={<TutorRegistration />} />
        <Route path="/login" element={<Login />} />
      </Routes>
    </Router>
  );
}

export default App;
