"use client";

import { useState } from "react";
import PageLayout from "../../components/PageLayout/PageLayout";
import "./Faq.css";

const faqs = [
    { q: "What is your return policy?", a: "You can return any unworn item within 14 days for a full refund." },
    { q: "Do you ship internationally?", a: "Yes, we ship to over 40 countries worldwide with tracked delivery." },
    { q: "How do I track my order?", a: "You'll receive a tracking link via email once your order ships." },
    { q: "Are your fabrics sustainable?", a: "We prioritize organic and responsibly sourced fabrics in all our collections." },
];

export default function FaqPage() {
    const [active, setActive] = useState(0);

    return (
        <PageLayout>
            <section className="avfaq_shell">
                <div className="universal_container">
                    <h1 className="avfaq_title">Frequently Asked Questions</h1>

                    <div className="avfaq_list">
                        {faqs.map((faq, i) => (
                            <div
                                className={`avfaq_item ${active === i ? "avfaq_item_open" : ""}`}
                                key={i}
                                onClick={() => setActive(active === i ? -1 : i)}
                            >
                                <div className="avfaq_question">
                                    <h3>{faq.q}</h3>
                                    <i className={`fa-solid ${active === i ? "fa-chevron-down" : "fa-chevron-right"}`}></i>
                                </div>
                                {active === i && <p className="avfaq_answer">{faq.a}</p>}
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </PageLayout>
    );
}