import "../styles/service.css";

function FAQ() {
    return (
        <main className="service-page">
            <header className="service-hero">
                <span className="service-eyebrow">Customer Service</span>
                <h1 className="service-title">FAQ &amp; Shipping</h1>
                <p className="service-lead">
                    The answers we get asked for most often, grouped by topic.
                    If your question is not here, the contact page is one click away in the footer.
                </p>
            </header>

            <section className="service-section">
                <h2>Shipping &amp; delivery</h2>
                <div className="service-faq">
                    <details>
                        <summary>How fast is delivery inside Kosovo?</summary>
                        <p>
                            Orders placed before 14:00 on a working day are dispatched the same day.
                            Delivery takes 1-2 working days to most municipalities, and 2-3 working days to rural addresses.
                        </p>
                    </details>
                    <details>
                        <summary>How much does shipping cost?</summary>
                        <p>
                            Standard delivery is 3 EUR per order, and free for orders above 100 EUR.
                            Store pickup in Prishtina is always free and usually ready within 2 hours.
                        </p>
                    </details>
                    <details>
                        <summary>Can I track my order?</summary>
                        <p>
                            Yes. As soon as the courier scans your parcel we email you a tracking link,
                            and the same status is visible in your profile under your order history.
                        </p>
                    </details>
                </div>
            </section>

            <section className="service-section">
                <h2>Payments &amp; invoices</h2>
                <div className="service-faq">
                    <details>
                        <summary>Which payment methods do you accept?</summary>
                        <p>
                            Cash on delivery, debit and credit cards (Visa, Mastercard), bank transfer,
                            and payment in the store. Card payments are processed over an encrypted checkout.
                        </p>
                    </details>
                    <details>
                        <summary>Do I get an invoice with warranty?</summary>
                        <p>
                            Every order ships with a fiscal invoice that also acts as your warranty document.
                            A PDF copy is available in your profile right after purchase.
                        </p>
                    </details>
                </div>
            </section>

            <section className="service-section">
                <h2>Returns &amp; warranty</h2>
                <div className="service-faq">
                    <details>
                        <summary>How long do I have to return a product?</summary>
                        <p>
                            14 calendar days from delivery for unopened items, and 48 hours for dead-on-arrival devices
                            even when opened. Full conditions are described on the returns policy page.
                        </p>
                    </details>
                    <details>
                        <summary>What does the warranty cover?</summary>
                        <p>
                            Manufacturer defects for the period stated on the product page (minimum 12 months).
                            Physical damage, liquid contact and unauthorized repairs are not covered.
                        </p>
                    </details>
                </div>
            </section>

            <section className="service-section">
                <h2>Account &amp; orders</h2>
                <div className="service-faq">
                    <details>
                        <summary>Can I change or cancel an order after placing it?</summary>
                        <p>
                            Yes, until the parcel is dispatched. Call us or write from the registered email
                            with your order number and we will adjust or cancel it without charge.
                        </p>
                    </details>
                </div>
            </section>
        </main>
    );
}

export default FAQ;
