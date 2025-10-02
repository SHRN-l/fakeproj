// ImageSlideshow.js
import React, { useState, useEffect } from 'react';

const ImageSlideshow = ({ images, interval = 2000, link }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prevIndex) =>
        prevIndex === images.length - 1 ? 0 : prevIndex + 1
      );
    }, interval);

    return () => clearInterval(timer);
  }, [images.length, interval]);

  return (
    <a href={link} rel="noopener noreferrer">
      <div className="image-slideshow">
        <img src={images[currentIndex]} alt={`Slide ${currentIndex}`} />
      </div>
    </a>
  );
};

export default ImageSlideshow;
