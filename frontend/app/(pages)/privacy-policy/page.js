import PageLayout from "../../components/PageLayout/PageLayout";
import "./Legal.css";

export default function PrivacyPolicyPage() {
    return (
        <PageLayout>
            <section className="avlegal_shell">
                <div className="universal_container">
                    <h1 className="avlegal_title">Privacy Policy</h1>
                    <div className="avlegal_body">
                        <p>Your privacy matters to us. This policy explains how Aurevo Studio collects, uses, and protects your personal information when you visit our website or make a purchase.</p>
                        <h3>Information We Collect</h3>
                        <p>We collect your name, email, shipping address, and payment information when you place an order. We also collect browsing data through cookies for analytics purposes.</p>
                        <h3>How We Use Your Data</h3>
                        <p>Your data is used to process orders, send shipping updates, and improve our services. We never sell your data to third parties.</p>
                        <h3>Contact Us</h3>
                        <p>If you have questions about this policy, contact us at privacy@aurevo.studio.</p>
                    </div>
                </div>
            </section>
        </PageLayout>
    );
}