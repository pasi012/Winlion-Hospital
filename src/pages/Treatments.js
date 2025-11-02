import React from "react";
import "../css/Treatments.css";
import treatment1 from "../assets/treatment1.jpg";
import treatment2 from "../assets/treatment2.jpg";
import treatment3 from "../assets/treatment3.jpg";

function Treatments() {
  const treatments = [
    {
      img: treatment1,
      title: "CARDIAC DISEASES",
      description:
        "To address specific cardiac issues, the Doctor will recommend a combination of Ayurvedic treatments such as Sarvanga Abhyanga (full body massage) and Hrud Pattu (herbal paste application).",
      details: [
        { label: "Minimum duration", value: "7 nights" },
        { label: "Yoga & Meditation", value: "included" },
      ],
    },
    {
      img: treatment2,
      title: "ARTHRITIS & ORTHOPAEDIC DISEASES",
      description:
        "To treat arthritis and other orthopaedic diseases, guests will be recommended to undergo treatment such as Sarvanga Abhyanga (full body massage) and Sweda Karma (steam bath).",
      details: [
        { label: "Minimum duration", value: "7 nights" },
        { label: "Yoga & Meditation", value: "Daily sessions" },
      ],
    },
    {
      img: treatment3,
      title: "LIVER DISEASES",
      description:
        "Guests with this common condition will be given a customised diet plan, and will also undergo treatments such as Pattu, where a herbal paste is applied and bandaged on the affected area.",
      details: [
        { label: "Minimum duration", value: "5 nights" },
        { label: "Yoga & Meditation", value: "Daily sessions" },
      ],
    },
  ];

  return (
    <div className="treatments-page">
      {/* Header Section */}
      <section className="treatments-header">
        <h2>TREATMENTS AT Winlion Hospital</h2>
        <p>
          Experience the best Ayurveda treatments in Sri Lanka at Winlion Hospital. Discover our
          range of treatment programmes which are tailor made to help you achieve your personal
          health and wellness goals. Under the careful supervision of our Ayurvedic physicians,
          we offer a holistic approach towards treating our guests. From personalised meal plans
          to the traditional Sri Lankan medicine used for your treatments, let us help you on
          your transformative journey.
        </p>
      </section>

      {/* Grid Section */}
      <h3 className="treatments-subtitle">TREATMENTS</h3>
      <section className="treatments-grid">
        {treatments.map((treat, index) => (
          <div className="treatment-card" key={index}>
            <div className="treatment-image">
              <img src={treat.img} alt={treat.title} />
              <div className="play-overlay">▶ PLAY VIDEO</div>
            </div>
            <div className="treatment-info">
              <h4>{treat.title}</h4>
              <p>{treat.description}</p>
              <ul>
                {treat.details.map((detail, i) => (
                  <li key={i}>
                    <strong>{detail.label}:</strong> {detail.value}
                  </li>
                ))}
              </ul>
              <a href="#readmore" className="read-more">
                READ MORE
              </a>
            </div>
          </div>
        ))}
      </section>

      {/* WhatsApp Floating Button */}
      <a
        href="https://wa.me/94762307765"
        className="whatsapp-fab"
        target="_blank"
        rel="noopener noreferrer"
      >
        <img
          src="https://upload.wikimedia.org/wikipedia/commons/thumb/6/6b/WhatsApp.svg/512px-WhatsApp.svg.png"
          alt="WhatsApp"
          className="whatsapp-icon"
        />
      </a>
    </div>
  );
}

export default Treatments;
