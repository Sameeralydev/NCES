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
    <div className="container-fluid pb-4 mt-4  bg-dgedu-color">
      <div className="container">
        <div className="row">
          <div className="col-4">
            <img src={About} alt="" className="pt-5" />
          </div>
          <div className="col-4 d-flex flex-column align-items-center">
            <img src={About_two} alt="" />
            <h1 className="dgedu-about-title">
              Digital Education
            </h1>
            <p className="dgedu-about-desp">
              Digital education refers to the innovative use of digital tools and technologies in teaching and learning and is often described as Technology-Enhanced Learning (TEL) or e-learning. The integration of digital technologies enables educators to design engaging and interactive learning experiences, which may be delivered through blended or fully online courses and programs.
            </p>
            
            <p className="dgedu-about-desp">
              New Century Educational System is fully aware of the demands of 21st-century education and is well prepared to meet them. We are continuously motivated to adopt innovative ideas and best practices to fulfill the evolving requirements of modern education.
            </p>
            
            <p className="dgedu-about-desp">
              New Century Educational System has successfully introduced Smart Board technology in its school classrooms. Furthermore, the school plans to extend this technology across all campus, ensuring an enriched and technology-driven learning environment for every student.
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
