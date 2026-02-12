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
    <div className="container-fluid pb-4 mt-4  bg-discipline-color">
      <div className="container">
        <div className="row">
          <div className="col-4">
            <img src={About} alt="" className="pt-5" />
          </div>
          <div className="col-4 d-flex flex-column align-items-center">
            <img src={About_two} alt="" />
            <h1 className="discipline-about-title">
              Code of Dress            </h1>
            <li className="discipline-about-desp">
              The purpose of the Discipline, Conduct, and Code of Dress regulations at New Century Educational System is to help students maintain a standard of appearance that aligns with the school's accepted guidelines. Every student is expected to demonstrate pride in their appearance, as it reflects on the individual student as well as the entire New Century Educational System community. Learning to dress appropriately for various occasions is also an important part of career and personal development.</li>

            <li className="discipline-about-desp">
              New Century Educational System strives to create an environment in which dress and grooming standards minimize distractions from learning and promote a sense of school pride, discipline, and professionalism. The standardized dress code also helps reduce negative influences related to clothing, supports a safe school environment, and contributes to a productive and positive learning atmosphere.  </li>
            <h4 className="discipline-about-title2">
              Acceptable Dress Code at New Century Educational System           </h4>
              <div className="discipline-specs-container">
                <p>
                  Pre-School Girls' Dress (Montessori Junior, Senior & Advanced)
                </p>
                <div className="admission-specs-list">
                <li>
                  Skirt: Zinc colour with appropriate size.
                </li>
                <li>
                  Blouse: White colour with blue lines on collar and cuffs.
                </li>
                <li>
                  Tights/Shalwar: Plain white tights/shalwars of an appropriate size.
                </li>
                </div>
              </div>
              <div className="discipline-specs-container">
                <p>
                  Boys' Dress (Montessori Junior to Grade Ten)
                </p>
                <div className="admission-specs-list">
                <li>
                  Pants: Zinc pants of an appropriate size. Sweatpants, spandex, sleepwear, torn clothing, or ill-fitting pants are not permitted. Pants must fit properly at the waist, hips, and legs.
                </li>
                <li>
                  Shirts: Blue and white checkered long-sleeve shirts with plain white collars and cuffs. All shirts must be neatly tucked in at all times.
                </li>
                </div>
              </div>
              <div className="discipline-specs-container">
                <p>
                  Girls' Dress (Grade One to Grade Fourth)
                </p>
                <div className="admission-specs-list">
                <li>
                  Skirt: Zinc colour with appropriate size.
                </li>
                <li>
                  Blouse: White colour with blue lines on collar and cuffs.
                </li>
                <li>
                  Visor: Zinc visor.
                </li>
                </div>
              </div>
              <div className="discipline-specs-container">
                <p>
                  Girls' Dress (Grade Fifth to Grade Eight)
                </p>
                <div className="admission-specs-list">
                <li>
                  Qameez: Zinc colour with Off-White Collar and Cuffs with appropriate size.
                </li>
                <li>
                  Shalwar: Off-White colour.
                </li>
                <li>
                  Dupatta: Off-White with Zinc Pipping.
                </li>
                </div>
              </div>
              <div className="discipline-specs-container">
                <p>
                  Footwear (All Grades)
                </p>
                <div className="admission-specs-list">
                <li>
                  Footwear: Black boots with white socks.
                </li>
                <li>
                  The following are not permitted: combat boots, steel-toed boots, backless sandals, flip-flops, slippers, or footwear with heels exceeding one inch.
                </li>
                </div>
              </div>
              <div className="discipline-specs-container">
                <div className="admission-specs-list">
                <li>
                  All clothing must be of an appropriate size. Sweatpants, denim (jeans) fabric pants, shorts, spandex, overly tight-fitting clothing, or sleepwear are strictly not permitted.
                </li>
                </div>
              </div>
              
          </div>
          <div className="col-4">
            <img src={About_one} alt="" className="pt-5" />
          </div>
        </div>
      </div>
    </div>
  );
};
