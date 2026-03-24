"use client";

import { useEffect, useRef } from "react";
import PageLayout from "../../components/PageLayout/PageLayout";
import Link from "next/link";
import "./Collections.css";

const collections = [
    {
        title: "Summer Essence 2025",
        subtitle: "Light fabrics, golden hour tones, effortless elegance for warm days ahead.",
        image: "/images/cat-women.jpg",
        align: "left",
    },
    {
        title: "Noir Edit",
        subtitle: "Deep blacks, structured silhouettes. The uniform of quiet confidence.",
        image: "/images/cat-men.jpg",
        align: "center",
    },
    {
        title: "The Minimal Drop",
        subtitle: "Stripped to essentials. Nothing extra, nothing missing.",
        image: "/images/cat-essentials.jpg",
        align: "left",
    },
    {
        title: "Accessory Vault",
        subtitle: "The final word. Sculptural details that complete the sentence.",
        image: "/images/cat-accessories.jpg",
        align: "center",
    },
];

export default function CollectionsPage() {
    const sectionsRef = useRef([]);

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("avcoll_visible");
                    }
                });
            },
            { threshold: 0.15 }
        );

        const sections = sectionsRef.current;
        sections.forEach((el) => {
            if (el) observer.observe(el);
        });

        return () => {
            sections.forEach((el) => {
                if (el) observer.unobserve(el);
            });
        };
    }, []);

    return (
        <PageLayout>
            <section className="avcoll_hero">
                <div className="avcoll_hero_inner">
                    <span className="avcoll_hero_kicker font-display">✦ Curated</span>
                    <h1 className="avcoll_hero_title font-display">
                        Collections
                    </h1>
                    <p className="avcoll_hero_sub">
                        Each collection is a world of its own — a point of view on how fabric,
                        form, and feeling converge.
                    </p>
                    <div className="avcoll_hero_scroll">
                        <div className="avcoll_hero_line"></div>
                        <span>Scroll to explore</span>
                    </div>
                </div>
            </section>

            {collections.map((col, i) => (
                <div
                    key={i}
                    className="avcoll_parallax_wrap"
                    ref={(el) => (sectionsRef.current[i] = el)}
                >
                    <div className="avcoll_sticky_img">
                        <img src={col.image} alt={col.title} loading="lazy" />
                        <div className="avcoll_img_overlay"></div>
                    </div>

                    <div className={`avcoll_content avcoll_content_${col.align}`}>
                        <span className="avcoll_number">
                            {String(i + 1).padStart(2, "0")}
                        </span>
                        <h2 className="avcoll_title font-display">{col.title}</h2>
                        <p className="avcoll_subtitle">{col.subtitle}</p>
                        <Link href="/all-products" className="avcoll_cta">
                            <span>Explore Collection</span>
                            <i className="fa-solid fa-arrow-right"></i>
                        </Link>
                    </div>
                </div>
            ))}
        </PageLayout>
    );
}
