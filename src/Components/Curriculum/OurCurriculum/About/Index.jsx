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
    <div className="container-fluid pb-4 mt-4  bg-mon-color">
      <div className="container">
        <div className="row">
          <div className="col-4">
            <img src={About} alt="" className="pt-5" />
          </div>
          <div className="col-4 d-flex flex-column align-items-center">
            <img src={About_two} alt="" />
            <h1 className="mon-about-title">
              Our Curriculum
            </h1>
            <p className="mon-about-desp">
              The academic curriculum at New Century Educational System is designed in accordance with students' developmental levels across the cognitive, affective, and psychomotor domains, taking into consideration their age and individual learning needs. To complement and reinforce academic learning, a wide range of co-curricular activities is integrated into the curriculum.
            </p>
            
            <h3 className="mon-specs-title">Objectives of Co-Curricular Activities</h3>
            <p className="mon-specs-head">
              The co-curricular program at New Century Educational System aims to:
            </p>
            <li className="mon-specs-list">
              Develop Akhlaq (moral values) and self-discipline
            </li>
            <li className="mon-specs-list">
              Foster leadership qualities and social awareness
            </li>
            <li className="mon-specs-list">
              Promote excellence in knowledge and learning
            </li>

            <h3 className="mon-specs-title">Curriculum Offered at New Century Educational System</h3>
            <li className="mon-specs-list">
              World-class Early Childhood Education (ECE) guidelines
            </li>
            <li className="mon-specs-list">
              Language development in Urdu, English, and Arabic
            </li>
            <li className="mon-specs-list">
              Mathematics: Problem-solving through effective numeracy strategies
            </li>
            <li className="mon-specs-list">
              Exploration of the world through Science and the Signs of Allah
            </li>
            <li className="mon-specs-list">
              Digital Education through smart technology
            </li>
            <li className="mon-specs-list">
              Arts and Crafts to enhance creativity and right-brain development
            </li>
            <li className="mon-specs-list">
              Teaching and application of daily life Duas
            </li>
            <li className="mon-specs-list">
              Islamic Studies: Akhlaq, Seerah, Fiqh, Tauheed, and Aqeedah
            </li>
            <li className="mon-specs-list">
              Understanding of the Holy Quran and Hadith
            </li>
            <li className="mon-specs-list">
              Young Genius Computer Pioneer Program
            </li>
            <li className="mon-specs-list">
              Social Studies and environmental awareness
            </li>
            <li className="mon-specs-list">
              Multi-path and multi-dimensional learning approaches, including multiple intelligences, cross-curricular integration, and whole-brain learning techniques
            </li>
            <li className="mon-specs-list">
              Accelerated learning strategies
            </li>
            <li className="mon-specs-list">
              Creative Writing
            </li>
            <li className="mon-specs-list">
              Critical Thinking skills development
            </li>
            <li className="mon-specs-list">
              Physical Development through sports, outdoor educational trips, martial arts
            </li>
            <li className="mon-specs-list">
              Creative Minds Programs through various competitions
            </li>
            <li className="mon-specs-list">
              Encouraging a love for reading through well-equipped and up-to-date libraries
            </li>
            <li className="mon-specs-list">
              Development of universal life skills, including debating, recitation, calligraphy, model making, and leadership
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
