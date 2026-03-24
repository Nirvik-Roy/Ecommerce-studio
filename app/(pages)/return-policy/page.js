import PageLayout from "../../components/PageLayout/PageLayout";
import "../privacy-policy/Legal.css";

export default function ReturnPolicyPage() {
    return (
        <PageLayout>
            <section className="avlegal_shell">
                <div className="universal_container">
                    <h1 className="avlegal_title">Return Policy</h1>
                    <div className="avlegal_body">
                        <p>We accept returns on unworn items within 14 days of delivery. Items must be in original condition with tags attached.</p>
                        <h3>How to Return</h3>
                        <p>Email returns@aurevo.studio with your order number and reason for return. We'll send you a prepaid return label.</p>
                        <h3>Refunds</h3>
                        <p>Refunds are processed within 5–7 business days after we receive and inspect the returned item.</p>
                    </div>
                </div>
            </section>
        </PageLayout>
    );
}