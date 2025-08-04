import React from 'react';
import './Contact.css';
import { FaInstagram, FaWhatsapp, FaPhoneAlt } from 'react-icons/fa';
import { MdEmail } from 'react-icons/md';

const Contact = () => {
  return (
    <div className="contact-section">
      <h2 className="contact-title">Let's Connect</h2>
      <div className="contact-grid">
        <a href="tel:+918248475764" className="contact-card" title="Call">
          <FaPhoneAlt className="contact-icon" />
          <span className="contact-label">Call</span>
          <p>+91 93642010264</p>
        </a>

        <a href="mailto:srisaivigneshelectricalandplum@gmail.com" className="contact-card" title="Email">
          <MdEmail className="contact-icon" />
          <span className="contact-label">Email</span>
          <p>srisaivigneshelectricalandplum@gmail.com</p>
        </a>

        <a
          href="https://www.instagram.com/sri_sai_vignesh_works?utm_source=qr&igsh=ZG55a2IzdGx4bWZm"
          target="_blank"
          rel="noopener noreferrer"
          className="contact-card"
          title="Instagram"
        >
          <FaInstagram className="contact-icon" />
          <span className="contact-label">Instagram</span>
          <p>@sri_sai_vignesh_works</p>
        </a>

        <a
          href="https://wa.me/9193642010264"
          target="_blank"
          rel="noopener noreferrer"
          className="contact-card"
          title="WhatsApp"
        >
          <FaWhatsapp className="contact-icon" />
          <span className="contact-label">WhatsApp</span>
          <p>+91 9364201026</p>
        </a>
      </div>
    </div>
  );
};

export default Contact;
