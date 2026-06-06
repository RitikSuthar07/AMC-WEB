import React, { useState } from "react";
import "./styles/global.css";

import Navbar from "./components/Navbar";
import ApplyPopup from "./components/ApplyPopup";
import BookPopup from "./components/BookPopup";
import VideoPopup from "./components/VideoPopup";
import HeroSection from "./components/HeroSection";
import BlueSlider from "./components/BlueSlider";
import PartnersSection from "./components/PartnersSection";
import InstitutionsSection from "./components/InstitutionsSection";
import SpotlightSection from "./components/SpotlightSection";
import HistorySection from "./components/HistorySection";
import CampusInfraSection from "./components/CampusInfraSection";
import AdmissionsCTA from "./components/AdmissionsCTA";
import LeadershipSection from "./components/LeadershipSection";
import CampusStories from "./components/CampusStories";
import FacultySpotlight from "./components/FacultySpotlight";
import NewsletterSection from "./components/NewsletterSection";
import Footer from "./components/Footer";

export default function App() {
  const [showApplyPopup, setShowApplyPopup] = useState(false);
  const [showBookPopup, setShowBookPopup] = useState(false);
  const [showVideoPopup, setShowVideoPopup] = useState(false);

  return (
    <>
      {/* Popups */}
      {showApplyPopup && <ApplyPopup onClose={() => setShowApplyPopup(false)} />}
      {showBookPopup && <BookPopup onClose={() => setShowBookPopup(false)} />}
      <VideoPopup visible={showVideoPopup} onClose={() => setShowVideoPopup(false)} />

      {/* Navigation */}
      <Navbar />

      {/* Sections in order matching live site */}
      <HeroSection />
      <BlueSlider />
      <PartnersSection />
      <InstitutionsSection />
      <SpotlightSection />
      <HistorySection />
      <CampusInfraSection />
      <AdmissionsCTA onOpenBook={() => setShowBookPopup(true)} />
      <LeadershipSection />
      <CampusStories />
      <FacultySpotlight />
      <NewsletterSection />
      <Footer />
    </>
  );
}
