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
    <div className="container-fluid pb-4 mt-4  bg-admissionpro-color">
      <div className="container">
        <div className="row">
          <div className="col-4">
            <img src={About} alt="" className="pt-5" />
          </div>
          <div className="col-4 d-flex flex-column align-items-center">
            <img src={About_two} alt="" />
            <h1 className="admissionpro-about-title">
              Admission Process
            </h1>
            
            <h2 className="admissionpro-about-desp-head">
              1. General Procedure
            </h2>
            <p className="admissionpro-about-desp">
              The admission process at New Century Educational System is simple and transparent. It is based on the belief that personal interaction between parents/authorized guardians, the prospective student, and the school's authorized representatives is far more valuable than any conventional admission test. This process is designed to provide insight into the educational approach and environment that would be most appropriate for your child.
            </p>
            <p className="admissionpro-about-desp">
              While giving the school an understanding of the child's strengths, learning needs, and potential, it also provides parents with a first-hand opportunity to observe how students and faculty interact with one another, as well as to understand the school's curriculum and overall educational approach.
            </p>
            <p className="admissionpro-about-desp">
              The admission process at New Century Educational System begins on 15th December and continues until 15th January of each calendar year. Admissions are granted on a first-come, first-served basis, subject to seat availability.
            </p>
            <p className="admissionpro-about-desp">
              The following are the steps in the admission process for parents/authorized guardians:
            </p>

            <h3 className="admissionpro-about-desp-head">
              Step 1 – Inquiry
            </h3>
            <p className="admissionpro-about-desp">
              Parents/authorized guardians are required to submit an inquiry at the Admission Office of New Century Educational System to receive an orientation and prospectus, which provide information about the school's philosophy, approach, and offerings. For any specific queries, an appointment with the School Principal may be scheduled.
            </p>

            <h3 className="admissionpro-about-desp-head">
              Step 2 – Submission of Application
            </h3>
            <p className="admissionpro-about-desp">
              Complete the Application Form and other required forms, and submit them along with the following documents:
            </p>
            <div className="admission-specs-list">
              <li>One (1) recent photograph</li>
              <li>A copy of the child's Birth Certificate</li>
              <li>Academic records/transcripts for the last three (3) years (if applicable)</li>
              <li>Records or certificates of extra-curricular achievements (if any)</li>
              <li>Transfer Certificate</li>
              <li>Health Form (if applicable)</li>
            </div>

            <h3 className="admissionpro-about-desp-head">
              Step 3 – Interaction / Placement Test
            </h3>
            <p className="admissionpro-about-desp">
              For grades P.G. to Grade Seven, once the admission process is initiated, the school will schedule an interaction and/or placement assessment with the designated evaluating teacher or Head of Section to determine the child's grade readiness.
            </p>
            <p className="admissionpro-about-desp">
              The offer of admission will be issued based on the decision of the Admissions Committee.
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
