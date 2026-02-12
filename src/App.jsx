import { Routes, Route } from "react-router";
import { Home } from "./Pages/Home";
import { Lms } from "./Pages/Lms";
import { Facilities } from "./Pages/Facilities";
import { ExDirector } from "./Pages/ExDirector.jsx";
import "./App.css";
import { Principal } from "./Pages/Principal";
import { Philosophy } from "./Pages/Philosophy";
import { Montessori } from "./Pages/Montessori";
import { DigitalEducation } from "./Pages/DigitalEdu";
import { OurCurriculum } from "./Pages/OurCurriculum";
import { Steam } from "./Pages/Steam";
import { CompBasedEdu } from "./Pages/CompBasedEdu";
import { PersonalityDev } from "./Pages/PersonalityDev";
import { CharacterBuilding } from "./Pages/CharBuilding";
import { Quran } from "./Pages/Quran";
import { OutdoorEduTrips } from "./Pages/OutdoorEduTrips";
import { PhysicalDevelopment } from "./Pages/PhysicalDev";
import { TalentHunt } from "./Pages/TalentHunt";
import { AdmissionProcess } from "./Pages/AdmissionProcess";
import { Discipline } from "./Pages/Discipline";
import {AdmissionForm} from "./Components/AdmissionNow/About/Index.jsx";
import {ContactUs} from "./Pages/ContactUs.jsx";
import { Franchiseoffer } from "./Pages/Franchiseoffer.jsx";
import { OurCampuses } from "./Pages/OurCampuses.jsx";
import { FranchiseNetwork } from "./Pages/FranchiseNetwork.jsx";
import { DirectorMsg } from "./Pages/DirectorMsg.jsx";
import { SocialDev } from "./Pages/SocialDev.jsx";
import { ResearchDev } from "./Pages/ResearchDev.jsx";
import { TrainingConsultancy } from "./Pages/TrainingConsultancy.jsx";
import { ProfessionalDev } from "./Pages/ProfessionalDev.jsx";
import { SchoolHome } from "./Pages/SchoolHome.jsx";
import { Leadership } from "./Pages/Leadership.jsx";
import { CoCurricular } from "./Pages/CoCurricular.jsx";
import { CareerCounseling } from "./Pages/CareerCounseling.jsx";
import { StudentLearningOutcomes } from "./Pages/StudentLearningOutcomes.jsx";
import { ActivityBasedLearning } from "./Pages/ActivityBasedLearning.jsx";
import { EventsCelebrations } from "./Pages/EventsCelebrations.jsx";
import { OurAchievements } from "./Pages/OurAchievements.jsx";


function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/lms" element={<Lms />} />
      <Route path="/facilities" element={<Facilities />} />
      <Route path="/executive-message" element={<ExDirector />} />
      <Route path="/director-message" element={<DirectorMsg />} />
      <Route path="/principal-message" element={<Principal />} />
      <Route path="/philosophy" element={<Philosophy />} />
      <Route path="/montessori-wing" element={<Montessori />} />
      <Route path="/digital-education" element={<DigitalEducation />} />
      <Route path="/our-curriculum" element={<OurCurriculum />} />
      <Route path="/steam" element={<Steam />} />
      <Route path="/competency-based-education" element={<CompBasedEdu />} />
      <Route path="/personality-development" element={<PersonalityDev />} />
      <Route path="/character-building" element={<CharacterBuilding />} />
      <Route path="/quran-o-seerat" element={<Quran />} />
      <Route path="/outdoor-educational-trips" element={<OutdoorEduTrips />} />
      <Route path="/physical-development" element={<PhysicalDevelopment />} />
      <Route path="/intellectual-development" element={<TalentHunt />} />
      <Route path="/admission-process" element={<AdmissionProcess />} />
      <Route path="/disipline+code-of-dress" element={<Discipline />} />
      <Route path="/admissionnow" element={<AdmissionForm />} />
      <Route path="/contact-us" element={<ContactUs />} />
      <Route path="/franchise-offer" element={<Franchiseoffer />} />
      <Route path="/franchise-network" element={<FranchiseNetwork />} />
      <Route path="/our-campuses" element={<OurCampuses />} />
      <Route path="/social-development" element={<SocialDev />} />
      <Route path="/research-and-development" element={<ResearchDev />} />
      <Route path="/training-and-consultancy-programs" element={<TrainingConsultancy />} />
      <Route path="/continues-professional-development" element={<ProfessionalDev />} />
      <Route path="/school-home-connection" element={<SchoolHome />} />
      <Route path="/leadership-programs" element={<Leadership />} />
      <Route path="/co-curricular-activities" element={<CoCurricular />} />
      <Route path="/career-counseling-and-child-psychology" element={<CareerCounseling />} />
      <Route path="/student-learning-outcomes-focused-teaching-methodology" element={<StudentLearningOutcomes />} />
      <Route path="/activity-based-learning-environment" element={<ActivityBasedLearning />} />
      <Route path="/events-celebrations" element={<EventsCelebrations />} />
      <Route path="/our-achievements" element={<OurAchievements />} />
    </Routes>
  );
}

export default App;
