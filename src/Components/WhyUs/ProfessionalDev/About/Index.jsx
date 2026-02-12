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
    <div className="container-fluid pb-4 mt-4  bg-cpd-color">
      <div className="container">
        <div className="row">
          <div className="col-4">
            <img src={About} alt="" className="pt-5" />
          </div>
          <div className="col-4 d-flex flex-column align-items-center">
            <img src={About_two} alt="" />
            <h1 className="cpd-about-title">
              Continuous Professional Development
            </h1>
            <h3 className="cpd-specs-title">Teachers as Learners & Professionals</h3>
            <p className="cpd-about-desp">
              Teachers at New Century Educational System are actively engaged in continuous planning, training, and professional development. We hire trainers, consultants, and scholars to support teachers' growth in attitude, skills, and potential.
            </p>
            <h3 className="cpd-specs-title">Rigorous Curriculum and Lesson Planning</h3>
            <p className="cpd-about-desp">
              Teachers dedicate a significant amount of time to developing curriculum, lesson plans, and teaching-learning materials for their classes. When teachers are trained and empowered to plan effectively, they become more confident and clear about their teaching strategies. Individual and collaborative planning ensures that students receive high-quality learning experiences.
            </p>
            <h3 className="cpd-specs-title">Self-Development</h3>
            <p className="cpd-about-desp">
              Teachers at New Century Educational System participate in ongoing self-development activities such as reading books, reviewing articles, conducting research in study groups, and engaging in educational discussions on key topics related to teaching and learning.
            </p>
            <h3 className="cpd-specs-title">Learning from Experts</h3>
            <p className="cpd-about-desp">
              Continuous in-service training is provided by both in-house and external experts throughout the year to support teachers' professional growth. Practices such as fortnightly academic review meetings with the Academic Director and pre-implementation planning sessions among teachers help create a strong professional teaching-learning community.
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
