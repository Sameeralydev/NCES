import React, { useEffect } from "react";
import "./About.css";
import About from "../../../../assets/images/facilities/about.png";
import About_one from "../../../../assets/images/facilities/about-one.png";
import About_two from "../../../../assets/images/facilities/about-two.png";
import { Curdata } from "../../../../Data/pro";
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
    <div className="container-fluid pb-4 mt-4  bg-cc-color">
      <div className="container">
        <div className="row">
          <div className="col-4">
            <img src={About} alt="" className="pt-5" />
          </div>
          <div className="col-4 d-flex flex-column align-items-center">
            <img src={About_two} alt="" />
            <h1 className="cc-about-title">
              Career Counseling & Child Psychology
            </h1>
            <p className="cc-about-desp">
              Career Counseling is a process that focuses on helping one understand one's self, as well as work trends so that one can make an informed decision about career and education. Career counselling helps manage a diverse range of problems such as low concentration levels poor time management, trust issues with family to non-agreement between parents and children on which career to choose.
            </p>
            <p className="cc-about-desp">
              New Century Educational System has a membership with Brain Top Technologies (Pvt.) Ltd. Islamabad which is the only company serving with DMIT (Dermatoglyphics Multiple Intelligence Test) technology in Pakistan for the sake of authentic career counseling.
            </p>
            <p className="cc-about-desp">
              The Dermatoglyphics Multiple Intelligence test is a truly scientific study of fingerprint patterns. This will help in understanding a great individual's potential & personality Type. Dermatoglyphics Multiple Intelligence Test (DMIT) is based on understanding from Neuroscience, Genetics, Dermatoglyphics, Psychology and Embryology.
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
