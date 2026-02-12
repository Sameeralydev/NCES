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
              Pre-Schooling
            </h1>
            <p className="mon-about-desp">
              The first six years of life are a critical period for establishing the foundations of learning. The preschool years are often considered the most important stage in a child's educational development.
            </p>
            <p className="mon-about-desp">
              Preschool education is now regarded not merely as beneficial, but as essential for a child's scholastic success. At preschool, children are introduced to numbers, letters, and shapes; more importantly, they learn how to socialize—how to get along with other children, share, cooperate, and actively participate in group activities.
            </p>
            <p className="mon-about-desp">
              Preschool education at New Century Educational System provides children with the opportunity to develop a lifelong love of learning. Through the use of age-appropriate materials and clearly defined objectives, children practice essential skills, build a strong foundation for advanced learning, and, most importantly, discover that learning is enjoyable. Motivation to learn is a key factor in long-term academic success.
            </p>

            <h3 className="mon-specs-title">Aims of Pre-School at New Century Educational System</h3>
            <p className="mon-specs-head">
              Pre-School at New Century Educational System aims to:
            </p>
            <li className="mon-specs-list">
              Promote an environment that is fun, healthy, safe, secure, and welcoming
            </li>
            <li className="mon-specs-list">
              Provide high-quality care and education for children below statutory school age
            </li>
            <li className="mon-specs-list">
              Support physical development (gross and fine motor skills), along with cognitive, social, emotional, and language development, as outlined by Early Childhood Education (ECE) experts
            </li>
            <li className="mon-specs-list">
              Help children make a smooth and confident transition from home to pre-school, and from pre-school to formal schooling
            </li>
            <li className="mon-specs-list">
              Encourage understanding, empathy, and kindness toward others
            </li>
            <li className="mon-specs-list">
              Nurture self-confidence and self-esteem, while encouraging independence
            </li>
            <li className="mon-specs-list">
              Provide an inclusive environment that ensures equal opportunities for all children
            </li>
            <li className="mon-specs-list">
              Offer children and parents/caregivers access to Early Learning Goals, with regular assessment of developmental progress
            </li>
            <li className="mon-specs-list">
              Work in partnership with parents, building strong and supportive relationships
            </li>
            <li className="mon-specs-list">
              Maintain happy, enthusiastic, and motivated staff through encouragement, professional support, and regular appraisal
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
