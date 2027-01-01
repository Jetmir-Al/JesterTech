import "../styles/service.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faHeadset, faShieldHalved, faTags, faTruckFast } from "@fortawesome/free-solid-svg-icons";

function About() {
    return (
        <main className="service-page">
            <header className="service-hero">
                <span className="service-eyebrow">About Us</span>
                <h1 className="service-title">Tech worth trusting, in Prishtina and beyond</h1>
                <p className="service-lead">
                    JesterTech began as a small repair bench with one rule: never sell something we would not use ourselves.
                    Today we are one of Kosovo's most loved electronics stores, and that rule still ships with every order.
                </p>
            </header>

            <section className="service-section">
                <h2>Who we are</h2>
                <p>
                    We are a team of engineers, gamers and tinkerers who got tired of guessing what is actually inside the box.
                    Every product on our shelves is hand-picked, tested and documented by people who use this gear daily,
                    so the specifications you read here are the specifications you get.
                </p>
                <p>
                    From your first smartphone to a full custom gaming rig, we help you choose with honest advice,
                    transparent pricing and support that keeps answering after the invoice is paid.
                </p>
            </section>

            <section className="service-section">
                <h2>What we stand for</h2>
                <div className="service-grid">
                    <div className="service-card">
                        <span className="service-card-icon">
                            <FontAwesomeIcon icon={faShieldHalved} />
                        </span>
                        <h3>Genuine products</h3>
                        <p>Only authorized distribution, sealed boxes and full manufacturer warranty on every item.</p>
                    </div>
                    <div className="service-card">
                        <span className="service-card-icon">
                            <FontAwesomeIcon icon={faTruckFast} />
                        </span>
                        <h3>Fast delivery</h3>
                        <p>Same-day dispatch for orders before 14:00 and delivery across Kosovo within 1-2 working days.</p>
                    </div>
                    <div className="service-card">
                        <span className="service-card-icon">
                            <FontAwesomeIcon icon={faHeadset} />
                        </span>
                        <h3>Expert support</h3>
                        <p>Real technicians on chat and phone, before you buy and long after your warranty starts.</p>
                    </div>
                    <div className="service-card">
                        <span className="service-card-icon">
                            <FontAwesomeIcon icon={faTags} />
                        </span>
                        <h3>Fair prices</h3>
                        <p>Weekly deals and price matching on identical, in-stock models from local retailers.</p>
                    </div>
                </div>
            </section>

            <section className="service-section">
                <h2>JesterTech in numbers</h2>
                <div className="service-stats">
                    <div className="service-stat">
                        <strong>5,000+</strong>
                        <span>Orders delivered</span>
                    </div>
                    <div className="service-stat">
                        <strong>120+</strong>
                        <span>Brands in catalog</span>
                    </div>
                    <div className="service-stat">
                        <strong>4.8/5</strong>
                        <span>Average rating</span>
                    </div>
                    <div className="service-stat">
                        <strong>24h</strong>
                        <span>Support response</span>
                    </div>
                </div>
            </section>
        </main>
    );
}

export default About;
