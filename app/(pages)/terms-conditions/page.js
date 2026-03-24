import PageLayout from "../../components/PageLayout/PageLayout";
import "../privacy-policy/Legal.css";

export default function TermsPage() {
    return (
        <PageLayout>
            <section className="avlegal_shell">
                <div className="universal_container">
                    <h1 className="avlegal_title">Terms & Conditions</h1>
                    <div className="avlegal_body">
                        <p>By using Aurevo Studio, you agree to comply with and be bound by the following terms and conditions.</p>
                        <h3>Use of Website</h3>
                        <p>This website is provided for personal, non-commercial use. You may not reproduce, distribute, or modify any content without written permission.</p>
                        <h3>Orders & Payment</h3>
                        <p>All prices are listed in USD. We reserve the right to cancel orders due to pricing errors or stock unavailability.</p>
                        <h3>Liability</h3>
                        <p>Aurevo Studio is not liable for any indirect or consequential damages arising from use of our website or products.</p>
                    </div>
                </div>
            </section>
        </PageLayout>
    );
}