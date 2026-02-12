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
    <div className="container-fluid pb-4 mt-4  bg-oet-color">
      <div className="container">
        <div className="row">
          <div className="col-4">
            <img src={About} alt="" className="pt-5" />
          </div>
          <div className="col-4 d-flex flex-column align-items-center">
            <img src={About_two} alt="" />
            <h1 className="oet-about-title">
            	Outdoor Educational Trips
            </h1>
            <p className="oet-about-desp">
              New Century Educational System provides students with opportunities to learn through outdoor education. Outdoor education programs may include residential or wilderness-based experiences where students participate in various adventurous activities such as hiking, climbing, canoeing, ropes courses, and group games. This approach is rooted in the philosophy and practices of experiential education and environmental education.
            </p>
            <p className="oet-about-desp">
              Outdoor education helps students to:
            </p>
            <li className="oet-specs-list">
              Learn how to overcome adversity
            </li>
            <li className="oet-specs-list">
              Enhance personal and social development
            </li>
            <li className="oet-specs-list">
              Develop a deeper relationship with nature
            </li>
            <p className="oet-about-desp">
              New Century Educational System organizes outdoor educational visits and field trips to promote students' physical and emotional well-being. These trips help students become healthier, happier, more confident, and courageous. Students enjoy these experiences because they are stress-free and involve engaging, hands-on activities.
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
