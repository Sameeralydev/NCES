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
    <div className="container-fluid pb-4 mt-4  bg-qos-color">
      <div className="container">
        <div className="row">
          <div className="col-4">
            <img src={About} alt="" className="pt-5" />
          </div>
          <div className="col-4 d-flex flex-column align-items-center">
            <img src={About_two} alt="" />
            <h1 className="qos-about-title">
            	Nazra/Feham-ul-Quran, Seerat As Syllabus
            </h1>
            <p className="qos-about-desp">
              <strong>Nazra/Feham-ul-Quran:</strong> New Century Educational System places great importance on understanding the Holy Qur'an. We want our students to live their lives according to the commands of Allah and to clearly distinguish between right and wrong, so they may follow the straight path. Therefore, understanding the Qur'an is essential for leading a successful life both in this world and the hereafter. Without a proper understanding of Allah's final revelation, students may remain unaware of many essential truths they need to know.
            </p>
            <p className="qos-about-desp">
              Seerat-e-Mustafa (PBUH) is also a compulsory component of the curriculum at New Century Educational System. Allah Almighty says that the Holy Prophet (PBUH) is the best role model for humanity. Without teaching Seerat, we cannot achieve our goal of promoting Islamic values within the community.
            </p>
            <p className="qos-about-desp">
              By the grace of Allah, New Century Educational System has included Qur'an o Seerat as a compulsory subject taught daily. In this regard, an international-level organization continuously supports us through research and development as well as staff training.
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
