import PageLayout from "../../components/PageLayout/PageLayout";
import "../privacy-policy/Legal.css";

export default function ShippingPolicyPage() {
    return (
        <PageLayout>
            <section className="avlegal_shell">
                <div className="universal_container">
                    <h1 className="avlegal_title">Shipping Policy</h1>
                    <div className="avlegal_body">
                        <p>We offer free standard shipping on all orders over $100. International shipping rates vary by destination.</p>
                        <h3>Processing Time</h3>
                        <p>Orders are processed within 1–3 business days. You will receive a confirmation email with tracking details once shipped.</p>
                        <h3>Delivery Times</h3>
                        <p>Domestic: 5–7 business days. International: 10–15 business days.</p>
                    </div>
                </div>
            </section>
        </PageLayout>
    );
}