import React from "react";
import "../css/Doctors.css";
import doctorImg from "../assets/doctor.png"; // replace with your actual image

function Doctors() {
  return (
    <div className="doctors-page">
      {/* Header Section */}
      <section className="doctors-header">
        <h2>OUR DOCTORS</h2>
        <p>
          Our team of highly specialised doctors will be at the centre of your stay with us.
          Ayurveda, which roughly translates to <em>‘the Science of Life’</em>, is a holistic medical
          practice that aims to bring a sense of balance to your life.
        </p>
        <p>
          Through the use of traditional Hela Wedakama plant-based medicine and changes to aspects
          of your daily life, such as diet and exercise, our doctors will help you realign the three
          pillars of body, mind and soul.
        </p>
      </section>

      {/* Doctor Card */}
      <section className="doctor-card">
        <div className="doctor-row">
          {/* Image */}
          <div className="doctor-col">
            <img src={doctorImg} alt="Doctor treating patient" className="doctor-img" />
          </div>

          {/* Text */}
          <div className="doctor-col doctor-text">
            <h4>CONSULTANT AYURVEDIC DOCTOR</h4>
            <h3>DR. S. S. GUNAWARDHANA</h3>
            <p>
              Dr. Sarath Somasiri Gunawardhana, is a world-renowned Ayurveda physician in Sri Lanka.
              Having over 40 years of experience in his field, Dr. S. S. Gunawardhana has developed
              revolutionary methods of treatment. These treatments are especially effective in areas
              such as cardio-vascular diseases, female and male infertility, arthritis, diabetes,
              and neurological diseases.
            </p>
            <a href="#learnmore" className="learn-more">LEARN MORE</a>
          </div>
        </div>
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

export default Doctors;
