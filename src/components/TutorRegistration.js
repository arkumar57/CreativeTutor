import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './TutorRegistration.css';

function TutorRegistration() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    expertise: '',
    experience: '',
    about: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState({ type: '', message: '' });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prevState => ({
      ...prevState,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus({ type: '', message: '' });

    try {
      console.log('Submitting form data:', formData); // Debug log
      const response = await fetch('http://localhost:5001/api/tutors/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData)
      });

      const data = await response.json();
      console.log('Server response:', data); // Debug log

      if (!response.ok) {
        throw new Error(data.message || 'Registration failed');
      }

      setSubmitStatus({
        type: 'success',
        message: 'Registration successful! Redirecting to dashboard...'
      });

      // Redirect after successful submission (after 2 seconds)
      setTimeout(() => {
        navigate('/tutor-dashboard');
      }, 2000);

    } catch (error) {
      console.error('Submission error:', error); // Debug log
      setSubmitStatus({
        type: 'error',
        message: error.message || 'Failed to submit application. Please try again.'
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="tutor-registration">
      <div className="registration-container">
        <h1>Become a Tutor</h1>
        <p className="registration-intro">
          Share your passion and expertise with students looking to explore creative activities
        </p>
        
        {submitStatus.message && (
          <div className={`status-message ${submitStatus.type}`}>
            {submitStatus.message}
          </div>
        )}
        
        <form onSubmit={handleSubmit} className="registration-form">
          <div className="form-group">
            <label htmlFor="fullName">Full Name</label>
            <input
              type="text"
              id="fullName"
              name="fullName"
              value={formData.fullName}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="email">Email Address</label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="expertise">Area of Expertise</label>
            <select
              id="expertise"
              name="expertise"
              value={formData.expertise}
              onChange={handleChange}
              required
            >
              <option value="">Select your expertise</option>
              <option value="music">Music Production</option>
              <option value="art">Digital Art</option>
              <option value="photography">Photography</option>
              <option value="writing">Creative Writing</option>
              <option value="game">Game Development</option>
              <option value="dance">Dance</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="experience">Years of Experience</label>
            <input
              type="number"
              id="experience"
              name="experience"
              value={formData.experience}
              onChange={handleChange}
              min="0"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="about">About You</label>
            <textarea
              id="about"
              name="about"
              value={formData.about}
              onChange={handleChange}
              rows="4"
              placeholder="Tell us about your experience and teaching style..."
              required
            />
          </div>

          <button 
            type="submit" 
            className="submit-btn"
            disabled={isSubmitting}
          >
            {isSubmitting ? 'Submitting...' : 'Submit Application'}
          </button>
        </form>

        <div className="benefits-section">
          <h2>Why Teach with CreativeTutor?</h2>
          <div className="benefits-grid">
            <div className="benefit-card">
              <h3>🎯 Flexible Schedule</h3>
              <p>Choose your own hours and teach at your convenience</p>
            </div>
            <div className="benefit-card">
              <h3>💰 Competitive Pay</h3>
              <p>Set your own rates and earn what you deserve</p>
            </div>
            <div className="benefit-card">
              <h3>🌟 Growth Opportunity</h3>
              <p>Build your profile and grow your student base</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default TutorRegistration; 