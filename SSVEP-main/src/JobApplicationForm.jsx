import React, { useState, useRef } from 'react';
import './JobApplicationForm.css';
import { FaInstagram, FaWhatsapp, FaPhoneAlt } from 'react-icons/fa';
import { MdEmail } from 'react-icons/md';

function JobApplicationForm() {
  const [formData, setFormData] = useState({
    name: '',
    gender: '',
    qualification: '',
    contact: '',
    state: '',
    district: '',
    address: '',
    idProof: null,
    resume: null,
  });

  const idProofRef = useRef(null);
  const resumeRef = useRef(null);

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    setFormData({
      ...formData,
      [name]: files ? files[0] : value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const data = new FormData();
    data.append('name', formData.name);
    data.append('gender', formData.gender);
    data.append('qualification', formData.qualification);
    data.append('contact', formData.contact);
    data.append('state', formData.state);
    data.append('district', formData.district);
    data.append('address', formData.address);
    data.append('idProof', formData.idProof);
    data.append('resume', formData.resume);

    try {
      const response = await fetch('https://buisneesbackend-api-production-6f60.up.railway.app/api/apply', {
        method: 'POST',
        body: data
      });

      const result = await response.json();
      console.log('Server response:', result);

      if (response.ok) {
        alert('Application submitted successfully!');
        setFormData({
          name: '',
          gender: '',
          qualification: '',
          contact: '',
          state: '',
          district: '',
          address: '',
          idProof: null,
          resume: null,
        });

        // Reset file inputs
        if (idProofRef.current) idProofRef.current.value = '';
        if (resumeRef.current) resumeRef.current.value = '';
      } else {
        alert('Submission failed. Try again.');
      }
    } catch (error) {
      console.error(error);
      alert('An error occurred while submitting the form.');
    }
  };

  return (
    <>
      <div className="job-form-container">
        <h2>Job Application Form</h2>
        <form onSubmit={handleSubmit} encType="multipart/form-data">
          <div className="row mb-3">
            <div className="col-md-4 mb-3">
              <label htmlFor="name" className="form-label">Full Name</label>
              <input type="text" className="form-control" name="name" id="name" value={formData.name} required onChange={handleChange} />
            </div>
            <div className="col-md-4 mb-3">
              <label htmlFor="gender" className="form-label">Gender</label>
              <select className="form-control" name="gender" id="gender" value={formData.gender} required onChange={handleChange}>
                <option value="">Select</option>
                <option>Male</option>
                <option>Female</option>
                <option>Other</option>
              </select>
            </div>
            <div className="col-md-4 mb-3">
              <label htmlFor="qualification" className="form-label">Qualification</label>
              <input type="text" className="form-control" name="qualification" id="qualification" value={formData.qualification} required onChange={handleChange} />
            </div>
          </div>

          <div className="row mb-3">
            <div className="col-md-6 mb-3">
              <label htmlFor="contact" className="form-label">Contact Number</label>
              <input type="tel" className="form-control" name="contact" id="contact" value={formData.contact} required onChange={handleChange} />
            </div>
            <div className="col-md-3 mb-3">
              <label htmlFor="state" className="form-label">State</label>
              <input type="text" className="form-control" name="state" id="state" value={formData.state} required onChange={handleChange} />
            </div>
            <div className="col-md-3 mb-3">
              <label htmlFor="district" className="form-label">District</label>
              <input type="text" className="form-control" name="district" id="district" value={formData.district} required onChange={handleChange} />
            </div>
          </div>

          <div className="mb-3">
            <label htmlFor="address" className="form-label">Full Address</label>
            <textarea className="form-control" name="address" id="address" rows="3" value={formData.address} required onChange={handleChange}></textarea>
          </div>

          <div className="row mb-3">
            <div className="col-md-6 mb-3">
              <label htmlFor="idProof" className="form-label">ID Proof (PDF/Image)</label>
              <input
                type="file"
                className="form-control"
                name="idProof"
                id="idProof"
                accept=".pdf,.jpg,.png"
                required
                ref={idProofRef}
                onChange={handleChange}
              />
              {formData.idProof && <div className="file-preview">Selected: {formData.idProof.name}</div>}
            </div>
            <div className="col-md-6 mb-3">
              <label htmlFor="resume" className="form-label">Resume (PDF only)</label>
              <input
                type="file"
                className="form-control"
                name="resume"
                id="resume"
                accept=".pdf"
                required
                ref={resumeRef}
                onChange={handleChange}
              />
              {formData.resume && <div className="file-preview">Selected: {formData.resume.name}</div>}
            </div>
          </div>

          <div className="text-center">
            <button type="submit" className="btn btn-primary">Submit Application</button>
          </div>
        </form>
      </div>

      <footer className="dashboard-footer">
        <div className="d-flex flex-wrap justify-content-center gap-4 align-items-center">
          <a href="https://www.instagram.com/sri_sai_vignesh_works" target="_blank" rel="noopener noreferrer"><FaInstagram /></a>
          <a href="mailto:srisaivigneshelectricalandplum@gmail.com"><MdEmail /></a>
          <a href="https://wa.me/919364201026" target="_blank" rel="noopener noreferrer"><FaWhatsapp /></a>
          <span><FaPhoneAlt className="me-2" /> +91 9364201026</span>
        </div>
      </footer>
    </>
  );
}

export default JobApplicationForm;
