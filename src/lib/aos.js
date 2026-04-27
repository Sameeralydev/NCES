import AOS from "aos";
import "aos/dist/aos.css";

let initialized = false;

export const initAos = () => {
  if (initialized) {
    AOS.refresh();
    return;
  }

  AOS.init({
    offset: 300,
    duration: 1000,
    once: true,
  });

  initialized = true;
};
