import React, { useState, useRef, useEffect } from "react";
import travelJavid from "../assets/travel_javid.png";
import "../styles/ImageSlider.css";

function ImageSlider({
  beforeImage = travelJavid,

  afterImage =
    "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=800",
}) {
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);

  const containerRef = useRef(null);

  const handleMove = (clientX) => {
    if (!containerRef.current) return;

    const rect = containerRef.current.getBoundingClientRect();

    const x = clientX - rect.left;

    let percentage = (x / rect.width) * 100;

    percentage = Math.max(0, Math.min(100, percentage));

    setSliderPosition(percentage);
  };

  const handlePointerDown = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleKeyDown = (e) => {
    if (e.key === "ArrowLeft") {
      setSliderPosition((prev) => Math.max(prev - 2, 0));
    }

    if (e.key === "ArrowRight") {
      setSliderPosition((prev) => Math.min(prev + 2, 100));
    }
  };

  useEffect(() => {
    const handlePointerMove = (e) => {
      if (!isDragging) return;

      handleMove(e.clientX);
    };

    const handlePointerUp = () => {
      setIsDragging(false);
    };

    if (isDragging) {
      window.addEventListener("pointermove", handlePointerMove);
      window.addEventListener("pointerup", handlePointerUp);
    }

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerup", handlePointerUp);
    };
  }, [isDragging]);

  return (
    <div className="slider-wrapper">
      <div
        ref={containerRef}
        className={`slider-container ${isDragging ? "dragging" : ""}`}
        onPointerDown={handlePointerDown}
        onKeyDown={handleKeyDown}
        tabIndex={0}
        role="slider"
        aria-label="Website before and after comparison"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(sliderPosition)}
      >
        {/* Background Image */}
        <img
          src={afterImage}
          alt="Modern responsive website design preview"
          className="slider-image image-after"
          loading="lazy"
          decoding="async"
          draggable="false"
        />

        {/* Foreground Image */}
        <div
          className="image-before-wrapper"
          style={{
            clipPath: `inset(0 ${100 - sliderPosition}% 0 0)`,
          }}
        >
          <img
            src={beforeImage}
            alt="SK Web Solutions project - Javid Tours & Travels website"
            className="slider-image image-before"
            loading="eager"
            decoding="async"
            draggable="false"
          />
        </div>

        {/* Slider Handle */}
        <div
          className="slider-divider-line"
          style={{
            left: `${sliderPosition}%`,
          }}
        >
          <div
            className="slider-handle-button"
            aria-hidden="true"
          >
            <span className="arrow-left">&lt;</span>
            <span className="arrow-right">&gt;</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ImageSlider;