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
    <div className="container-fluid pb-4 mt-4  bg-talenthunt-color">
      <div className="container">
        <div className="row">
          <div className="col-4">
            <img src={About} alt="" className="pt-5" />
          </div>
          <div className="col-4 d-flex flex-column align-items-center">
            <img src={About_two} alt="" />
            <h1 className="talenthunt-about-title">
              Intellectual Development: Creative Mind Competition
            </h1>
            <p className="talenthunt-about-desp">
              The purpose of school should be to develop bits of intelligence and to help people reach vocational and vocational goals appropriate to their particular spectrum of intelligence. People who are helped to do so, I believe, feel more engaged and competent and therefore more inclined to serve society in a constructive way (Howard Gardner).
            </p>
            <p className="talenthunt-about-desp">
              Each child has unique talents, interests, and intelligence. Dr. Howard Gardner proposed the theory of Multiple Intelligences, identifying eight different types of intelligence that every individual possesses in varying degrees. This means that all children have deep potential and natural talents in certain areas. They require the right environment, guidance, and exposure to explore and enhance these talents.
            </p>
            <h3 className="talenthunt-specs-title">Program Objectives</h3>
            <li className="talenthunt-specs-list">
              To enable children to explore and enhance their multiple intelligences
            </li>
            <li className="talenthunt-specs-list">
              To identify and develop children's strengths, interests, and talents
            </li>
            <h3 className="talenthunt-specs-title">Creative Mind Competition at New Century Educational System</h3>
            <p className="talenthunt-about-desp">
              New Century Educational System has developed a Creative Mind Competition to identify and nurture students' abilities. The program goes beyond age or grade-level expectations by providing challenges that are aligned with each learner's interests and readiness.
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
