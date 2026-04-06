import { useState } from "react";
import "./cursorSpotlight.css";
import { buildClipPath, getRelativeMousePosition } from "./helpers";

function CursorSpotlightImage({
  baseImage,
  revealImage,
  radius = 100,
  baseAlt = "Imagem base",
  revealAlt = "Imagem revelada",
  className = "",
}) {
  const [maskPosition, setMaskPosition] = useState({ x: -9999, y: -9999 });
  const [isHoveringImage, setIsHoveringImage] = useState(false);

  const handleImageMouseMove = (event) => {
    setMaskPosition(getRelativeMousePosition(event));
  };

  return (
    <div
      className={`cr-image-frame ${className}`.trim()}
      onMouseMove={handleImageMouseMove}
      onMouseEnter={() => setIsHoveringImage(true)}
      onMouseLeave={() => setIsHoveringImage(false)}
    >
      <img
        src={baseImage}
        alt={baseAlt}
        className="cr-preview-image cr-base-image"
      />
      <img
        src={revealImage}
        alt={revealAlt}
        className="cr-preview-image cr-overlay-image"
        style={{ clipPath: buildClipPath(isHoveringImage, radius, maskPosition) }}
      />
      {isHoveringImage ? (
        <div
          className="cr-cursor-area"
          style={{
            left: `${maskPosition.x}px`,
            top: `${maskPosition.y}px`,
            width: `${radius * 2}px`,
            height: `${radius * 2}px`,
          }}
        />
      ) : null}
    </div>
  );
}

export default CursorSpotlightImage;
