import 'bootstrap/dist/css/bootstrap.min.css';
import React from 'react';
import { useState } from 'react';
import './About.css';
import logo from './assets/logo.jpg';
import { FaInstagram, FaWhatsapp, FaPhoneAlt } from 'react-icons/fa';
import { MdEmail } from 'react-icons/md';


export default function About() {
  const [isTamil, setIsTamil] = useState(false);

  const handleTranslate = () => {
    setIsTamil(!isTamil);
  };

  return (
    <div className="about-wrapper">
      {/* Header */}
      <header className="about-header">
        <h2>{isTamil ? 'எங்களை பற்றி' : 'ABOUT US'}</h2>
      </header>

      {/* Main Content */}
      <div className="container py-5 text-light">
        <div className="row g-4 align-items-center justify-content-center">
          {/* Logo */}
          <div className="col-12 col-md-3 text-center">
            <img src={logo} alt="Logo" className="about-logo" />
          </div>

          {/* About Info */}
          <div className="col-12 col-md-8">
            <h3 className="fw-bold mb-3 about-highlight">
              Sri Sai Vignesh Electrical & Plumbing Works
            </h3>

            <p>
              {isTamil ? (
                <>
                  28+ வருடங்களுக்கு மேற்பட்ட அனுபவம் கொண்ட நாங்கள், வீடு, வணிக மற்றும்  குழாய் பணிகளில் நிபுணத்துவம் பெற்றவர்களாக இருக்கிறோம்.
                  வாடிக்கையாளர்களின் தேவைகளுக்கு ஏற்ப நம்பிக்கைக்குரிய, தரமான மற்றும் செலவுக்குறைவான சேவைகளை வழங்குகிறோம்.
                </>
              ) : (
                <>
                  With over <strong>28+ years of trusted experience</strong>, <strong>Sri Sai Vignesh Electrical & Plumbing Works</strong> is a leading service provider specializing in <strong>residential, commercial and plumbing solutions</strong>. We are committed to delivering high-quality, reliable, and cost-effective services, tailored to meet the unique needs of every client.
                </>
              )}
            </p>

            <p>{isTamil ? 'எங்கள் சேவைகள்:' : 'Our expertise includes:'}</p>
            <ul className="about-services">
              {isTamil ? (
                <>
                  <li>முழுமையான மின்சார வயரிங் மற்றும் நிறுவல்</li>
                  <li>குழாய் அமைப்பு, பழுது மற்றும் பராமரிப்பு</li>
                  <li>மோட்டார், பம்ப் மற்றும் போர்வெல் சேவைகள்</li>
                  <li>சுவிட்ச் போர்டு, விளக்கு மற்றும் சாதனங்கள் நிறுவல்</li>
                  <li>அவசர பழுதுபார்க்கும் சேவை மற்றும் வருடாந்த பராமரிப்பு ஒப்பந்தங்கள்</li>
                </>
              ) : (
                <>
                  <li>Complete <strong>electrical wiring and installation</strong></li>
                  <li><strong>Plumbing system setup</strong>, repair, and maintenance</li>
                  <li><strong>Motor, pump, and borewell services</strong></li>
                  <li><strong>Switchboard, lighting, and appliance installation</strong></li>
                  <li>Emergency repair and <strong>annual maintenance contracts (AMC)</strong></li>
                </>
              )}
            </ul>

            <p>
              {isTamil ? (
                <>
                  நாங்கள் திறமையான பணியாளர்கள், நேரத்தில் சேவை மற்றும் நம்பிக்கையின் அடிப்படையில் வாடிக்கையாளர்களுடன் நீண்ட கால உறவுகளை உருவாக்குவதில் பெருமைப்படுகிறோம்.
                </>
              ) : (
                <>
                  We take pride in our <strong>skilled workmanship, timely service</strong>, and long-standing client relationships built on <strong>trust and professionalism</strong>. Whether it’s a small home repair or a large-scale commercial project, we bring the same level of dedication and excellence to every job.
                </>
              )}
            </p>

            <div className="mt-4">
              <p><MdEmail className="me-2" /> srisaivigneshelectricalandplum@gmail.com</p>
              <p><FaPhoneAlt className="me-2" /> +91 9364201026</p>
            </div>

            <button className="btn btn-warning mt-4" onClick={handleTranslate}>
              {isTamil ? 'Convert to English' : 'தமிழில் மாற்றவும்'}
            </button>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="about-footer">
         <div className="d-flex flex-wrap justify-content-center gap-4 align-items-center">
                  <a href="https://www.instagram.com/sri_sai_vignesh_works?utm_source=qr&igsh=ZG55a2IzdGx4bWZm" target="_blank" rel="noopener noreferrer" className="text-white fs-4"><FaInstagram /></a>
                  <a href="mailto:srisaivigneshelectricalandplum@gmail.com" className="text-white fs-4"><MdEmail /></a>
                  <a href="https://wa.me/919364201026" target="_blank" rel="noopener noreferrer" className="text-white fs-4"><FaWhatsapp /></a>
                  <span className="fs-5"><FaPhoneAlt className="me-2" /> +91 9364201026</span>
                </div>
      </footer>
    </div>
  );
}
