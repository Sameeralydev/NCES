import React, { useEffect } from "react";
import "./About.css";
import About from "../../../assets/images/facilities/about.png";
import About_one from "../../../assets/images/facilities/about-one.png";
import About_two from "../../../assets/images/facilities/about-two.png";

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
    <div className="container-fluid p-0 mt-4 bg-fac-color">
      <div className="container">
        <div className="row">
          <div className="col-4">
            <img src={About} alt="" className="pt-5" />
          </div>
          <div className=" d-flex flex-column align-items-center">
            <img src={About_two} alt="" />
            <h1 className="fac-about-title1">
              Our Philosophy, Vision, Mission and Core Values
            </h1>
           
            <h2 className="fac-about-title">
              Our Vision
            </h2>
            <ul className="fac-about-list">
              <li>To inspire a passion for excellence</li>
              <li>To nurture the curiosity, creativity, and imagination in every child.</li>
              <li>To awaken the human spirit and potential of each learner.</li>
              <li>To foster a lifelong love for learning and exploration.</li>
            </ul>

            <h2 className="fac-about-title">
              Our Mission
            </h2>
            <p className="fac-about-desp">
              We strive to improve children's education through research-based practices and innovative teaching methods. We ensure high academic and administrative standards by continuously guiding and sporting our stakeholders through teamwork and collaboration. We embrace modern technologies to meet current educational demands and the challenges of the future. We provide students with a creative, healthy, safe, and innovative learning environment grounded in universal values and ethical principles.
            </p>

            <h2 className="fac-about-title">
              Our Core Values
            </h2>
            <p className="fac-about-desp">
              We believe that every child is capable, valuable, and unique. Our children will leave us with excellent skills of independence, an ability to engage in meaningful activities and worthwhile knowledge that they are capable, loveable and valuable members of the community. Our next generation shall have all the competencies to compete in the challenges of the world through their worthwhile and charming personality.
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
