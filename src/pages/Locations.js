import React from "react";
import "../css/Locations.css";
import colomboImg from "../assets/colombo.jpg";   // replace with actual image
import herbalImg from "../assets/herbal.jpg";     // replace with actual image
import galleImg from "../assets/galle.jpg";       // replace with actual image

function Locations() {
    return (
        <div className="locations-page">
            {/* Header */}
            <section className="locations-header">
                <h2>OTHER LOCATIONS</h2>
                <p>
                    Proudly serving as members of Adhithya Ayurveda family, our iconic getaways
                    nestled around the island are crafted to welcome you to an oasis of wellbeing
                    amidst the healing powers of traditional Ayurveda.
                </p>
            </section>

            {/* Location Cards */}
            <section className="locations-cards">
                {/* Card 1 */}
                <div className="location-card">
                    <img src={colomboImg} alt="Adhithya Ayurveda Colombo" className="location-img" />
                    <div className="location-text">
                        <h4>ADHITYA AYURVEDA COLOMBO</h4>
                        <p>
                            Welcome to Adhithya Ayurveda Colombo, the epitome of opulence to immerse
                            yourself in the world of unseen luxury Ayurveda where ancient wisdom meets
                            modern elegance.
                        </p>
                        <a href="#readmore" className="read-more">READ MORE</a>
                    </div>
                </div>

                {/* Card 2 */}
                <div className="location-card">
                    <img src={herbalImg} alt="Adhithya Herbal Estate" className="location-img" />
                    <div className="location-text">
                        <h4>ADHITYA HERBAL ESTATE AND ‘WEDHA-GAMA’</h4>
                        <p>
                            Holistic healing focuses on what goes in and on your body. Visit our organic
                            farm to learn more about where we source our ingredients for meals,
                            treatments and more.
                        </p>
                        <a href="#readmore" className="read-more">READ MORE</a>
                    </div>
                </div>

                {/* Card 3 */}
                <div className="location-card">
                    <img src={galleImg} alt="Mangata Galle" className="location-img" />
                    <div className="location-text">
                        <h4>MÅNGATA GALLE</h4>
                        <p>
                            Indulge in a luxury Ayurvedic retreat located by the captivating beachfront
                            of Boossa, Galle. We blend the ancient wisdom of Ayurveda with modern luxury
                            to promise you a rejuvenating stay.
                        </p>
                        <a href="#readmore" className="read-more">READ MORE</a>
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

export default Locations;
