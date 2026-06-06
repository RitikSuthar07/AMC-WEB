import React, { useRef } from "react";
import { youtubeVideoId } from "../data/homeData";

export default function VideoPopup({ visible, onClose }) {
  return (
    <div className="video-popup" style={{ display: visible ? "flex" : "none" }}>
      <div className="video-wrapper">
        <a
          href="#"
          className="menu-button-close is--video pause-video w-inline-block"
          onClick={(e) => { e.preventDefault(); onClose(); }}
        >
          <img
            src="https://cdn.prod.website-files.com/60d4da451b637b31ff311705/60d8548d23d85bee10639ac8_close-menu-white.svg"
            loading="lazy"
            alt=""
            className="menu-icon"
          />
          <div className="text-block">Close</div>
        </a>
        <div id="video" className="video w-embed w-iframe">
          {visible && (
            <iframe
              className="youtube-video"
              width="100%"
              height="100%"
              src={`https://www.youtube.com/embed/${youtubeVideoId}?enablejsapi=1&version=3&playerapiid=ytplayer&autoplay=1`}
              title="AMC Video"
              frameBorder="0"
              allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          )}
        </div>
      </div>
    </div>
  );
}
