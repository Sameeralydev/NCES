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
    <div className="container-fluid pb-4 mt-4  bg-steam-color">
      <div className="container">
        <div className="row">
          <div className="col-4">
            <img src={About} alt="" className="pt-5" />
          </div>
          <div className="col-4 d-flex flex-column align-items-center">
            <img src={About_two} alt="" />
            <h1 className="steam-about-title">
            	STEAM <span>(Science, Technology, Engineering, Arts, Math)</span>
            </h1>
            <p className="steam-about-desp">
              STEAM education is an integrated, interdisciplinary approach to learning that provides students with hands-on and relevant learning experiences. STEM teaching goes beyond the mere transfer of knowledge; it actively engages students and equips them with critical thinking, problem-solving, creativity, and collaborative skills. Ultimately, it establishes strong connections between the school, the workplace, the community, and the global economy.
            </p>
            <p className="steam-about-desp">
              STEAM education also helps students understand and apply mathematical and scientific concepts, which form the foundation for success in higher education and future careers.
            </p>
            <p className="steam-about-desp">
              The curriculum at New Century Educational System includes STEAM education to ensure that our students are prepared to face the challenges of the modern world and represent Pakistan in the fields of science, engineering, and technology.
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
