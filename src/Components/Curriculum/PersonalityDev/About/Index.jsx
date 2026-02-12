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
    <div className="container-fluid pb-4 mt-4  bg-pd-color">
      <div className="container">
        <div className="row">
          <div className="col-4">
            <img src={About} alt="" className="pt-5" />
          </div>
          <div className="col-4 d-flex flex-column align-items-center">
            <img src={About_two} alt="" />
            <h1 className="pd-about-title">
            	Personality Development
            </h1>
            <p className="pd-about-desp">
              The holy prophet Hazrat Muhammad (PBUH) said: "I guarantee to be provided with a palace in the high portion of paradise for those who develop their AKHLAQ as better. (Abu-Dawood)
            </p>
            <p className="pd-about-desp">
              The basic purpose of education is to reshape individuals as a good human being who may serve humanity in civilized manners. A truly educated person is like a lamp which burns itself but provides light to others and like a rose that spends its life on the thrones but benefits others with a sweet scent. New Century Educational System aims to produce such good human beings who might change the history of this world through their exemplary traits of personality.
            </p>
            <p className="pd-about-desp">
              New Century Educational System is striving for personality development as a core part of the curriculum in the following areas:
            </p>
            <li className="pd-specs-list">
              Cleanliness
            </li>
            <li className="pd-specs-list">
              Dressing Manners
            </li>
            <li className="pd-specs-list">
              Respect to Others
            </li>
            <li className="pd-specs-list">
              Table Manners
            </li>
            <li className="pd-specs-list">
              Punctuality
            </li>
            <li className="pd-specs-list">
              Obedience
            </li>
            <li className="pd-specs-list">
              Truthfulness
            </li>
            <li className="pd-specs-list">
              Honesty
            </li>
            <li className="pd-specs-list">
              Self-Discipline
            </li>
            <li className="pd-specs-list">
              Commitment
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
