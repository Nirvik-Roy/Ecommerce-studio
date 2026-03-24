import PageLayout from "../../components/PageLayout/PageLayout";
import "./Contact.css";

export default function ContactPage() {
    return (
        <PageLayout>
            <section className="avcon_shell">
                <div className="universal_container">
                    <h1 className="avcon_title">Get in Touch</h1>
                    <p className="avcon_subtitle">We"d love to hear from you. Fill in the form or reach us directly.
                    </p>

                    <div className="avcon_grid">
                        <form className="avcon_form">
                            <input type="text" placeholder="Your Name" />
                            <input type="email" placeholder="Email Address" />
                            <input type="text" placeholder="Subject" />
                            <textarea placeholder="Your Message" rows="6"></textarea>
                            <button type="submit">Send Message</button>
                        </form>

                        <div className="avcon_info">
                            <div>
                                <h4>Email</h4>
                                <p>hello@aurevo.studio</p>
                            </div>
                            <div>
                                <h4>Phone</h4>
                                <p>+91 98765 43210</p>
                            </div>
                            <div>
                                <h4>Address</h4>
                                <p>
                                    Studio 12, Fashion Lane
                                    <br />
                                    Kolkata, West Bengal
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </PageLayout>
    );
}