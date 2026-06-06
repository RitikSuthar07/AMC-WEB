import React from "react";
import { facultySpotlight } from "../data/homeData";

const StarSvg = () => (
  <svg width="4em" height="4em" viewBox="0 0 70 67" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M35 0L45.6983 22.0733L70 25.4304L52.3133 42.4288L56.63 66.5758L35 55.0054L13.3671 66.5758L17.6867 42.4288L0 25.4304L24.3017 22.0733L35 0Z" fill="CurrentColor"/>
  </svg>
);

const ArrowIcon = () => (
  <svg width="1.1em" height="1.1em" viewBox="0 0 22 21" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M11.9396 0.0415039L9.32983 2.63384L14.9912 8.29517H0V11.9545H14.9912L9.32983 17.6158L11.9396 20.2082L22 10.1248L11.9396 0.0415039Z" fill="CurrentColor"/>
  </svg>
);

export default function FacultySpotlight() {
  return (
    <div className="section">
      <div className="container">
        <div className="flex">
          <div className="left-text-block">
            <h2>Faculty Spotlight</h2>
            <p>Special mention to those members of our faculty that make AMC truly great</p>
          </div>
          <a href="#" className="button w-inline-block">
            <div className="button-wrapper">
              <div>AMC Spotlight</div>
              <div className="buton-arrow w-embed"><ArrowIcon /></div>
            </div>
          </a>
        </div>
        <div className="left-padding w-dyn-list">
          <div role="list" className="people-flex w-dyn-items w-row">
            {facultySpotlight.map((person, i) => (
              <div key={i} role="listitem" className="w-dyn-item w-col w-col-3">
                <div className="people-card">
                  <img
                    alt=""
                    loading="lazy"
                    width="215.5"
                    src={person.image}
                    sizes="(max-width: 479px) 90vw, (max-width: 767px) 216px, (max-width: 991px) 23vw, 216px"
                    className="people-card-image"
                  />
                  <div className="people-card-text is--third">
                    <div className="people-name">{person.name}</div>
                    <p className="card-paragraph-smaller">{person.title}</p>
                  </div>
                  <div className="star-wrapper">
                    <div className="star is--third w-embed"><StarSvg /></div>
                    <div className="number">{person.star}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
