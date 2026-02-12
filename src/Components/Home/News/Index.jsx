import React, { useState, useEffect, useRef } from "react";
import "./News.css";
import News from "../../../assets/images/news.png";
import Line from "../../../assets/images/history_line.png";
import Rocket from "../../../assets/images/history_rocket.png";
import News_water from "../../../assets/images/news_water.png";
import News_bulb from "../../../assets/images/news_bulb.png";
import Homework from "../../../assets/images/homework.png";
// import slider1 from "../../../assets/images/slider1.JPG";
// import slider2 from "../../../assets/images/slider2.JPG";
// import slider4 from "../../../assets/images/slider4.JPG";
// import slider1 from "../../../assets/images/1.png";
// import slider2 from "../../../assets/images/2.png";
// import slider3 from "../../../assets/images/3.png";
// import slider4 from "../../../assets/images/4.png";
// import slider5 from "../../../assets/images/5.png";
// import slider6 from "../../../assets/images/6.png";
// import slider7 from "../../../assets/images/7.png";
import slider1 from "../../../assets/images/slider1.JPG";
import slider2 from "../../../assets/images/slider2.JPG";
import AOS from "aos";
import "aos/dist/aos.css";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";
import { MdArrowForward, MdArrowBack } from "react-icons/md";

export const NewsSection = () => {
  useEffect(() => {
    AOS.init({
      offset: 300,
      duration: 1000,
    });
  }, []);

  const [activeSlide, setActiveSlide] = useState(0);
  const sliderRef = useRef(null);

  const goToNext = () => {
    if (sliderRef.current) sliderRef.current.slickNext();
  };

  const goToPrev = () => {
    if (sliderRef.current) sliderRef.current.slickPrev();
  };

  const settings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
    afterChange: (index) => setActiveSlide(index),
  };

  // 🔹 Temporary placeholder images (replace later with your real images)
  const sliderImages = [
    { id: 1, image: slider1 },
    { id: 2, image: slider2 },
  ];

  console.log('Slider Images:', sliderImages); // Debug log

  return (
    <div className="container-fluid news_main p-0">
      <img src={News} alt="" className="news_img" />
      <img src={Line} alt="" className="news_line" />
      <img src={Rocket} alt="" className="news_rocket" />

      <div className="container news_content">
        <div className="d-flex align-items-center justify-content-between">
          <p className="news_title">Campus Highlights</p>

          <div className="d-flex align-items-center gap-3">
            <button className="news_prev_controller" onClick={goToPrev}>
              <MdArrowBack />
            </button>
            <button className="news_prev_controller" onClick={goToNext}>
              <MdArrowForward />
            </button>
          </div>
        </div>

        <div className="row pt-4">
          <div className="col-9 d-flex justify-content-center align-items-center gap-3 flex-column bento">
            <div className="mission">
              <div className="flex flex-col gap-4 relative z-10">
                <p className="font-bold title">Our Mission</p>

                <p className="text-base sm:text-lg text-white">
                  Our mission is to provide quality education that's not just
                  accessible and affordable, but also inclusive and
                  future-focused. We're committed to:
                </p>

                <div className="mission-below">
                  <ul className="leading-relaxed list-disc list-inside text-white m-items">
                    <li>Equipping students with practical knowledge and essential life skills</li>
                    <li>Encouraging creativity, critical thinking, and effective communication</li>
                    <li>Creating an environment that celebrates individuality and diversity</li>
                    <li>Strengthening Islamic values while blending them with modern academics</li>
                    <li>Partnering with parents to nurture each child's growth</li>
                  </ul>

                  <div className="flex justify-end">
                    <button className="sec flex items-center gap-2">
                      <span>Online Admission</span>
                      <svg
                        className="svg"
                        viewBox="0 0 18 13"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          fillRule="evenodd"
                          clipRule="evenodd"
                          d="M17.7604 6.15482C18.0799 6.47301 18.0799 6.9889 17.7604 7.30709L12.5535 12.4923C12.234 12.8105 11.7159 12.8105 11.3964 12.4923C11.0769 12.1741 11.0769 11.6582 11.3964 11.34L15.2066 7.54574L0.818181 7.54574C0.366311 7.54574 -1.42215e-06 7.18095 -1.38281e-06 6.73096C-1.34347e-06 6.28097 0.366311 5.91618 0.818181 5.91618L15.2066 5.91618L11.3964 2.12187C11.0769 1.80368 11.0769 1.28779 11.3964 0.969602C11.7159 0.651411 12.234 0.651411 12.5535 0.969602L17.7604 6.15482Z"
                          fill="#fff"
                        />
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <div className="vission-event-container">
              <div className="vission">
                <div className="events-card">
                  <div className="event-title">Upcoming Events</div>

                  <ul className="events-list">
                    <li>
                      <span>School calendar update</span>
                      <span className="arrow">→</span>
                    </li>
                    <li>
                      <span>Ramadan Timing</span>
                      <span className="arrow">→</span>
                    </li>
                    <li>
                      <span>Results</span>
                      <span className="arrow">→</span>
                    </li>
                    <li>
                      <span>New Admissions</span>
                      <span className="arrow">→</span>
                    </li>
                  </ul>
                </div>
              </div>

              <div className="events">
                <div className="events-card">
                  <div className="visoin-title">Our Vision</div>
                  <p>
                    Lorem ipsum dolor sit amet consectetur adipisicing elit. Ea
                    ipsa error quod porro distinctio nam dolorum libero officiis
                    omnis dolore. Quo natus, velit quod optio voluptatem deserunt
                    dolor hic perferendis.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="col-3 slider-wrapper">
            <Slider ref={sliderRef} {...settings}>
              {sliderImages.map((item) => (
                <div key={item.id} className="slider-item">
                  <div className="news_bg position-relative">
                    <img 
                      src={item.image} 
                      alt={`Slide ${item.id}`}
                      style={{
                        width: '100%',
                        height: '540px',
                        objectFit: 'cover',
                        borderRadius: '30px',
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        zIndex: 0
                      }}
                      onError={(e) => console.error('Image failed:', item.image)}
                      onLoad={() => console.log('Image loaded:', item.image)}
                    />
                    <div className="d-flex flex-column gap-2 indicator_div">
                      {sliderImages.map((_, index) => (
                        <button
                          key={index}
                          className={`news_btn_one ${
                            index === activeSlide ? "news_active" : ""
                          }`}
                          onClick={() => sliderRef.current.slickGoTo(index)}
                        ></button>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </Slider>
          </div>
        </div>
      </div>

      <img src={News_water} alt="" className="news_water_img" />
      <img src={News_bulb} alt="" className="news_bulb_img" />
      <img src={Homework} alt="" className="news_homework_img" />
    </div>
  );
};
