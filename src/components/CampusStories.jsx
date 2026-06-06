import React from "react";
import { campusStories } from "../data/homeData";

const ArrowIconLight = () => (
  <svg width="1.25em" height="1.18em" viewBox="0 0 18 17" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M9.76875 0.25L7.6335 2.371L12.2655 7.003H0V9.997H12.2655L7.6335 14.629L9.76875 16.75L18 8.5L9.76875 0.25Z" fill="currentcolor"/>
  </svg>
);

export default function CampusStories() {
  return (
    <div className="section">
      <div className="container">
        <div className="flex" style={{ marginBottom: "2em" }}>
          <div className="left-text-block">
            <h2>Campus stories</h2>
            <p>Stories from our students around the campus</p>
          </div>
          <a href="#" className="button w-inline-block">
            <div className="button-wrapper"><div>View all stories</div></div>
          </a>
        </div>
        <div className="w-dyn-list">
          <div role="list" className="blog-flex w-dyn-items" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "1.5em" }}>
            {campusStories.map((story, i) => (
              <div key={i} role="listitem">
                <a href={story.href} target="_blank" rel="noreferrer" className="blog-post-link w-inline-block">
                  <div className="blog-post" style={{ padding: "1.5em", border: "1px solid #eee", borderRadius: 8 }}>
                    <div className="caption">{story.date}</div>
                    <p style={{ margin: "0.75em 0" }}>{story.excerpt}</p>
                    <div className="button-light">
                      <div>{story.label}</div>
                      <div className="buton-arrow-light w-embed"><ArrowIconLight /></div>
                    </div>
                  </div>
                </a>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
