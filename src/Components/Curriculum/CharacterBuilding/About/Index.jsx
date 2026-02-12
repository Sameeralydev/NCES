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
    <div className="container-fluid pb-4 mt-4  bg-charb-color">
      <div className="container">
        <div className="row">
          <div className="col-4">
            <img src={About} alt="" className="pt-5" />
          </div>
          <div className="col-4 d-flex flex-column align-items-center">
            <img src={About_two} alt="" />
            <h1 className="charb-about-title">
            	Character Building
            </h1>
            <p className="charb-about-desp">
              Allah Almighty says in the Holy Qur'an: "I do not look at your bodies or faces, but I look at your hearts and deeds."
            </p>
            <p className="charb-about-desp">
              A good action without a sincere intention is not acceptable before Allah Almighty. The fundamental purpose of education is to purify the hearts and thoughts of human beings so that they may live their lives according to the will of Allah Almighty.
            </p>
            <p className="charb-about-desp">
              Living life to please ourselves or others is ultimately a great failure. True success is achieved by doing what pleases Allah Almighty and avoiding what He dislikes.
            </p>
            <p className="charb-about-desp">
              New Century Educational System believes in developing righteous Muslims who live their lives in accordance with Allah's will. Our character-building program is designed to achieve the following outcomes in our students:
            </p>
            <li className="charb-specs-list">
              True beliefs (Aqeedah)
            </li>
            <li className="charb-specs-list">
              Ibadah
            </li>
            <li className="charb-specs-list">
              Ethical dealings with others
            </li>
            <li className="charb-specs-list">
              Purity in economic conduct
            </li>
            <li className="charb-specs-list">
              Modesty (Sharm o Hayya)
            </li>
            <li className="charb-specs-list">
              Fear of Allah (Taqwa)
            </li>
            <li className="charb-specs-list">
              Patience and tolerance (Sabr)
            </li>
            <li className="charb-specs-list">
              Awareness of duties and rights
            </li>
            <li className="charb-specs-list">
              Thankfulness (Shukr)
            </li>
            <li className="charb-specs-list">
              Justice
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
