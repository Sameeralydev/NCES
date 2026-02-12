import React, { useEffect } from "react";
import "./About.css";
import About from "../../../../assets/images/facilities/about.png";
import About_one from "../../../../assets/images/facilities/about-one.png";
import About_two from "../../../../assets/images/facilities/about-two.png";
import AOS from "aos";
import "aos/dist/aos.css";

export const AboutSection = () => {
  useEffect(() => {
    AOS.init({
      offset: 300,
      duration: 1000,
    });
  }, []);

  return (
    <div className="container-fluid pb-4 mt-4 bg-oet-color">
      <div className="container">
        <div className="row">
          <div className="col-4">
            <img src={About} alt="" className="pt-5" />
          </div>
          <div className="col-4 d-flex flex-column align-items-center">
            <img src={About_two} alt="" />
            <h1 className="oet-about-title">
              Events & Celebrations
            </h1>
            <p className="oet-about-desp">
              Career counseling is a process that helps individuals understand themselves as well as current work trends so they can make informed decisions about their career and education. It also helps address a range of challenges, such as low concentration, poor time management, family trust issues, and disagreements between parents and children regarding career choices.
            </p>
            <p className="oet-about-desp">
              New Century Educational System is affiliated with Brain Top Technologies (Pvt.) Ltd., Islamabad, which is the only company in Pakistan offering DMIT (Dermatoglyphics Multiple Intelligence Test) technology for authentic career counseling.
            </p>
            <p className="oet-about-desp">
              The Dermatoglyphics Multiple Intelligence Test is a scientific study of fingerprint patterns. It helps in understanding an individual's potential and personality type. DMIT is based on research and principles from neuroscience, genetics, dermatoglyphics, psychology, and embryology.
            </p>
          </div>
          <div className="col-4">
            <img src={About_one} alt="" className="pt-5" />
          </div>
        </div>
      </div>
    </div>
  );
};
