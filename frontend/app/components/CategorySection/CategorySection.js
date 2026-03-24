import Link from "next/link";
import "./CategorySection.css";

const categories = [
    {
        title: "Women",
        description: "Sculptural silhouettes and textile artistry, designed for the confident and the curious.",
        image: "https://burst.shopifycdn.com/photos/fashion-model-in-pink.jpg?width=373&format=pjpg&exif=0&iptc=0",
        link: "/collections",
    },
    {
        title: "Men",
        image: "https://images.pexels.com/photos/5264910/pexels-photo-5264910.jpeg",
        link: "/collections",
    },
    {
        title: "Essentials",
        image: "https://images.unsplash.com/photo-1642984120374-da83fef6bb20?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8YmxhY2slMjB3YXRjaHxlbnwwfHwwfHx8MA%3D%3D",
        link: "/collections",
    },
    {
        title: "Accessories",
        image: "https://images.unsplash.com/photo-1680690653166-1618c3bcdf51?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8QWNjZXNzb3JpZXMlMjBuZWNrbGFjZSUyMGRhcmt8ZW58MHx8MHx8fDA%3D",
        link: "/collections",
    },
];

export default function CategorySection() {
    return (
        <section className="avcat_shell">
            <div className="universal_container">
                <div className="avcat_header">
                    <span className="avcat_kicker">✦ Curated Collections</span>
                    <h2 className="avcat_title font-display">
                        Discover categories <br /> designed for your aesthetic
                    </h2>
                </div>

                <div className="avcat_asym_grid">
                    {/* Large feature card — spans full height */}
                    <Link
                        href={categories[0].link}
                        className="avcat_card avcat_card_hero"
                        aria-label={`Explore ${categories[0].title}`}
                    >
                        <img
                            src={categories[0].image}
                            alt={categories[0].title}
                            loading="lazy"
                        />
                        <div className="avcat_card_overlay avcat_card_overlay_center">
                            <span className="avcat_card_index">01</span>
                            <h3 className="avcat_card_title font-display">
                                {categories[0].title}
                            </h3>
                            <p className="avcat_card_desc">{categories[0].description}</p>
                            <span className="avcat_card_cta">
                                Explore <i className="fa-solid fa-arrow-right"></i>
                            </span>
                        </div>
                    </Link>

                    {/* Stacked smaller cards */}
                    {categories.slice(1).map((cat, index) => (
                        <Link
                            href={cat.link}
                            className="avcat_card avcat_card_sm"
                            key={index + 1}
                            aria-label={`Explore ${cat.title}`}
                        >
                            <img
                                src={cat.image}
                                alt={cat.title}
                                loading="lazy"
                            />
                            <div className="avcat_card_overlay avcat_card_overlay_bottom">
                                <span className="avcat_card_index">
                                    {String(index + 2).padStart(2, "0")}
                                </span>
                                <h3 className="avcat_card_title font-display">
                                    {cat.title}
                                </h3>
                                <span className="avcat_card_link">
                                    Explore <i className="fa-solid fa-arrow-right"></i>
                                </span>
                            </div>
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    );
}
