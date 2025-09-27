// App.jsx
import React, { useState } from 'react';
import './App.css'; // Custom CSS

function App() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
  e.preventDefault();

  const { name, email, subject, message } = formData;

  if (!name || !email || !subject || !message) {
    alert("All fields are required");
    return;
  }

  try {
    const response = await fetch("https://contact-backend-eosin.vercel.app/", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(formData),
    });

    const result = await response.json();

    if (response.ok) {
      alert("✅ Message sent successfully!");
    } else {
      alert("❌ Failed to send message: " + result.error);
    }
  } catch (error) {
    console.error("❌ Error submitting form:", error);
    alert("❌ Something went wrong. Please try again.");
  }

  // Reset form
  setFormData({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
};


  return (
    <div className="container mt-5">
      <h2 className="text-center mb-4">Contact Us</h2>
      <form onSubmit={handleSubmit} className="contact-form mx-auto">
        <div className="mb-3">
          <label htmlFor="name" className="form-label">Name</label>
          <input 
            type="text" 
            className="form-control" 
            id="name"
            name="name" 
            value={formData.name} 
            onChange={handleChange}
            required 
          />
        </div>

        <div className="mb-3">
          <label htmlFor="email" className="form-label">Email</label>
          <input 
            type="email" 
            className="form-control" 
            id="email"
            name="email" 
            value={formData.email} 
            onChange={handleChange}
            required 
          />
        </div>

        <div className="mb-3">
          <label htmlFor="subject" className="form-label">Subject</label>
          <input 
            type="text" 
            className="form-control" 
            id="subject"
            name="subject" 
            value={formData.subject} 
            onChange={handleChange}
            required 
          />
        </div>

        <div className="mb-3">
          <label htmlFor="message" className="form-label">Message</label>
          <textarea 
            className="form-control" 
            id="message"
            name="message" 
            rows="5" 
            value={formData.message} 
            onChange={handleChange}
            required 
          ></textarea>
        </div>

        <button type="submit" className="btn btn-primary w-100" onClick={handleSubmit}>Send Message</button>
      </form>
    </div>
  );
}

export default App;
