import 'bootstrap/dist/css/bootstrap.min.css';
import { FaInstagram, FaWhatsapp, FaPhoneAlt } from 'react-icons/fa';
import { MdEmail } from 'react-icons/md';
import logo from './assets/logo.jpg';
import './Dashboard.css'; // We'll create this custom CSS file
import { useNavigate } from 'react-router-dom';

export default function Dashboard() {

  const navigate = useNavigate();

    const handleClick = () => {
    navigate('/jobapplicationform'); // 👈 Navigate on button click
  };

  const handleBubbleClick = (text) => {
    const route = `/${text.toLowerCase()}`; // Convert to lowercase route (e.g., /about)
    navigate(route);
  };

  return (
    <div className="dashboard-container">
      {/* Header */}
      <header className="dashboard-header">
        <h2>WELCOME TO OUR SITE</h2>
      </header>

      {/* Main Content */}
      <div className="container-fluid flex-grow-1 py-5">
        <div className="row g-4 align-items-center justify-content-center">

          {/* Logo */}
          <div className="col-12 col-md-3 text-center">
            <img src={logo} alt="Logo" className="dashboard-logo" />
          </div>

          {/* Info */}
          <div className="col-12 col-md-6 text-center text-light">
            <h3 className="fw-bold mb-3 text-glow">Sri Sai Vignesh Electrical & Plumbing Works</h3>
            <p><MdEmail className="me-2" /> srisaivigneshelectricalandplum@gmail.com</p>
            <p>Experience: 28+ Years</p>
            <p><FaPhoneAlt className="me-2" /> +91 9364201026</p>
           <button className="apply-button" onClick={handleClick}>APPLY HERE FOR JOB</button>
          </div>

          {/* Bubbles */}
           <div className="col-12 col-md-3 d-flex flex-md-column flex-wrap justify-content-center align-items-center gap-3">
            {['About', 'Works', 'Contact', 'Reviews'].map((text, i) => (
      <div
        key={i}
        className="nav-bubble"
        onClick={() => handleBubbleClick(text)}
        style={{ cursor: 'pointer' }} // Optional: adds pointer on hover
      >
        {text}
      </div>
    ))}
  </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="dashboard-footer">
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
