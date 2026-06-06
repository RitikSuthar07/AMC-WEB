import React, { useState } from "react";
import { footerData } from "../data/homeData";

export default function NewsletterSection() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="section is--overflow vertical-padding">
      <div className="container is--newsletter">
        <div className="newsletter-card">
          <div className="centered-text-block">
            <h2>Stay up to date<br />with AMC</h2>
            <p>Be informed about campus related news, events and much more.</p>
            <div className="newsletter-form w-form">
              {!submitted ? (
                <form
                  id="wf-form-Newsletter-Form"
                  name="wf-form-Newsletter-Form"
                  onSubmit={handleSubmit}
                  className="form-button-field-wrapper"
                >
                  <input
                    className="form-field w-input"
                    maxLength="256"
                    name="email"
                    placeholder="Enter your email"
                    type="email"
                    id="email-4"
                    required
                  />
                  <button type="submit" className="button is--white is--form w-button">
                    Submit
                  </button>
                </form>
              ) : (
                <div className="sucess-message w-form-done">
                  <div>Thank you! Your submission has been received!</div>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="contact-link-wrapper">
          <a href={`tel:${footerData.phone.replace(/\s/g, "")}`} className="contact-link w-inline-block">
            <div className="contact-link-container">
              <img
                src="https://cdn.prod.website-files.com/60d4da451b637b31ff311705/60d6f0d5d33b39b520f23404_phone-icon.svg"
                loading="lazy"
                alt=""
                className="contact-icon"
              />
              <div className="button-text">{footerData.phone}</div>
            </div>
          </a>
          <a href={`mailto:${footerData.email}`} className="contact-link w-inline-block">
            <div className="contact-link-container">
              <img
                src="https://cdn.prod.website-files.com/60d4da451b637b31ff311705/60d6f0d530047bb49fd6df2e_mail-icon.svg"
                loading="lazy"
                alt=""
                className="contact-icon"
              />
              <div className="button-text">{footerData.email}</div>
            </div>
          </a>
          <div className="social-media-wrapper">
            <a href={footerData.social.facebook} target="_blank" rel="noreferrer" className="socila-media-link w-inline-block">
              <img
                src="https://cdn.prod.website-files.com/60d4da451b637b31ff311705/60d583a598277c0461b60e68_facebook.svg"
                loading="lazy"
                alt=""
                className="social-media-icon"
              />
            </a>
            <a href={footerData.social.instagram} target="_blank" rel="noreferrer" className="socila-media-link w-inline-block">
              <img
                src="https://cdn.prod.website-files.com/60d4da451b637b31ff311705/628a4ba31971aeafd0039ed6_instagram.svg"
                loading="lazy"
                alt=""
                className="social-media-icon"
              />
            </a>
            <a href={footerData.social.youtube} target="_blank" rel="noreferrer" className="socila-media-link w-inline-block">
              <img
                src="https://cdn.prod.website-files.com/60d4da451b637b31ff311705/628d02861e930b66030ff6e7_youtube.svg"
                loading="lazy"
                alt=""
                className="social-media-icon"
              />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
