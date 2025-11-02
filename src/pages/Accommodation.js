// src/pages/Accommodation.js
import React from "react";
import "../css/Accommodation.css";
import premierRoom from "../assets/premier-room.jpg";
import deluxeRoom from "../assets/deluxe-room.jpg";
import standardRoom from "../assets/standard-room.jpg";
import { useNavigate } from "react-router-dom"; // ✅ import

function Accommodation() {
    const navigate = useNavigate(); // ✅ hook

    return (
        <div className="accommodation-page">
            {/* Header Section */}
            <section className="accommodation-header">
                <h2>ACCOMMODATION</h2>
                <p>
                    Each of the 24 rooms at our medical and wellness resort in Sri Lanka
                    have been specially designed to aid in your journey of healing.
                    Our soothing spaces feature bespoke elements that have been designed
                    to help promote your transformative journey. From the homegrown
                    herbal tea packages available to the uniquely Sri Lankan furniture,
                    feel at home during your stay at Adithya Ayurveda.
                </p>
            </section>

            {/* Premier Room */}
            <section className="room-card">
                <div className="room-row">
                    <div className="room-col">
                        <img src={premierRoom} alt="Premier Room" className="room-img" />
                    </div>
                    <div className="room-col room-text">
                        <h3>PREMIER ROOM</h3>
                        <p>
                            Our Premier Rooms are the largest of our room categories.
                            Measuring 400 sq ft, and fitted with a king size bed and
                            private balcony, there's plenty of private space to relax
                            after your treatments.
                        </p>
                        <div className="amenities-box">
                            <h4>MODERN AMENITIES AND FEATURES</h4>
                            <ul>
                                <li>400 sq.ft.</li>
                                <li>24 hours room service</li>
                                <li>Private balcony</li>
                                <li>Bathtub</li>
                            </ul>
                            <div className="buttons">
                                <a href="#learnmore" className="learn-more">LEARN MORE</a>
                                <button
                                    className="book-now"
                                    onClick={() => navigate("/booking")} // ✅ navigate
                                >
                                    BOOK NOW
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Deluxe Room */}
            <section className="room-card">
                <div className="room-row">
                    <div className="room-col">
                        <img src={deluxeRoom} alt="Deluxe Room" className="room-img" />
                    </div>
                    <div className="room-col room-text">
                        <h3>DELUXE ROOM</h3>
                        <p>
                            Offering more space, our Deluxe Rooms are the perfect place
                            for you to rest and recover after a day of treatments.
                            Equipped with a king size bed, which can be converted into a
                            twin bed should you desire, soothe your mind, body and soul.
                        </p>
                        <div className="amenities-box">
                            <h4>MODERN AMENITIES AND FEATURES</h4>
                            <ul>
                                <li>450 sq.ft.</li>
                                <li>24 hours room service</li>
                                <li>Private balcony</li>
                                <li>Convertible king/twin bed</li>
                            </ul>
                            <div className="buttons">
                                <a href="#learnmore" className="learn-more">LEARN MORE</a>
                                <button
                                    className="book-now"
                                    onClick={() => navigate("/booking")}
                                >
                                    BOOK NOW
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Standard Room */}
            <section className="room-card">
                <div className="room-row">
                    <div className="room-col">
                        <img src={standardRoom} alt="Standard Room" className="room-img" />
                    </div>
                    <div className="room-col room-text">
                        <h3>STANDARD ROOM</h3>
                        <p>
                            Our Standard Rooms provide a cozy retreat for guests looking
                            for comfort and simplicity. Perfect for solo travelers or couples,
                            these rooms offer all the essentials needed for a relaxing stay.
                        </p>
                        <div className="amenities-box">
                            <h4>MODERN AMENITIES AND FEATURES</h4>
                            <ul>
                                <li>300 sq.ft.</li>
                                <li>24 hours room service</li>
                                <li>Private balcony</li>
                                <li>Queen size bed</li>
                            </ul>
                            <div className="buttons">
                                <a href="#learnmore" className="learn-more">LEARN MORE</a>
                                <button
                                    className="book-now"
                                    onClick={() => navigate("/booking")}
                                >
                                    BOOK NOW
                                </button>
                            </div>
                        </div>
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

export default Accommodation;
