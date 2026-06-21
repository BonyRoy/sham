import { useEffect, useState } from "react";
import "./TestimonialCarousel.css";

const TestimonialCarousel = ({ items, interval = 10000 }) => {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (items.length <= 1) {
      return undefined;
    }

    const timer = setInterval(() => {
      setActiveIndex((current) => (current + 1) % items.length);
    }, interval);

    return () => clearInterval(timer);
  }, [interval, items.length]);

  const activeItem = items[activeIndex];

  return (
    <div className="testimonial-carousel">
      <div key={activeItem.id} className="testimonial-carousel-card">
        <span className="testimonial-quote" aria-hidden="true">
          “
        </span>

        <p className="testimonial-text">{activeItem.description}</p>

        <div className="testimonial-author">
          <span className="testimonial-name">{activeItem.name}</span>
          {activeItem.role && (
            <span className="testimonial-role">{activeItem.role}</span>
          )}
        </div>
      </div>

      {items.length > 1 && (
        <div className="testimonial-dots" role="tablist" aria-label="Testimonials">
          {items.map((item, index) => (
            <button
              key={item.id}
              type="button"
              className={`testimonial-dot ${activeIndex === index ? "active" : ""}`}
              onClick={() => setActiveIndex(index)}
              aria-label={`Show testimonial from ${item.name}`}
              aria-selected={activeIndex === index}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default TestimonialCarousel;
