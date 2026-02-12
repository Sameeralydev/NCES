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
    <div className="container-fluid pb-4 mt-4  bg-socialdev-color">
      <div className="container">
        <div className="row">
          <div className="col-4">
            <img src={About} alt="" className="pt-5" />
          </div>
          <div className="col-4 d-flex flex-column align-items-center">
            <img src={About_two} alt="" />
            <h1 className="socialdev-about-title">
              Social & Emotional Development
            </h1>
            <p className="socialdev-about-desp">
              Social and emotional development refers to the gradual change in children's ability to react to and interact with their social environment. This development is complex and involves many areas of growth. New Century Educational System focuses on the following social and emotional developmental milestones:
            </p>
            <li className="socialdev-specs-list">
              <strong>Temperament:</strong> The way a young child behaves and responds to different situations, caregivers, and strangers.
            </li>
            <li className="socialdev-specs-list">
              <strong>Attachment:</strong> The emotional bond between a child and their caregiver.
            </li>
            <li className="socialdev-specs-list">
              <strong>Social skills (social competence):</strong> The ability to interact and get along with others.
            </li>
            <li className="socialdev-specs-list">
              <strong>Emotion regulation:</strong> The ability of a child to manage and control emotions and reactions to the environment.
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
