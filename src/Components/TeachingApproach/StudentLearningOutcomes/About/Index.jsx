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
              Student Learning Outcomes-Focused Teaching Methodology
            </h1>
            <h2 className="oet-about-title" style={{fontSize: '1.3rem', marginTop: '20px'}}>
              Inquiry-based teaching methodology
            </h2>
            <p className="oet-about-desp" style={{fontStyle: 'italic'}}>
              Where do butterflies come from? Where does the sun go at night?
              Why does it get dark quickly in the winter?
              How do you make a flashlight light?
            </p>
            <p className="oet-about-desp">
              Children raise such questions all the time.
              They are naturally gifted with a sense of Wonder and Curiosity.
              Inquiry-based learning is teaching by linking to children's natural curiosity.
            </p>
            <p className="oet-about-desp">
              Inquiry Learning is an approach to learning that
              "Utilizes discovery and scientific thinking processes to explore and Learn knowledge and skills."
            </p>
            <p className="oet-about-desp">
              Our traditional educational system often discourages the natural process of inquiry. It tends to focus on mastery of content and knowledge, encouraging students to listen, memorize, and repeat the expected answers rather than asking questions. In this model, the teacher acts as the primary information provider while students remain passive recipients, absorbing an overload of facts.
            </p>
            <p className="oet-about-desp">
              At New Century Educational System, we implement Inquiry-Based Learning, where students actively participate in the construction of knowledge. There is greater emphasis on "how we come to know" rather than merely "what we know." Effective inquiry is more than simply asking questions; it involves a complex process in which students transform information and data into meaningful and useful knowledge.
            </p>
            <p className="oet-about-desp">
              Through this approach, students develop:
            </p>
            <li className="oet-specs-list">In-depth understanding</li>
            <li className="oet-specs-list">21st-century skills</li>
            <li className="oet-specs-list">Strong motivation to learn</li>
          </div>
          <div className="col-4">
            <img src={About_one} alt="" className="pt-5" />
          </div>
        </div>
      </div>
    </div>
  );
};
