import React from "react";
import { blogPosts } from "../data/homeData";

const ArrowIconLight = () => (
  <svg width="1.25em" height="1.18em" viewBox="0 0 18 17" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M9.76875 0.25L7.6335 2.371L12.2655 7.003H0V9.997H12.2655L7.6335 14.629L9.76875 16.75L18 8.5L9.76875 0.25Z" fill="currentcolor"/>
  </svg>
);

export default function BlogSection() {
  return (
    <div className="section is--blue is--blog">
      <div className="container">
        <div className="w-dyn-list">
          <div role="list" className="blog-flex w-dyn-items">
            {blogPosts.map((post, i) => (
              <div key={i} role="listitem" className="w-dyn-item">
                <a href={post.href} target="_blank" rel="noreferrer" className="blog-post-link w-inline-block">
                  <div className="blog-post">
                    <div>
                      <div className="caption">{post.date}</div>
                      <p>{post.excerpt}</p>
                      <div className="button-light is--white">
                        <div>Read More</div>
                        <div className="buton-arrow-light w-embed"><ArrowIconLight /></div>
                      </div>
                    </div>
                    <div className="div-block-60">
                      <img
                        alt=""
                        loading="lazy"
                        width="190"
                        src={post.image}
                        sizes="190px"
                        className="blog-image"
                      />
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
