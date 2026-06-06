import React from "react";
import { heroData } from "../data/homeData";

const ArrowIcon = () => (
  <svg width="1.1em" height="1.1em" viewBox="0 0 22 21" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M11.9396 0.0415039L9.32983 2.63384L14.9912 8.29517H0V11.9545H14.9912L9.32983 17.6158L11.9396 20.2082L22 10.1248L11.9396 0.0415039Z" fill="CurrentColor"/>
  </svg>
);

export default function HeroSection() {
  return (
    <div className="section is--hero">
      <div className="hero-wrapper">
        <div className="overlay"></div>
        <div className="hero-content">
          <h2>{heroData.heading}</h2>
          <p>{heroData.paragraph}</p>
          <a
            id="play-video"
            href={heroData.applyUrl}
            target="_blank"
            rel="noreferrer"
            className="button is--margin50 play-video w-inline-block"
          >
            <div className="button-wrapper">
              <div>Apply Now</div>
              <div className="buton-arrow w-embed"><ArrowIcon /></div>
            </div>
          </a>
        </div>

        {/* Background video */}
        <div
          className="background-video w-background-video w-background-video-atom"
          data-poster-url={heroData.videoPoster}
          data-autoplay="true"
          data-loop="true"
        >
          <video
            autoPlay
            loop
            muted
            playsInline
            style={{ backgroundImage: `url("${heroData.videoPoster}")` }}
            data-object-fit="cover"
          >
            <source src={heroData.videoMp4} type="video/mp4" />
            <source src={heroData.videoWebm} type="video/webm" />
          </video>
        </div>

        <div className="hero-line"></div>
      </div>
    </div>
  );
}
