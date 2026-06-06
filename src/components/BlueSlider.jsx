import React, { useEffect, useState } from "react";
import { getBlogs } from "../services/blogServices";

const ArrowIcon = () => (
  <svg
    width="1.1em"
    height="1.1em"
    viewBox="0 0 22 21"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M11.9396 0.0415039L9.32983 2.63384L14.9912 8.29517H0V11.9545H14.9912L9.32983 17.6158L11.9396 20.2082L22 10.1248L11.9396 0.0415039Z"
      fill="CurrentColor"
    />
  </svg>
);

const ARROW_IMG =
  "https://cdn.prod.website-files.com/60d4da451b637b31ff311705/60d585950e6c77fbeed7c0b4_arrow-slider-right.svg";

export default function BlueSlider() {
  const [blogs, setBlogs] = useState([]);
  const [current, setCurrent] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchBlogs();
  }, []);
  useEffect(() => {
    if (!blogs.length) return;

    const interval = setInterval(() => {
      setCurrent((prev) =>
        prev === blogs.length - 1 ? 0 : prev + 1
      );
    }, 5000);

    return () => clearInterval(interval);
  }, [blogs]);

  const fetchBlogs = async () => {
    try {
      const response = await getBlogs();
      setBlogs(response.data || []);
    } catch (error) {
      console.error("Error fetching blogs:", error);
    } finally {
      setLoading(false);
    }
  };

  const prev = () => {
    setCurrent((c) => (c === 0 ? blogs.length - 1 : c - 1));
  };

  const next = () => {
    setCurrent((c) => (c === blogs.length - 1 ? 0 : c + 1));
  };

  if (loading) {
    return <div>Loading...</div>;
  }

  if (!blogs.length) {
    return <div>No blogs available</div>;
  }

  const slide = blogs[current];

  return (
    <div className="section is--blue position-relative">
      <div className="slider w-slider">
        <div className="w-slider-mask">
          <div className="w-slide">
            <div className="container">
              <div key={slide._id} className="slide-content">

                <div className="flex">
                  <div className="left-text-block">
                    <h1 className="slider-title">
                      {slide.title}
                    </h1>

                    <p className="slider-description">
                      {slide.description.length > 180
                        ? slide.description.slice(0, 180) + "..."
                        : slide.description}
                    </p>

                    <small className="text-white">
                      {new Date(slide.date).toLocaleDateString()}
                    </small>
                  </div>

                  <a href={`/blog/${slide._id}`} className="button w-inline-block">
                    <div className="button-wrapper">
                      <div>Read More</div>

                      <div className="buton-arrow w-embed">
                        <ArrowIcon />
                      </div>
                    </div>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="slider-controls">
          <button className="slider-nav-btn" onClick={prev}>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
              <path
                d="M15 18L9 12L15 6"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>

          <button className="slider-nav-btn" onClick={next}>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
              <path
                d="M9 18L15 12L9 6"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </div>

        <div className="slider-dots">
          {blogs.map((_, i) => (
            <span
              key={i}
              className={`slider-dot ${i === current ? "active" : ""}`}
              onClick={() => setCurrent(i)}
            />
          ))}
        </div>
      </div>
    </div>
  );
}