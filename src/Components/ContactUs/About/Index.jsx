import React, { useEffect } from "react";
import "./About.css";
import About from "../../../assets/images/facilities/about.png";
import About_one from "../../../assets/images/facilities/about-one.png";
import About_two from "../../../assets/images/facilities/about-two.png";
import { FaPhoneAlt } from "react-icons/fa";
import { MdEmail } from "react-icons/md";
import { FaBuilding } from "react-icons/fa";

export const ContactSection = () => {
  return (
    <div className="contact-wrapper container-fluid p-0 mt-5">
      <div className="contact-container">

        {/* LEFT SIDE TEXT */}
        <div className="contact-info">
          <h3 className="contact-title">
            <FaBuilding className="icon-orange" /> Head Office
          </h3>

          <h2 className="office-name">NCS (HEAD OFFICE)</h2>

          <p className="office-address">
            BYPASS HAJIRA CITY – AZAD JAMMU & KASHMIR   </p>
          <div className="phone-row">
            <FaPhoneAlt className="phone-icon" />
            <span>0092 349 8900099</span>
            <span>0092 345 5497577</span>
            <span>05824 462155</span>
          </div>

          <div className="email-row">
            <MdEmail className="email-icon" />
            <span>info@nces.edu.pk</span>
          </div>
        </div>

        {/* RIGHT SIDE GOOGLE MAP */}
        <div className="contact-map">
          <iframe
            title="RILLS Map"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3320.19232627058!2d74.2005!3d32.1694!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x391eead20ac42f1b%3A0x56e96365e6a85ee8!2sRILLS%20SCHOOL!5e0!3m2!1sen!2s!4v1700000000"
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>

      </div>

      {/* LEADERSHIP SECTION */}
      <div className="leadership-section">
        <h2 className="leadership-heading">Our Leadership Team</h2>
        <div className="leadership-grid">
          <div className="leader-card">
            <h3>Sohail Akhtar</h3>
            <p className="designation">Executive Director</p>
            <p className="phone"><FaPhoneAlt /> 0092 345 5497577</p>
            <p className="email"><MdEmail /> director@nces.edu.pk</p>
          </div>

          <div className="leader-card">
            <h3>Mrs. Ghazala Akhtar</h3>
            <p className="designation">Director Academics & Support</p>
            <p className="phone"><FaPhoneAlt /> 0092 349 8900099</p>
            <p className="email"><MdEmail /> academics@nces.edu.pk</p>
          </div>

          <div className="leader-card">
            <h3>Mrs. Sanam Akhtar</h3>
            <p className="designation">Director Planning</p>
            <p className="phone"><FaPhoneAlt /> 0092 349 8900099</p>
            <p className="email"><MdEmail /> academics@nces.edu.pk</p>
          </div>

          <div className="leader-card">
            <h3>Khadim Ali Shahzad</h3>
            <p className="designation">Director Franchise Network & Quality Assurance</p>
            <p className="phone"><FaPhoneAlt /> 0092 321 110885</p>
            <p className="email"><MdEmail /> franchise@nces.edu.pk</p>
          </div>

          <div className="leader-card">
            <h3>Mrs. Rabia Khurshid</h3>
            <p className="designation">Director of Research & Development</p>
            <p className="phone"><FaPhoneAlt /> 0092 349 8900099</p>
            <p className="email"><MdEmail /> research@nces.edu.pk</p>
          </div>

          <div className="leader-card">
            <h3>Mrs. Maria Khan</h3>
            <p className="designation">Administrator and HRM Manager</p>
            <p className="phone"><FaPhoneAlt /> 0092 349 8900099</p>
            <p className="email"><MdEmail /> research@nces.edu.pk</p>
          </div>

          <div className="leader-card">
            <h3>Mrs. Huma Maqsood</h3>
            <p className="designation">Junior school Coordinator</p>
            <p className="phone"><FaPhoneAlt /> 0092 349 8900099</p>
            <p className="email"><MdEmail /> research@nces.edu.pk</p>
          </div>

          <div className="leader-card">
            <h3>Mrs. Sobia Ali</h3>
            <p className="designation">Senior school Coordinator</p>
            <p className="phone"><FaPhoneAlt /> 0092 349 8900099</p>
            <p className="email"><MdEmail /> research@nces.edu.pk</p>
          </div>

          <div className="leader-card">
            <h3>Mr. Naseeb-ul-Haseen</h3>
            <p className="designation">Director IT & Digital Education</p>
            <p className="phone"><FaPhoneAlt /> 0092 349 8900099</p>
            <p className="email"><MdEmail /> technology@nces.edu.pk</p>
          </div>
        </div>
      </div>

    </div>
  );
};
