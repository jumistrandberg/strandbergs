import { images } from "../images";
import "../styles/site-image.css";

const PictureIcon = () => (
  <svg
    width="32"
    height="32"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <rect x="3" y="4" width="18" height="16" rx="2" />
    <circle cx="9" cy="10" r="1.75" />
    <path d="M21 16l-5-5-8 9" />
  </svg>
);

/**
 * Shows the photo for `slot` (see src/images.js) or a placeholder if none yet.
 * aspect: CSS aspect-ratio, e.g. "16 / 10"
 * round:  circular crop (portraits)
 */
const SiteImage = ({ slot, aspect = "4 / 3", round = false, className = "" }) => {
  const image = images[slot];
  if (!image) return null;

  return (
    <figure
      className={`site-image ${round ? "site-image--round" : ""} ${className}`}
      style={{ aspectRatio: aspect }}
    >
      {image.src ? (
        <img src={image.src} alt={image.alt} loading="lazy" decoding="async" />
      ) : (
        <div className="site-image-placeholder" role="img" aria-label={image.alt}>
          <PictureIcon />
          <span className="site-image-label">{image.label}</span>
        </div>
      )}
    </figure>
  );
};

export default SiteImage;
