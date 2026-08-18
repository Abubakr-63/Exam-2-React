import React, { useState } from 'react';

const testimonials = [
  {
    id: 1,
    text: '"We have been working with Positivus for the past year and have seen a significant increase in website traffic and leads as a result of their efforts. The team is professional, responsive, and truly cares about the success of our business. We highly recommend Positivus to any company looking to grow their online presence."',
    name: 'John Smith',
    role: 'Marketing Director at XYZ Corp'
  },
  {
    id: 2,
    text: '"We have been working with Positivus for the past year and have seen a significant increase in website traffic and leads as a result of their efforts. The team is professional, responsive, and truly cares about the success of our business. We highly recommend Positivus to any company looking to grow their online presence."',
    name: 'John Smith',
    role: 'Marketing Director at XYZ Corp'
  },
  {
    id: 3,
    text: '"We have been working with Positivus for the past year and have seen a significant increase in website traffic and leads as a result of their efforts. The team is professional, responsive, and truly cares about the success of our business. We highly recommend Positivus to any company looking to grow their online presence."',
    name: 'John Smith',
    role: 'Marketing Director at XYZ Corp'
  },
  {
    id: 4,
    text: '"We have been working with Positivus for the past year and have seen a significant increase in website traffic and leads as a result of their efforts. The team is professional, responsive, and truly cares about the success of our business. We highly recommend Positivus to any company looking to grow their online presence."',
    name: 'John Smith',
    role: 'Marketing Director at XYZ Corp'
  },
  {
    id: 5,
    text: '"We have been working with Positivus for the past year and have seen a significant increase in website traffic and leads as a result of their efforts. The team is professional, responsive, and truly cares about the success of our business. We highly recommend Positivus to any company looking to grow their online presence."',
    name: 'John Smith',
    role: 'Marketing Director at XYZ Corp'
  }
];

export default function TestimonialSlider() {
  const [activeIndex, setActiveIndex] = useState(1);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
  };

  return (
    <div className="w-full max-w-7xl mx-auto bg-[#191A23] p-10 sm:p-16 rounded-[45px] overflow-hidden select-none">
      <div className="relative flex justify-center items-start gap-10 min-h-[320px] transition-transform duration-500 ease-in-out">
        {testimonials.map((item, index) => {
          let position = 'translate-x-full opacity-30 scale-95 hidden lg:block';
          
          if (index === activeIndex) {
            position = 'translate-x-0 opacity-100 z-10';
          } else if (index === (activeIndex - 1 + testimonials.length) % testimonials.length) {
            position = '-translate-x-2/3 opacity-30 scale-95 hidden md:block';
          } else if (index === (activeIndex + 1) % testimonials.length) {
            position = 'translate-x-2/3 opacity-30 scale-95 hidden md:block';
          } else {
            return null;
          }

          return (
            <div
              key={item.id}
              className={`w-full max-w-[600px] flex-shrink-0 transition-all duration-500 ${position}`}
            >
              <div className="relative border border-[#B9FF66] rounded-[45px] p-8 sm:p-12 text-white text-sm sm:text-base leading-relaxed">
                {item.text}
                <div className="absolute -bottom-[21px] left-[60px] w-10 h-10 border-r border-b border-[#B9FF66] bg-[#191A23] rotate-45" />
              </div>
              
              <div className="mt-8 ml-[75px]">
                <h4 className="text-[#B9FF66] font-medium text-base sm:text-lg">{item.name}</h4>
                <p className="text-white text-sm opacity-80 mt-1">{item.role}</p>
              </div>
            </div>
          );
        })}
      </div>

      <div className="flex items-center justify-between max-w-[550px] mx-auto mt-14 px-4">
        <button
          onClick={handlePrev}
          className="text-white hover:text-[#B9FF66] transition-colors text-2xl focus:outline-none"
        >
          ←
        </button>

        <div className="flex items-center gap-2">
          {testimonials.map((_, index) => (
            <button
              key={index}
              onClick={() => setActiveIndex(index)}
              className="focus:outline-none"
            >
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://w3.org">
                <path
                  d="M7 0L8.8541 5.1459L13.6574 5.3459L9.9045 8.3541L11.1231 13.5041L7 10.5L2.87688 13.5041L4.0955 8.3541L0.342604 5.3459L5.1459 5.1459L7 0Z"
                  fill={index === activeIndex ? '#B9FF66' : '#FFFFFF'}
                />
              </svg>
            </button>
          ))}
        </div>

        <button
          onClick={handleNext}
          className="text-white hover:text-[#B9FF66] transition-colors text-2xl focus:outline-none"
        >
          →
        </button>
      </div>
    </div>
  );
}
