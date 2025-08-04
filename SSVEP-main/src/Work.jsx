import React from "react";
import "./Work.css";
import { motion } from 'framer-motion';
import { FaInstagram, FaWhatsapp, FaPhoneAlt } from 'react-icons/fa';
import { MdEmail } from 'react-icons/md';
import work1 from './assets/work1.jpg';
import work2 from './assets/work2.jpg';
import work3 from './assets/work3.jpg';
import work4 from './assets/work4.jpg';
import work5 from './assets/work5.jpg';
import work6 from './assets/work6.jpg';
import work7 from './assets/work7.jpg';
import work8 from './assets/work8.jpg';
import work9 from './assets/work9.jpg';
import work10 from './assets/work10.jpg';
import work11 from './assets/work11.jpg';


const workPhotos = [
  { title: "Wiring and lighting", description: "Commercial Electrical Wiring and lighting setup", image: work1 },
  { title: "Pipe Line Fixing", description: "Plumbing System Installation", image: work2 },
  { title: "westen toilet", description: "plumbing work and toilet setup", image: work3 },
  { title: "Ceiling Light Setup", description: "Electrical Board Setup", image: work4 },
  { title: "LED Fitting", description: "LED Bulb and Tube Installation", image: work5 },
  { title: "Water Tank Plumbing", description: "Water Line Fitting for Storage Tanks", image: work6 },
  { title: "Main Board Wiring", description: "Panel Board Setup and Safety", image: work7 },
  { title: "Interior Wiring", description: "Household Interior Electrical Wiring", image: work8 },
  { title: "Ceiling Light Setup", description: "Ceiling and Mono-block Setup", image: work9 },
  { title: "Ceiling Light Setup", description: "False Ceiling Electrical Lights", image: work10 },
  { title: "Main Board Wiring", description: "Panel Board Setup and Safety", image: work11 }
];


const Works = () => {
  return (
    <>
    <div className="works-container container-fluid py-5 text-center">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
      >
        <h2 className="works-glow-title">𝕆𝕌ℝ 𝕎𝕆ℝ𝕂</h2>
        <div className="d-flex flex-wrap justify-content-center gap-4 px-3">
          {workPhotos.map((work, idx) => (
            <div key={idx} className="work-card">
              <img src={work.image} alt={work.title} className="work-image" />
            </div>
          ))}
        </div>
      </motion.div>

    </div>
    <footer className="dashboard-footer">
              <div className="d-flex flex-wrap justify-content-center gap-4 align-items-center">
                <a href="https://www.instagram.com/sri_sai_vignesh_works?utm_source=qr&igsh=ZG55a2IzdGx4bWZm" target="_blank" rel="noopener noreferrer" className="text-white fs-4"><FaInstagram /></a>
                <a href="mailto:srisaivigneshelectricalandplum@gmail.com" className="text-white fs-4"><MdEmail /></a>
                <a href="https://wa.me/919364201026" target="_blank" rel="noopener noreferrer" className="text-white fs-4"><FaWhatsapp /></a>
                <span className="fs-5"><FaPhoneAlt className="me-2" /> +91 9364201026</span>
              </div>
          </footer>
    </>
  );
};

export default Works;
