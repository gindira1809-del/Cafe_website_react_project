
import React from 'react'
import './Navbar.css'

function Contact() {
  return (
    <div className="contact">

      <h1>Contact Us</h1>

      <p>We would love to hear from you!</p>

      <div className="contact-details">

        <h3>Visit Us</h3>
        <p>Crème & Crumb Cafe</p>

        <h3>Email</h3>
        <p>hello@cremeandcrumb.com</p>

        <h3>Opening Hours</h3>
        <p>Monday - Sunday: 9 AM - 9 PM</p>

      </div>

      <div className="contact-form">

        <input type="text" placeholder="Your Name"/>

        <input type="email" placeholder="Your Email"/>

        <textarea placeholder="Your Message"></textarea>

        <button>Send Message</button>

      </div>

    </div>
  )
}

export default Contact
