import React, { useEffect, useState } from 'react';
import '../css/Home.css';

import AOS from 'aos';
import 'aos/dist/aos.css';

import slide1 from '../assets/slide1.jpg';
import slide2 from '../assets/slide2.jpg';
import slide3 from '../assets/slide3.jpg';

import custom1 from '../assets/custom1.jpg';  // Replace with actual image paths
import custom2 from '../assets/custom2.jpg';

const slides = [
  { image: slide1, animation: 'fade-animation', text: 'Ancient Healing Wisdom' },
  { image: slide2, animation: 'zoom-animation', text: 'Balance Body, Mind & Spirit' },
  { image: slide3, animation: 'fade-animation', text: 'Authentic Ayurvedic Therapies' }
];

const customPackages = [
  {
    image: custom1,
    title: 'CUSTOMISE YOUR PACKAGE',
    description: 'Should you desire, you can always hand craft your own Ayurveda package with the approval of our doctor.',
    link: '#'
  },
  {
    image: custom2,
    title: '7 DAYS PACKAGE',
    description: 'Enjoy a short and blissful stay with us as you embark on your journey of healing.',
    link: '#'
  }
];

function Home() {
  const [loading, setLoading] = useState(true);
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    AOS.init({ duration: 1000, once: false });

    const allImages = document.querySelectorAll('img');
    let loadedCount = 0;

    const checkImagesLoaded = () => {
      loadedCount++;
      if (loadedCount === allImages.length) {
        setLoading(false);
      }
    };

    allImages.forEach((img) => {
      if (img.complete) {
        checkImagesLoaded();
      } else {
        img.addEventListener('load', checkImagesLoaded);
        img.addEventListener('error', checkImagesLoaded);
      }
    });
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % slides.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="home-container">
      {/* Slideshow Section */}
      <section id="home" className="hero">
        <div className="slideshow-container">
          {slides.map((slide, index) => (
            <div
              key={index}
              className={`slide ${index === currentIndex ? slide.animation : 'hidden-slide'}`}
            >
              <img src={slide.image} alt={`Slide ${index}`} className="hero-image" />
              <div className="slide-text-overlay">
                <h1>{slide.text}</h1>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Welcome Section */}
      <section className="welcome-section">
        <div className="welcome-content">
          <div className="welcome-image" data-aos="fade-right" />
          <div className="welcome-text" data-aos="fade-left">
            <h5>MINDFUL LUXURY IN SRI LANKA</h5>
            <h1>WELCOME TO Winlion Hospital</h1>
            <p>
              Uncover the incredible healing properties of the ancient arts of Ayurveda and Hela
              Wedakama (Sri Lankan Indigenous Medicine) as you embark on a personalised
              restorative journey at Winlion Hospital.
            </p>
            <p>
              Nestled in the former kingdom of Anuradhapura, our Ayurveda retreat in Sri Lanka
              is an oasis amidst the busy city. Under the guidance of renowned Ayurveda
              physician, Dr. Sarath Guanawardhana, our treatments programmes are designed to
              heal you from within and help you reconnect and rejuvenate mind, body and soul.
            </p>
            <p>
              Wherever you are on your lifelong journey, find personalised guidance and proven
              expertise to heal and inspire your way of life.
            </p>
            <a href="#about" className="learn-more-link">LEARN MORE ABOUT US</a>
          </div>
        </div>
      </section>

      {/* Custom Packages Section */}
      <section className="custom-packages-section">
        <div className="custom-packages-content" data-aos="fade-up">
          <h5>DISCOVER OUR COMPLETELY CUSTOMISABLE AYURVEDA TREATMENTS</h5>
          <h1>OUR CUSTOMISED PACKAGES</h1>
          <a href="#packages" className="explore-link">EXPLORE ALL</a>
          <div className="custom-packages-images">
            {customPackages.map((pkg, index) => (
              <img src={pkg.image} alt={pkg.title} key={index} />
            ))}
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

export default Home;
