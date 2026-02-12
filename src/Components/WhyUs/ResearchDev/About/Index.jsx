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
    <div className="container-fluid pb-4 mt-4  bg-rd-color">
      <div className="container">
        <div className="row">
          <div className="col-4">
            <img src={About} alt="" className="pt-5" />
          </div>
          <div className="col-4 d-flex flex-column align-items-center">
            <img src={About_two} alt="" />
            <h1 className="rd-about-title">
              Research & Development Department
            </h1>
            <p className="rd-about-desp">
              Research and Development (R&D) is one of the major functional areas of New Century Educational System. It plays a crucial role in identifying the school's strengths and weaknesses through systematic evaluation and analysis. While some educational institutions do not engage in R&D activities, New Century Educational System recognizes that its continued growth and success depend on effective research and development.
            </p>
            <p className="rd-about-desp">
              When a school formulates and implements new educational strategies or programs, it requires strong research and development support. R&D helps us introduce innovative ideas and initiatives that benefit the school and the wider community.
            </p>
            <h3 className="rd-specs-title">Aims of the Research and Development Department</h3>
            <p className="rd-about-desp">
              New Century Educational System aims to achieve the following through its Research and Development Department:
            </p>
            <li className="rd-specs-list">
              Develop an effective school curriculum
            </li>
            <li className="rd-specs-list">
              Improve the quality of education
            </li>
            <li className="rd-specs-list">
              Enhance teaching strategies to achieve productive educational outcomes
            </li>
            <li className="rd-specs-list">
              Improve academic planning and lesson planning
            </li>
            <li className="rd-specs-list">
              Develop strategies to strengthen teacher–student interaction
            </li>
            <li className="rd-specs-list">
              Design training programs for teachers and parents
            </li>
            <li className="rd-specs-list">
              Develop a quality management system for the school
            </li>
            <li className="rd-specs-list">
              Develop a performance management system to evaluate school performance effectively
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
