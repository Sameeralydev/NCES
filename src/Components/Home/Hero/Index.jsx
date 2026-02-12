import React, { useState, useEffect } from "react";
import "./Hero.css";
import Dream from "../../../assets/video/DREAM.mp4";
import Hero from "../../../assets/images/hero_one.png";
import Hero_one from "../../../assets/images/hero_two.png";
import Hero_two from "../../../assets/images/hero.png";
import Hero_line from "../../../assets/images/hero_line.png";
import Hero_rocket from "../../../assets/images/hero_rocket.png";
import Hero_Img_one from "../../../assets/images/hero_img_one.png";
import hero_img from "../../../assets/images/hero_img.png";
import Hero_ellipse from "../../../assets/images/hero_ellipse.png";
import Hero_three from "../../../assets/images/hero_three.png";
import About from "../../../assets/images/about_bg.png";
import { MdArrowForward } from "react-icons/md";
import AOS from "aos";
import "aos/dist/aos.css";

export const HeroSection = () => {
  useEffect(() => {
    AOS.init({ offset: 300, duration: 1000 });
  }, []);

  const [modalOpen, setModalOpen] = useState(false);

  const overlayStyle = {
    position: "fixed",
    inset: 0,
    backgroundColor: "rgba(0,0,0,0.5)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    zIndex: 1200,
  };

  const modalStyle = {
    background: "#2B2E82",
    color: "#ffffff",
    padding: "1.75rem",
    borderRadius: "8px",
    width: "90%",
    maxWidth: "640px",
    boxShadow: "0 6px 24px rgba(13,110,253,0.3)",
    position: "relative",
  };

  const scrollByDistance = (distance) => {
    window.scrollBy({
      top: distance,
      behavior: "smooth",
    });
  };

  return (
    <div className="container-fluid p-0 position-relative hero_main_div">
      {/* ================= HERO SLIDER SECTION ================= */}
      <div className="video_container hero_design">
        {/* Slider Background */}
        <div className="hero_slider">
          <div className="hero_slide slide_one"></div>
          <div className="hero_slide slide_two"></div>
          <div className="hero_slide slide_three"></div>
        </div>

        <div className="hero_overlay"></div>

        {/* <div className="hero_center_content">
          <h1>Corporate Social Responsibility</h1>
          <p>
            RILLS has always been a strong advocate of social responsibility
            and is committed to providing public and community services
            through wide-ranging activities.
          </p>
        </div> */}

        <div className="hero_bottom_tabs">
          <div className="hero_tab" onClick={() => scrollByDistance(window.innerHeight * 0.9)}>
            <span className="tab_icon">👤</span>
            <p>About</p>
          </div>
          <div className="hero_tab" onClick={() => scrollByDistance(window.innerHeight * 2.3)}>
            <span className="tab_icon">🗂️</span>
            <p>Message</p>
          </div>
          <div className="hero_tab" onClick={() => scrollByDistance(window.innerHeight * 4)}>
            <span className="tab_icon">🎓</span>
            <p>Curriculum</p>
          </div>
          <div className="hero_tab" onClick={() => scrollByDistance(window.innerHeight * 7.2)}>
            <span className="tab_icon">🖥️</span>
            <p>Teachers</p>
          </div>
          <div className="hero_tab" onClick={() => scrollByDistance(window.innerHeight * 5)}>
            <span className="tab_icon">📍</span>
            <p>Franchises</p>
          </div>
          <div className="hero_tab" onClick={() => scrollByDistance(window.innerHeight * 9.5)}>
            <span className="tab_icon">✉️</span>
            <p>Reviews</p>
          </div>
        </div>
      </div>

      {/* Decorative Images */}
      <img src={Hero} alt="" className="hero_img " />
      <img src={Hero_one} alt="" className="hero_img_one " />
      <img src={Hero_two} alt="" className="hero_img_two " />
      <img src={Hero_line} alt="" className="hero_line_img " />
      <img src={Hero_rocket} alt="" className="hero_rocket_img " />

      {/* ================= ABOUT SECTION ================= */}
      <div className="container position-relative hero_div" id="About">
        <div className="row">
          <div className="col-lg-6 ps-4 pe-4 ps-sm-0 pe-sm-0" data-aos="fade-left">
            <p className="hero_title">About Us</p>
            <p className="hero_sub_title">A Leading School Chain in Pakistan</p>
            <p className="hero_desp">
              In the year 1998, New Century Educational System started its journey to
              meet the goals set by the leadership. Since then it has been continuously growing by
              the grace of ALLAH Almighty.
            </p>
            <p className="hero_desp pt-4">
              The school is covering its educational and societal milestones
              over time as we are always committed to contributing our best to
              promote National and Islamic values by uplifting the Educational
              Standards.
            </p>
            <button
              className="hero_btn"
              aria-label="Explore now"
              type="button"
              onClick={() => setModalOpen(true)}
            >
              Explore Now
              <div className="hero_circle">
                <MdArrowForward className="hero_circle_icon" />
              </div>
            </button>
          </div>
          <div
            className="col-lg-6 d-flex justify-content-center position-relative mt-4 mt-sm-4 mt-md-4 mt-lg-0"
            data-aos="fade-right"
          >
            <img src={Hero_Img_one} alt="" className="hero_second_img" />
            <img src={hero_img} alt="" className="hero_main_img" />
            <img src={Hero_ellipse} alt="" className="hero_ellipse" />
            <img src={Hero_ellipse} alt="" className="hero_ellipse_one" />
          </div>
        </div>
      </div>

      <img src={Hero_three} alt="" className="hero_img_three" />
      <div className="position-relative">
        <img src={About} alt="" className="about_img" />
      </div>

      {/* ================= MODAL ================= */}
      {modalOpen && (
        <div style={overlayStyle} role="dialog" aria-modal="true" aria-label="Information modal">
          <div style={modalStyle}>
            <button
              onClick={() => setModalOpen(false)}
              aria-label="Close modal"
              className="buttonStyle"
            >
              &times;
            </button>

            <h3 className="modal-head">About New Century Educational System</h3>
            <p
              className="modal-desp"
              style={{ fontFamily: "Montserrat", marginBottom: "0.5rem", lineHeight: 1.6 }}
            >
              The inspiration behind establishing New Century Educational System came from our leader, Sohail Akhtar , who had a strong ambition to reform the community through education. Throughout his career, he made significant efforts to improve various aspects of education in society. In 1998, New Century Educational System embarked on its journey to fulfill the vision set by Muhammad Iqbal Bhatti. Since its inception, the school has been continuously growing, thanks to the grace of ALLAH Almighty. Over time, the school has achieved numerous educational and societal milestones, always remaining committed to promoting national and Islamic values while uplifting educational standards. New Century Educational System has proudly secured 1st position worldwide in the Federal Board examinations, achieving this remarkable feat two times, once in 2019 and again in 2024.
            </p>
          </div>
        </div>
      )}
    </div>
  );
};
