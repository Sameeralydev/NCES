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
              Activity-Based Learning Environment
            </h1>
            <p className="oet-about-desp">
              To succeed academically, children need more than academic training—they also require guidance to develop social, emotional, and leadership competencies, collectively known as Emotional Intelligence (EQ).
            </p>
            <p className="oet-about-desp">
              At New Century Educational System, we help children build essential life skills and a sense of responsibility, including:
            </p>
            <li className="oet-specs-list">Achievement motivation</li>
            <li className="oet-specs-list">Decision-making</li>
            <li className="oet-specs-list">Problem-solving</li>
            <li className="oet-specs-list">Critical thinking</li>
            <li className="oet-specs-list">Communication</li>
            <li className="oet-specs-list">Coping with emotions</li>
            <li className="oet-specs-list">Taking action towards sustainability</li>
            <p className="oet-about-desp">
              In addition to these skills, the program supports the development of self-awareness, reflectiveness, and mindfulness in children's thoughts and actions. Spiritual development is considered as important as academic growth.
            </p>
            <p className="oet-about-desp">
              A variety of strategies are employed to promote introspection and learning, including exercises, case studies, discussions, games, videos and films, storytelling, role-plays, and reflective activities.
            </p>
            <h2 className="oet-about-title" style={{fontSize: '1.5rem', marginTop: '20px'}}>
              Program Objectives
            </h2>
            <li className="oet-specs-list">To facilitate strong social, emotional, life skills and spiritual development in children.</li>
            <li className="oet-specs-list">WHO AM I? - Developing the Mind, body and spirit</li>
            <li className="oet-specs-list">WHY AM I HERE? - Life skills development and Achievement motivation</li>
            <li className="oet-specs-list">WHERE AM I? - Educating for sustainability & social equity</li>
          </div>
          <div className="col-4">
            <img src={About_one} alt="" className="pt-5" />
          </div>
        </div>
      </div>
    </div>
  );
};
