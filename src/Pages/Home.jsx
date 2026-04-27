import React, { useState, useEffect } from "react";
import { Layout } from "../layout/Index";
import { HeroSection } from "../Components/Home/Hero/Index";
import { AboutSection } from "../Components/Home/About/Index";
import { LocationSection } from "../Components/Home/Location/Index";
import { RegisterSection } from "../Components/Home/Register/Index";
import { NewsSection } from "../Components/Home/News/Index";
import { ParentsSection } from "../Components/Home/Parents/Index";
import { TeacherSection } from "../Components/Home/Teacher/Index";
import { ProfessionalSection } from "../Components/Home/Professional/Index";
import { FaWhatsappSquare } from "react-icons/fa";
import Scroll from "../assets/images/scroll.png";
import lenis from "../lib/lenis";

export const Home = () => {
  const [isVisible, setIsVisible] = useState(false);

  // Handle scroll event to show/hide button
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 200) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Scroll to top function
  const scrollToTop = () => {
    lenis.scrollTo(0);
  };

  return (
    <Layout>
      <HeroSection />
      <AboutSection />
      <LocationSection />
      <NewsSection />
      <TeacherSection />
      <ProfessionalSection />
      <ParentsSection />
      <RegisterSection />
      
      <a
        href="https://wa.me/qr/BV6LDICFFLB3C1"
        target="_blank"
        className="position-fixed"
        style={{
          fontSize: "3.5rem",
          color: "#25D366",
          zIndex: "4",
          bottom: "10px",
          right: "10px",
          transition: "transform 0.3s ease-in-out",
        }}
        onMouseEnter={(e) =>
          (e.currentTarget.style.transform = "translateY(-5px)")
        }
        onMouseLeave={(e) =>
          (e.currentTarget.style.transform = "translateY(0)")
        }
      >
        <FaWhatsappSquare />
      </a>

      {isVisible && (
        <span
          className="position-fixed"
          onClick={scrollToTop}
          style={{
            zIndex: "4",
            bottom: "10px",
            left: "20px",
            transition: "transform 0.3s ease-in-out",
            cursor: "pointer",
          }}
          onMouseEnter={(e) =>
            (e.currentTarget.style.transform = "translateY(-5px)")
          }
          onMouseLeave={(e) =>
            (e.currentTarget.style.transform = "translateY(0)")
          }
        >
          <img src={Scroll} alt="" />
        </span>
      )}
    </Layout>
  );
};
