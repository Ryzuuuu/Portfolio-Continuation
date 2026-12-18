import PropTypes from "prop-types";
import { Asterisk } from "lucide-react";

/** The self-portrait: a photo inside a manga panel. `children` render inside the frame (e.g. overlays). */
export function MangaPortrait({ children = null }) {
  return (
    <div
      className="portrait-frame"
      aria-label="Photo of Neelabja Mukhopadhyay in a manga panel"
      role="img"
    >
      <div className="portrait-frame__caption">FIG. 01 / THE BUILDER</div>
      {/* prettier-ignore */}
      <svg className="portrait-art" viewBox="0 0 480 560" fill="none" aria-hidden="true">
        <defs>
          <pattern id="dots" width="8" height="8" patternUnits="userSpaceOnUse">
            <circle cx="2" cy="2" r="1.2" fill="#171715" />
          </pattern>
          <clipPath id="portraitClip">
            <path d="M84 82h311v400H84z" />
          </clipPath>
        </defs>
        <path d="M60 56h348v448H60z" fill="#E9E2D7" stroke="#171715" strokeWidth="3" />
        <path d="M281 56h127v205H281z" fill="url(#dots)" />
        <path d="M84 82h311v400H84z" fill="#F5F1E9" />
        <g clipPath="url(#portraitClip)">
          <g className="portrait-photo">
            <image href="/portrait.webp" x="84" y="82" width="311" height="400" preserveAspectRatio="xMidYMid slice" />
          </g>
          {/* manga screentone laid over the photo; it sweeps on hover */}
          <path className="portrait-tone" d="M84 82h311v400H84z" fill="url(#dots)" />
          <path className="portrait-scan" d="M84 82h311v6H84z" />
        </g>
        <path d="M84 82h311v400H84z" stroke="#171715" strokeWidth="3" />
        {/* face lock: brackets draw in around the face, then the tag slaps on */}
        <g className="portrait-lock">
          <path d="M171 166v-18h20M293 148h20v18M313 293v18h-20M191 311h-20v-18" stroke="#E95438" strokeWidth="3.5" strokeLinecap="square" pathLength="1" />
          <g className="portrait-lock__tag">
            <path d="M171 315h96v15h-96z" fill="#E95438" />
            <text x="176" y="326" fill="#F5F1E9">SUBJECT 01 · 0.99</text>
          </g>
        </g>
        <path d="M60 504h348" stroke="#171715" strokeWidth="3" />
        <path d="M73 72h9m-9 0v9m313-9h-9m9 0v9M73 490h9m-9 0v-9m313 9h-9m9 0v-9" stroke="#E95438" strokeWidth="4" />
      </svg>
      <div className="portrait-note">
        <Asterisk size={16} aria-hidden="true" /> CURRENTLY MAKING GOOD THINGS
      </div>
      <span className="portrait-stamp">
        創<br />作
      </span>
      {/* Zero-size anchors on each eye in the photo (SVG ~209.8,213.7 and 269.2,214.6);
          the scroll zoom measures them, so they follow the frame's rotation. */}
      <i className="portrait-eye portrait-eye--left" aria-hidden="true" />
      <i className="portrait-eye portrait-eye--right" aria-hidden="true" />
      {children}
    </div>
  );
}

MangaPortrait.propTypes = {
  children: PropTypes.node,
};
