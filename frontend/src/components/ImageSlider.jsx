import React, { useState, useRef, useEffect } from "react";
// Import your local custom image directly from your assets folder
import travelJavid from "../assets/travel_javid.png";
import "../styles/ImageSlider.css";

function ImageSlider({ 
  // Configured with your asset as the default live layout view
  beforeImage = travelJavid, 
  
  // Placeholder image for the secondary/after layer comparison view
  afterImage = "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=800" 
}) {
  const [sliderPosition, setSliderPosition] = useState(50); // percentage (0 to 100)
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef(null);

  const handleMove = (clientX) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    let percentage = (x / rect.width) * 100;
    
    // Bounds tracking check
    if (percentage < 0) percentage = 0;
    if (percentage > 100) percentage = 100;
    
    setSliderPosition(percentage);
  };

  const handlePointerDown = (e) => {
    e.preventDefault();
    setIsDragging(true);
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
      >
        {/* Underlay / After State Image */}
        <img 
          src={afterImage} 
          alt="After look" 
          className="slider-image image-after" 
          draggable="false"
        />

        {/* Overlay / Before State Image Wrapper */}
        <div 
          className="image-before-wrapper" 
          style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
        >
          <img 
            src={beforeImage} 
            alt="Before look" 
            className="slider-image image-before" 
            draggable="false"
          />
        </div>

        {/* Draggable Split Divider Line & Handle Controls */}
        <div 
          className="slider-divider-line" 
          style={{ left: `${sliderPosition}%` }}
        >
          <div className="slider-handle-button">
            <span className="arrow-left">&lt;</span>
            <span className="arrow-right">&gt;</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ImageSlider;