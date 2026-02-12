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
    <div className="container-fluid pb-4 mt-4  bg-tc-color">
      <div className="container">
        <div className="row">
          <div className="col-4">
            <img src={About} alt="" className="pt-5" />
          </div>
          <div className="col-4 d-flex flex-column align-items-center">
            <img src={About_two} alt="" />
            <h1 className="tc-about-title">
              Training And Consultancy Programs
            </h1>
            <p className="tc-about-desp">
              New Century Educational System believes in utilizing the best talent to contribute effectively towards achieving our vision. To ensure continuous professional development and maintain high-quality education, we engage the best training and consultancy programs and professionals available in the educational market.
            </p>
            <p className="tc-about-desp">
              Several well-known educational organizations in Pakistan are proud members of New Century Educational System. A team of educational experts, trainers, and consultants visits regularly as well as occasionally to provide practical guidance and ensure effective implementation of best practices at New Century Educational System.
            </p>
            <p className="tc-about-desp">
              The following organizations are members of New Century Educational System, supporting our quality of education, quality management systems, and personality and character development programs:
            </p>
            <li className="tc-specs-list">
              NIRE- National Institute of Research And Education
            </li>
            <li className="tc-specs-list">
              NCE – Islamabad
            </li>
            <li className="tc-specs-list">
              Association for Academic Quality (AFAQ)
            </li>
            <li className="tc-specs-list">
              Character Education Foundation – Pakistan
            </li>
            <li className="tc-specs-list">
              TRICON Education – Lahore
            </li>
            <li className="tc-specs-list">
              Brain Top Technologies – Islamabad
            </li>
            <li className="tc-specs-list">
              M.I Creations
            </li>
            <li className="tc-specs-list">
              T&T Solutions
            </li>
            <li className="tc-specs-list">
              DIL (Development in Literacy)
            </li>
            <li className="tc-specs-list">
              NAJIA Publisher Karachi
            </li>
            <li className="tc-specs-list">
              Montessori Council Islamabad
            </li>
          </div>
          <div className="col-4">
            <img src={About_one} alt="" className="pt-5" />
          </div>
        </div>
      </div>
    </div>
  );
};
