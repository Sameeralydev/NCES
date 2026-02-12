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
    <div className="container-fluid pb-4 mt-4  bg-phydev-color">
      <div className="container">
        <div className="row">
          <div className="col-4">
            <img src={About} alt="" className="pt-5" />
          </div>
          <div className="col-4 d-flex flex-column align-items-center">
            <img src={About_two} alt="" />
            <h1 className="phydev-about-title">
            	Physical Development: Sports
            </h1>
            <p className="phydev-about-desp">
              New Century Educational System believes that "a healthy body supports a healthy mind."
            </p>
            <p className="phydev-about-desp">
              Academic learning and sports education are complementary to each other. Sports and physical education are fundamental to the early development of children and youth. The skills learned through play, physical education, and sports contribute significantly to the holistic development of young people. Through participation in sports, children learn key values such as honesty, teamwork, fair play, respect for themselves and others, and adherence to rules and regulations.
            </p>
            <p className="phydev-about-desp">
              New Century Educational System provides a platform for students to learn how to handle competition and how to cope with both winning and losing. These experiences highlight the positive impact of physical education and sports on a child's social and moral development, in addition to their physical skills and abilities.
            </p>
            <p className="phydev-about-desp">
              There is substantial evidence that demonstrates the positive effects of sports and exercise on physical health, growth, and development. Research indicates that physical activity also promotes brain development in children and enhances their academic performance.
            </p>
            <li className="phydev-specs-list">
              Football
            </li>
            <li className="phydev-specs-list">
              Cricket
            </li>
            <li className="phydev-specs-list">
              Basketball
            </li>
            <li className="phydev-specs-list">
              Volleyball
            </li>
            <li className="phydev-specs-list">
              Badminton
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
