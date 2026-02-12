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
    <div className="container-fluid pb-4 mt-4 bg-oet-color">
      <div className="container">
        <div className="row">
          <div className="col-4">
            <img src={About} alt="" className="pt-5" />
          </div>
          <div className="col-4 d-flex flex-column align-items-center">
            <img src={About_two} alt="" />
            <h1 className="oet-about-title">
              Our Achievements
            </h1>
            <p className="oet-about-desp">
              Since its establishment, by the grace of Allah Almighty, New Century Educational System has achieved remarkable success in curricular, co-curricular, and non-curricular competitions—both indoors and outdoors.
            </p>
            <p className="oet-about-desp">
              New Century Educational System encourages and supports its students to participate in a wide range of programs to enhance their potential and develop their God-given talents. These opportunities help students face daily life challenges and prepare for successful personal and professional futures.
            </p>
            <p className="oet-about-desp">
              In addition, our students consistently achieve high positions in board examinations at the regional, provincial, national, and international levels. We have participated in and won awards through the following forums:
            </p>
            <li className="oet-specs-list">AFAQ Talent Awards</li>
            <li className="oet-specs-list">AFAQ Encyclopedia Quiz Competition</li>
            <li className="oet-specs-list">Federal Board Pakistan – Talent Awards</li>
            <li className="oet-specs-list">Character Foundation Completion Program - Award</li>
            <li className="oet-specs-list">Pakistan Naat council Completion Program - Award</li>
            <li className="oet-specs-list">Azad Kashmir Naat Council Competition Program - Award</li>
            <li className="oet-specs-list">Star Group Of College Hajira Talent Hunt - Award</li>
            <li className="oet-specs-list">Muhammadan Science College Talent Hunt Award</li>
          </div>
          <div className="col-4">
            <img src={About_one} alt="" className="pt-5" />
          </div>
        </div>
      </div>
    </div>
  );
};
