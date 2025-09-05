import React, { useEffect, useRef } from 'react';
import { Button } from './ui/Button';
import './TrendingCarousel.css';

const TrendingCarousel = ({ internships }) => {
  const marqueeRef = useRef(null);

  // Only use unique internships for the marquee
  const loopInternships = internships;

  useEffect(() => {
    // Optional: Pause on hover logic can be added here
  }, []);

  return (
    <div className="trending-carousel overflow-hidden py-8">
      <div className="relative w-full">
        <div className="animate-marquee flex gap-4 w-max" ref={marqueeRef}>
          {loopInternships.map((internship, idx) => (
            <div
              key={idx}
              className="p-4 rounded-lg shadow-lg w-[220px] flex-shrink-0 bg-white hover:scale-105 transition-transform duration-300"
              style={{ margin: '0 8px' }}
            >
              <h3 className="internship-title text-lg font-bold text-[#006A71] mb-2" style={{ position: 'relative' }}>
                {internship.title}
              </h3>
              <div className="internship-details text-sm text-gray-700 mb-2">
                <span className="block font-semibold">{internship.company}</span>
                <span className="block">{internship.location}</span>
                <span className="block">{internship.salary}</span>
              </div>
              <Button className="internship-apply-btn filled-btn w-full py-2 rounded bg-[#63D7C7] text-white font-semibold hover:bg-[#048C91] transition-colors duration-300" onClick={() => window.location.href = '/login'}>
                Apply Now
              </Button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TrendingCarousel;
