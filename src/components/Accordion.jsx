import { useState } from "react";
import "./Accordion.css";

const Accordion = ({ items, defaultOpen = -1 }) => {
  const [openIndex, setOpenIndex] = useState(defaultOpen);

  const toggleItem = (index) => {
    setOpenIndex((current) => (current === index ? -1 : index));
  };

  return (
    <div className="accordion">
      {items.map((item, index) => {
        const isOpen = openIndex === index;

        return (
          <div
            key={item.id}
            className={`accordion-item ${isOpen ? "open" : ""}`}
            style={{ "--item-index": index }}
          >
            <button
              type="button"
              className="accordion-trigger"
              onClick={() => toggleItem(index)}
              aria-expanded={isOpen}
            >
              <span className="accordion-index">
                {String(index + 1).padStart(2, "0")}
              </span>

              <span className="accordion-title-wrap">
                <span className="accordion-title">{item.title}</span>
                {item.tag && (
                  <span className="accordion-tag">{item.tag}</span>
                )}
              </span>

              <span className="accordion-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none">
                  <path
                    d="M6 9l6 6 6-6"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
            </button>

            <div
              className={`accordion-panel ${isOpen ? "open" : ""}`}
              aria-hidden={!isOpen}
            >
              <div className="accordion-panel-inner">
                <div className="accordion-panel-content">
                  <div className="accordion-panel-body">
                    {item.image && (
                      <div className="accordion-image-wrap">
                        <img
                          src={item.image}
                          alt={item.title}
                          className="accordion-image"
                        />
                      </div>
                    )}

                    <div className="accordion-panel-text">
                      <p className="accordion-description">{item.description}</p>

                      {item.points && (
                        <ul className="accordion-points">
                          {item.points.map((point) => (
                            <li key={point}>{point}</li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default Accordion;
