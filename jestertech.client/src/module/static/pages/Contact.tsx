import "../styles/service.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEnvelope, faMapMarkerAlt, faPhone, faTriangleExclamation } from "@fortawesome/free-solid-svg-icons";

function Contact() {
    return (
        <main className="service-page">
            <header className="service-hero">
                <span className="service-eyebrow">Customer Service</span>
                <h1 className="service-title">Na kontaktoni</h1>
                <p className="service-lead">
                    Questions about an order, a specification or a warranty claim?
                    Reach us through any of the channels below, we answer in the order messages arrive.
                </p>
            </header>

            <section className="service-section">
                <h2>How to reach us</h2>
                <div className="service-grid">
                    <div className="service-card">
                        <span className="service-card-icon">
                            <FontAwesomeIcon icon={faMapMarkerAlt} />
                        </span>
                        <h3>Visit the store</h3>
                        <p>Rruga B, Prishtine, Kosova</p>
                        <p>Free parking right in front of the entrance.</p>
                    </div>
                    <div className="service-card">
                        <span className="service-card-icon">
                            <FontAwesomeIcon icon={faPhone} />
                        </span>
                        <h3>Call us</h3>
                        <p>+383 (44) 000-000</p>
                        <p>Monday to Saturday, during working hours.</p>
                    </div>
                    <div className="service-card">
                        <span className="service-card-icon">
                            <FontAwesomeIcon icon={faEnvelope} />
                        </span>
                        <h3>Write to us</h3>
                        <p>info@JesterTech-ks.com</p>
                        <p>Include your order number for faster handling.</p>
                    </div>
                </div>
            </section>

            <section className="service-section">
                <h2>Working hours</h2>
                <table className="service-table">
                    <thead>
                        <tr>
                            <th>Day</th>
                            <th>Store &amp; phone support</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td>Monday - Friday</td>
                            <td>09:00 - 19:00</td>
                        </tr>
                        <tr>
                            <td>Saturday</td>
                            <td>10:00 - 16:00</td>
                        </tr>
                        <tr>
                            <td>Sunday</td>
                            <td>Closed (email only)</td>
                        </tr>
                    </tbody>
                </table>
            </section>

            <section className="service-section">
                <div className="service-note">
                    <FontAwesomeIcon icon={faTriangleExclamation} className="service-note-icon" />
                    <p>
                        Email and chat messages are answered within 24 hours on working days.
                        For dead-on-arrival devices please call instead, so we can reserve a replacement unit for you.
                    </p>
                </div>
            </section>
        </main>
    );
}

export default Contact;
