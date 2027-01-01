import "../styles/service.css";

function Terms() {
    return (
        <main className="service-page">
            <header className="service-hero">
                <span className="service-eyebrow">Legal</span>
                <h1 className="service-title">Termat &amp; Kushtet</h1>
                <p className="service-lead">
                    The rules that apply when you browse, order and buy at JesterTech,
                    written in plain language instead of legalese. Last updated December 2026.
                </p>
            </header>

            <section className="service-section">
                <h2>1. General</h2>
                <p>
                    These terms govern the use of the JesterTech online store and every purchase made through it.
                    By placing an order you confirm that you have read and accepted them.
                    The store is operated from Prishtine, Kosova, and Kosovan consumer law applies.
                </p>
            </section>

            <section className="service-section">
                <h2>2. Orders &amp; pricing</h2>
                <p>
                    All prices are shown in EUR and include VAT. An order becomes binding when we confirm it by email.
                    In the rare case of an obvious pricing error we may cancel the order and refund you in full,
                    informing you before doing so.
                </p>
                <ul className="service-list">
                    <li>Product availability is updated daily; sold-out items are removed from the catalog.</li>
                    <li>Specifications are provided by manufacturers and reproduced in good faith.</li>
                    <li>Orders can be cancelled free of charge until the parcel is dispatched.</li>
                </ul>
            </section>

            <section className="service-section">
                <h2>3. Payment</h2>
                <p>
                    We accept cash on delivery, cards, bank transfer and in-store payment.
                    Card data is processed by our payment provider over an encrypted connection and is never stored on our servers.
                </p>
            </section>

            <section className="service-section">
                <h2>4. Delivery</h2>
                <p>
                    Delivery is performed across Kosovo by our couriers, 1-3 working days after dispatch.
                    Risk passes to you when the parcel is signed for. Inspect the box in front of the courier
                    and report visible transport damage immediately, otherwise it is handled as a warranty case.
                </p>
            </section>

            <section className="service-section">
                <h2>5. Warranty &amp; returns</h2>
                <p>
                    Every product carries the manufacturer warranty stated on its page, minimum 12 months.
                    The right of withdrawal and the return process are described in detail on the returns policy page,
                    which forms part of these terms.
                </p>
            </section>

            <section className="service-section">
                <h2>6. Privacy</h2>
                <p>
                    We collect only the data needed to fulfil orders: name, address, contact details and order history.
                    Data is never sold to third parties and is shared only with couriers and payment providers
                    to the extent required to deliver and pay for your order.
                </p>
            </section>

            <section className="service-section">
                <h2>7. Changes to these terms</h2>
                <p>
                    We may update these terms to reflect changes in law or in the store.
                    The version published at the moment of your order is the one that applies to it.
                </p>
            </section>
        </main>
    );
}

export default Terms;
