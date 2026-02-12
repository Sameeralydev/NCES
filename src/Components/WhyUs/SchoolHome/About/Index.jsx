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
    <div className="container-fluid pb-4 mt-4  bg-shc-color">
      <div className="container">
        <div className="row">
          <div className="col-4">
            <img src={About} alt="" className="pt-5" />
          </div>
          <div className="col-4 d-flex flex-column align-items-center">
            <img src={About_two} alt="" />
            <h1 className="shc-about-title">
              Home-School Connect
            </h1>
            <p className="shc-about-desp">
              New Century Educational System strives to develop a strong bond with parents so that we can work together toward the development of each child. Home visits, monthly parent–teacher meetings, sharing curriculum-related information, parenting workshops, parent volunteers in school activities, and similar initiatives help create a strong connection between the school and the child's family.
            </p>
            <p className="shc-about-desp">
              Parents and the school are partners in the journey of a child's education. Our program is based on the understanding that children are unique individuals who develop at their own pace, with distinct needs and varying learning styles. They need the freedom to explore and discover things for themselves, along with close guidance from both teachers and parents. We appreciate parents' cooperation and support in this endeavor, helping us do what is best for our children.
            </p>
            <h3 className="shc-specs-title">Parent Engagement Guidelines</h3>
            <li className="shc-specs-list">
              We encourage transparent and open communication between school and home.
            </li>
            <li className="shc-specs-list">
              We expect parents to review and understand the school's guidelines and policy documents.
            </li>
            <li className="shc-specs-list">
              Parents and teachers connect regularly through the child's almanac. All circulars are also sent through the almanac.
            </li>
            <li className="shc-specs-list">
              Regular parent–teacher meetings, workshops, and seminars are organized, and both parents are encouraged to attend to understand the school's philosophy, parenting strategies, and the child's progress.
            </li>
            <li className="shc-specs-list">
              The school welcomes constructive feedback and suggestions from parents. Likewise, we expect parents to be open to feedback from the school or teacher regarding their child's performance or any other concerns.
            </li>
            <p className="shc-about-desp">
              We hope that parents encourage their children to express and articulate their thoughts and become active listeners. Parents should avoid comparisons between siblings or peers, as every child is uniquely gifted with individual abilities.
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
