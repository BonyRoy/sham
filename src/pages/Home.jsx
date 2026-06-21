import { useEffect, useState } from "react";
import { CloseCircle, Maximize4 } from "iconsax-reactjs";
import Accordion from "../components/Accordion";
import TestimonialCarousel from "../components/TestimonialCarousel";
import "./Home.css";

const services = [
  {
    id: "material-testing",
    title: "Material Testing",
    tag: "Lab Analysis",
    image: "/MATERIALTESTING.avif",
    description:
      "Comprehensive testing of metals, alloys, and engineering materials with precise, NABL-accredited procedures and reliable reporting for quality assurance.",
    points: [
      "Chemical & mechanical property testing",
      "Metallography and microstructure analysis",
      "Corrosion and failure investigation",
    ],
  },
  {
    id: "civil-testing",
    title: "Civil Testing & Structural Audit",
    tag: "Infrastructure",
    image: "/CIVILTESTING.avif",
    description:
      "On-site and laboratory evaluation of concrete, soil, and structures to assess strength, durability, and compliance with project and safety standards.",
    points: [
      "Concrete and cement testing",
      "Structural health assessment",
      "Site inspection and audit reporting",
    ],
  },
  {
    id: "ndt",
    title: "NDT",
    tag: "Non-Destructive",
    image: "/NDT.avif",
    description:
      "Advanced non-destructive testing methods to detect internal defects without damaging components, ensuring operational safety and performance.",
    points: [
      "Ultrasonic and radiographic testing",
      "Magnetic particle & dye penetrant inspection",
      "In-service component evaluation",
    ],
  },
];

const stats = [
  { value: "1,20,000+", label: "Completed Tests" },
  { value: "7,500+", label: "Happy Customers" },
  { value: "4.6", label: "Star Ratings" },
  { value: "4", label: "Project Success Locations" },
];

const testimonials = [
  {
    id: "rutvik-kulkarni",
    name: "Rutvik Kulkarni",
    role: "QC Engineer, New Age Fab Technologies",
    description:
      "I am Rutvik Kulkarni, QC engineer at New Age Fab Technologies Pvt. Ltd. Surat. We had an excellent experience with Soham Analytical services. The Helium leak testing was carried out professionally with accurate results and clear reporting. We are fully satisfied with the service quality and would highly recommend them for reliable testing services.",
  },
  {
    id: "vishal-kaware",
    name: "Vishal Kaware",
    role: "Third-Party Inspection Engineer",
    description:
      "Visited Soham Lab, Rabale as a third-party inspection engineer. The laboratory is well-organized, clean, and maintained as per required standards. Staff was cooperative and supportive during the inspection process. Documentation, procedures, and overall lab practices appeared systematic and satisfactory. Good compliance and professional working environment.",
  },
  {
    id: "harshad-utekar",
    name: "Harshad Utekar",
    role: "Verified Client",
    description:
      "Professional & Appreciative. Excellent experience with this NABL-accredited laboratory. The team is highly professional, cooperative, and technically competent. Testing was carried out as per standards and reports were delivered on time with complete accuracy. Very reliable service and supportive staff. Highly recommended.",
  },
];

const Home = () => {
  const [isHeroImageOpen, setIsHeroImageOpen] = useState(false);

  useEffect(() => {
    if (!isHeroImageOpen) return;

    const onKeyDown = (event) => {
      if (event.key === "Escape") setIsHeroImageOpen(false);
    };

    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [isHeroImageOpen]);

  return (
    <div className="home-page">
      <section className="home-hero">
        <div className="home-hero-glow" aria-hidden="true" />

        <div className="home-hero-content">
          <span className="home-hero-badge">NABL Accredited</span>

          <h1 className="home-hero-title">
            NABL ACCREDITED MATERIAL TESTING LABORATORY
          </h1>

          <div className="home-hero-divider" aria-hidden="true" />

          <p className="home-hero-subtitle">
            One of the advanced Metal Testing Laboratory Located in Navi Mumbai,
            Thane City, Taloja MIDC & Kolhapur
          </p>
        </div>

        <div className="home-hero-image-wrap">
          <img
            src="/BAGROUND.avif"
            alt="Soham Analytical laboratory locations across Maharashtra"
            className="home-hero-image"
          />
          <button
            type="button"
            className="home-hero-fullscreen-btn"
            onClick={() => setIsHeroImageOpen(true)}
            aria-label="View laboratory locations image full screen"
          >
            <Maximize4 size={16} color="currentColor" variant="Linear" />
          </button>
        </div>
      </section>

      {isHeroImageOpen && (
        <div
          className="home-hero-preview"
          role="dialog"
          aria-modal="true"
          aria-label="Laboratory locations image preview"
          onClick={() => setIsHeroImageOpen(false)}
        >
          <button
            type="button"
            className="home-hero-preview-close"
            onClick={() => setIsHeroImageOpen(false)}
            aria-label="Close preview"
          >
            <CloseCircle size={28} color="currentColor" variant="Bold" />
          </button>
          <img
            src="/BAGROUND.avif"
            alt="Soham Analytical laboratory locations across Maharashtra"
            className="home-hero-preview-image"
            onClick={(event) => event.stopPropagation()}
          />
        </div>
      )}

      <section className="home-services">
        <div className="home-services-header">
          <h2 className="home-services-title">Our Services</h2>
          <div className="home-services-divider" aria-hidden="true" />
          <p className="home-services-intro">
            Explore our core testing capabilities through a clean, expandable
            view designed for quick understanding.
          </p>
        </div>

        <Accordion items={services} />
      </section>

      <section className="home-about">
        <div className="home-about-grid">
          <div className="home-about-content">
            <h2 className="home-about-title">About</h2>
            <div className="home-about-divider" aria-hidden="true" />

            <p className="home-about-text">
              More than 14 years ago, Soham revolutionized the Metal Testing
              industry with data and technology. Today we are the fastest test
              certificate-delivering laboratory, committed to bringing
              ingenuity, simplicity and humanity to testing services.
            </p>
          </div>

          <div className="home-about-image-wrap">
            <div className="home-about-image-glow" aria-hidden="true" />
            <img
              src="/aboutimage.avif"
              alt="Soham Analytical laboratory team at work"
              className="home-about-image"
            />
          </div>
        </div>

        <div className="home-stats">
          {stats.map((stat, index) => (
            <div
              key={stat.label}
              className="home-stat-card"
              style={{ "--stat-index": index }}
            >
              <span className="home-stat-value">{stat.value}</span>
              <span className="home-stat-label">{stat.label}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="home-testimonials">
        <div className="home-testimonials-header">
          <h2 className="home-testimonials-title">What People Say</h2>
          <div className="home-testimonials-divider" aria-hidden="true" />
          <p className="home-testimonials-intro">
            Real feedback from clients who trust our testing services.
          </p>
        </div>

        <TestimonialCarousel items={testimonials} interval={10000} />
      </section>
    </div>
  );
};

export default Home;
