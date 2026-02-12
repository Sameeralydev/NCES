import React, { useState, useEffect, useRef } from "react";
import "./Parents.css";
import Slider from "react-slick";
import AOS from "aos";
import "aos/dist/aos.css";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { Testimonials } from "../../../Data/pro";
import { MdArrowForward, MdArrowBack } from "react-icons/md";

export const ParentsSection = () => {
  useEffect(() => {
    AOS.init({ offset: 300, duration: 1000 });
  }, []);

  const [activeSlide, setActiveSlide] = useState(0);
  const sliderRef = useRef(null);

  const goToNext = () => sliderRef.current?.slickNext();
  const goToPrev = () => sliderRef.current?.slickPrev();

  const settings = {
    dots: false,
    infinite: true,
    speed: 600,
    slidesToShow: 2.8,
    slidesToScroll: 1,
    centerMode: true,
    autoplay: true,
    autoplaySpeed: 4000,
    centerPadding: "30px",
    beforeChange: (current, next) => setActiveSlide(next),
    responsive: [
      { breakpoint: 1024, settings: { slidesToShow: 2.2, centerPadding: "20px" } },
      { breakpoint: 768, settings: { slidesToShow: 1.2, centerPadding: "15px" } },
    ],
  };

  return (
    <div className="container-fluid parents_main p-0">
      <div className="container">
        <div className="d-flex align-items-center justify-content-between mb-4">
          <p className="parents_section_title">Parents Reviews</p>
          <div className="d-flex align-items-center gap-2">
            <button className="parents_nav_btn" onClick={goToPrev}>
              <MdArrowBack />
            </button>
            <button className="parents_nav_btn" onClick={goToNext}>
              <MdArrowForward />
            </button>
          </div>
        </div>
      </div>

      <Slider ref={sliderRef} {...settings}>
        {Testimonials.map((item, index) => (
          <div key={item.id} className="px-2">
            <div className={`parents_card_wrapper ${index === activeSlide ? "active_card" : ""}`}>
              <div className="parents_card_top">
                <img src={item.star} alt="stars" />
              </div>
              <p className="parents_review">{item.review}</p>
              <div className="parents_user_info">
                <img src={item.image} alt={item.name} className="parents_user_img" />
                <div className="parents_user_details">
                  <p className={`parents_user_name ${index === activeSlide ? "active_name" : ""}`}>
                    {item.name}
                  </p>
                  <p className="parents_user_date">{item.date}</p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </Slider>
    </div>
  );
};
