import "../styles/service.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faTriangleExclamation } from "@fortawesome/free-solid-svg-icons";

function Returns() {
    return (
        <main className="service-page">
            <header className="service-hero">
                <span className="service-eyebrow">Customer Service</span>
                <h1 className="service-title">Returns Policy</h1>
                <p className="service-lead">
                    Changed your mind, or something arrived wrong? Here is exactly how returns work at JesterTech,
                    with no fine print hidden anywhere else.
                </p>
            </header>

            <section className="service-section">
                <h2>How a return works</h2>
                <ol className="service-steps">
                    <li>
                        <div>
                            <h3>Tell us within the return window</h3>
                            <p>Call us or email info@JesterTech-ks.com with your order number and the reason for the return.</p>
                        </div>
                    </li>
                    <li>
                        <div>
                            <h3>Pack the product as it arrived</h3>
                            <p>Original box, accessories, manuals and the fiscal invoice. Missing parts can reduce the refund.</p>
                        </div>
                    </li>
                    <li>
                        <div>
                            <h3>Hand it over or send it back</h3>
                            <p>Drop it at the store in Prishtina, or we arrange a courier pickup at your address for 3 EUR.</p>
                        </div>
                    </li>
                    <li>
                        <div>
                            <h3>Get your money back</h3>
                            <p>After a quick inspection the refund is issued to the original payment method within 5 working days.</p>
                        </div>
                    </li>
                </ol>
            </section>

            <section className="service-section">
                <h2>Return windows</h2>
                <table className="service-table">
                    <thead>
                        <tr>
                            <th>Situation</th>
                            <th>Window</th>
                            <th>Refund</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td>Unopened product, changed mind</td>
                            <td>14 calendar days from delivery</td>
                            <td>100% of product price</td>
                        </tr>
                        <tr>
                            <td>Opened product, wrong specification sent</td>
                            <td>14 calendar days from delivery</td>
                            <td>100%, including shipping</td>
                        </tr>
                        <tr>
                            <td>Dead-on-arrival device</td>
                            <td>48 hours from delivery</td>
                            <td>Replacement or 100% refund</td>
                        </tr>
                        <tr>
                            <td>Manufacturer defect</td>
                            <td>Warranty period on the product page</td>
                            <td>Repair, replacement or refund</td>
                        </tr>
                    </tbody>
                </table>
            </section>

            <section className="service-section">
                <h2>What we can not accept</h2>
                <ul className="service-list">
                    <li>Products with physical damage, liquid contact or burned components.</li>
                    <li>Devices with broken warranty seals or repaired by unauthorized services.</li>
                    <li>Opened software licenses, gift cards and activated SIM bundles.</li>
                    <li>Items returned without the fiscal invoice or order number.</li>
                </ul>
            </section>

            <section className="service-section">
                <div className="service-note">
                    <FontAwesomeIcon icon={faTriangleExclamation} className="service-note-icon" />
                    <p>
                        Always back up your personal data before returning a device.
                        Returned storage is wiped during inspection and we can not recover forgotten files.
                    </p>
                </div>
            </section>
        </main>
    );
}

export default Returns;
