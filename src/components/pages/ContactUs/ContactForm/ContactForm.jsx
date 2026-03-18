import React, { useState } from "react";
import "./ContactForm.css";

const ContactForm = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    // Backend integration yahan add karenge baad me
    alert("Form submitted! Backend integration pending.");
  };

  return (
    <div className="contact-form-wrapper">
      <div className="contact-form-container">
        <form className="contact-form" onSubmit={handleSubmit}>
          <h2>Tell Us Your Message</h2>
          <label>Your Name *</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
          />

          <label>Your Email *</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
          />

          <label>Subject</label>
          <input
            type="text"
            name="subject"
            value={formData.subject}
            onChange={handleChange}
          />

          <label>Your Message</label>
          <textarea
            name="message"
            value={formData.message}
            onChange={handleChange}
          />

          <button type="submit" className="send-btn">
            SEND
          </button>
        </form>

        <div className="contact-info">
          <h3>Contact Us</h3>
          <p>
            Claritas est etiam processus dynamicus, qui sequitur mutationem
            consuetudium lectorum. Mirum est notare quam littera gothica, quam
            nunc putamus parum claram anteposuerit litterarum formas human.
          </p>

          <div className="info-item">
            <strong>📍 Address</strong>
            <p>123 Main Street, Anytown, CA 12345 – USA</p>
          </div>

          <div className="info-item">
            <strong>📞 Phone</strong>
            <p>Mobile: (08) 123 456 789</p>
            <p>Hotline: 1009 678 456</p>
          </div>

          <div className="info-item">
            <strong>✉ Email</strong>
            <p>yourmail@domain.com</p>
            <p>support@hastech.company</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactForm;