import React from "react";
import { footerData } from "../data/homeData";

export default function Footer() {
  return (
    <div className="section is--overflow">
      <div className="container">
        <div className="footer-flex">
          <div className="footer-column">
            <a href="#" className="w-inline-block">
              <img
                src={footerData.logo}
                loading="lazy"
                width="132"
                sizes="132px"
                alt="AMC White Logo"
                className="amc-logo-footer"
              />
            </a>
          </div>

          {footerData.columns.map((col, i) => (
            <div key={i} className="footer-column">
              <div className="footer-heading">{col.heading}</div>
              {col.links.map((link, j) => (
                <a key={j} href={link.href} className="footer-link w-inline-block">
                  <div className="button-text">{link.label}</div>
                </a>
              ))}
            </div>
          ))}
        </div>
        <div className="copyright">{footerData.copyright}</div>
      </div>
    </div>
  );
}
