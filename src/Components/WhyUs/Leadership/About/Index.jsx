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
    <div className="container-fluid pb-4 mt-4  bg-lp-color">
      <div className="container">
        <div className="row">
          <div className="col-4">
            <img src={About} alt="" className="pt-5" />
          </div>
          <div className="col-4 d-flex flex-column align-items-center">
            <img src={About_two} alt="" />
            <h1 className="lp-about-title">
              Leadership Programs
            </h1>
            <p className="lp-about-desp">
              In addition to the rigor of our academic program, NCES's most distinguishing feature is our Leadership Development Program. Grounded in both emotional intelligence and human capital strategy, New Century Educational System's vision is to intentionally develop and educate the next generation of leaders for our world.
            </p>
            <p className="lp-about-desp">
              A successful leader is someone who inspires growth in themselves and others. This requires a high degree of emotional intelligence, including self-awareness, self-regulation, self-motivation, social awareness, and relationship skills. The Leadership Development Program at New Century Educational System helps students develop these abilities through reflection, study, and communication. By providing opportunities to practice these skills across the curriculum, we cultivate leadership qualities that enable students to positively impact the world.
            </p>
            <p className="lp-about-desp">
              The coming century will undoubtedly be defined by the success of our relationships and our ability to communicate effectively. New Century Educational System is committed to developing these essential skills and intentionally raising the next generation of leaders.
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
