import React, { useState } from "react";

const Contact = () => {
  const socialPlatforms = ["LinkedIn", "GitHub", "Facebook", "Whatsapp"];

  // State to store form data
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  // Handle input changes
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();

    // Here you can access the email and other form data
    console.log("Form submitted with:", formData);
    console.log("User email:", formData.email);

    // You can add your email handling logic here
    // For example, send to an API, email service, etc.

    // Reset form after submission
    setFormData({
      name: "",
      email: "",
      message: "",
    });

    // Show success message
    window.showToast(
      "Thank you for your message! I'll get back to you soon.",
      "success",
      4000
    );
  };

  return (
    <section id="contact" className="contact">
      <h2 className="section-title">Get In Touch</h2>
      <div className="contact-content glass">
        <p>
          I'm currently available for freelance work and new opportunities. If
          you have a project in mind or just want to say hello, feel free to
          reach out!
        </p>
        <div className="contact-info">
          <div className="contact-item">
            <span className="contact-icon">📧</span>
            <span>hamzafarooq925@gmail.com</span>
          </div>
          <div className="contact-item">
            <span className="contact-icon">📱</span>
            <span>+92 346 6634029</span>
          </div>
        </div>
        <div className="social-links">
          {socialPlatforms.map((social, index) => (
            <a key={social} href="#" className="social-link">
              {social}
            </a>
          ))}
        </div>
        <form className="contact-form" onSubmit={handleSubmit}>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleInputChange}
            placeholder="Your Name"
            className="form-input"
            required
          />
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleInputChange}
            placeholder="Your Email"
            className="form-input"
            required
          />
          <textarea
            name="message"
            value={formData.message}
            onChange={handleInputChange}
            placeholder="Your Message"
            rows="4"
            className="form-input"
            required
          />
          <button type="submit" className="btn btn-primary">
            Send Message
          </button>
        </form>
      </div>
    </section>
  );
};

export default Contact;
