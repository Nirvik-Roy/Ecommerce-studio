'use client'
import "./NewsletterSection.css";

export default function NewsletterSection() {
    return (
        <section className="avnews_shell">
            <div className="universal_container avnews_box">
                <div className="avnews_text_side">
                    <span className="avnews_kicker">✦ Stay Connected</span>
                    <h2 className="avnews_title">
                        Join our private fashion bulletin
                    </h2>
                    <p className="avnews_desc">
                        Early access to drops, editorial stories, and members-only pricing.
                    </p>
                </div>

                <form className="avnews_form" onSubmit={(e) => e.preventDefault()}>
                    <input type="email" placeholder="Your email address" />
                    <button type="submit">Subscribe</button>
                </form>
            </div>
        </section>
    );
}