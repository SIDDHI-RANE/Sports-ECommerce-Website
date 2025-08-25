
import React, { useState, useEffect } from 'react';

const slides = [
  {
    id: 1,
    title: 'Get Ready for Football Season',
    subtitle: 'Top gear from Kipsta',
    image: '/src/assets/hero3.png',
  },
  {
    id: 2,
    title: 'Cycle into Fitness',
    subtitle: 'High performance bikes and accessories',
    image: '/src/assets/cycle.jpg',
  },
  {
    id: 3,
    title: 'Badminton',
    subtitle: 'Sports essentials for every Indian',
    image: '/src/assets/badminton.jpg',
  },
  {
    id: 4,
    title: 'Trekking Essentials',
    subtitle: 'Shoes, bags and jackets built for the Trekking',
    image: '/src/assets/treking.jpg',
  },
];

const HeroSlider = () => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 5000); // 5 seconds
    return () => clearInterval(interval);
  }, []);

  const goToSlide = (index) => {
    setCurrent(index);
  };

  return (
    <div className="relative w-full overflow-hidden h-[300px] sm:h-[450px]">
      {slides.map((slide, index) => (
        <div
          key={slide.id}
          className={`absolute w-full h-full transition-opacity duration-1000 ease-in-out ${
            index === current ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <img
            src={slide.image}
            alt={slide.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gray bg-opacity-40 flex flex-col justify-center items-start px-8 sm:px-16">
            <h2 className="text-amber-700 text-2xl sm:text-4xl font-bold">
              {slide.title}
            </h2>
            <p className="text-amber-700 text-md sm:text-lg mt-2">{slide.subtitle}</p>
          </div>
        </div>
      ))}

      {/* Navigation Dots */}
      <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`w-3 h-3 rounded-full ${
              index === current ? 'bg-white' : 'bg-gray-400'
            }`}
          ></button>
        ))}
      </div>
    </div>
  );
};

export default HeroSlider;
