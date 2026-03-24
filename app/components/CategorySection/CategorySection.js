import Link from "next/link";
import "./CategorySection.css";

const categories = [
    { title: "Women", image: "https://burst.shopifycdn.com/photos/fashion-model-in-pink.jpg?width=373&format=pjpg&exif=0&iptc=0", link: "/collections" },
    { title: "Men", image: "https://images.pexels.com/photos/5264910/pexels-photo-5264910.jpeg", link: "/collections" },
    { title: "Essentials", image: "https://images.unsplash.com/photo-1642984120374-da83fef6bb20?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8YmxhY2slMjB3YXRjaHxlbnwwfHwwfHx8MA%3D%3D", link: "/collections" },
    { title: "Accessories", image: "https://images.unsplash.com/photo-1680690653166-1618c3bcdf51?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8QWNjZXNzb3JpZXMlMjBuZWNrbGFjZSUyMGRhcmt8ZW58MHx8MHx8fDA%3D", link: "/collections" },
];

export default function CategorySection() {
    return (
        <section className="avcat_shell">
            <div className="universal_container">
                <div className="avcat_header">
                    <span className="avcat_kicker">✦ Curated Collections</span>
                    <h2 className="avcat_title">
                        Discover categories <br /> designed for your aesthetic
                    </h2>
                </div>

                <div className="avcat_grid">
                    {categories.map((cat, index) => (
                        <Link href={cat.link} className="avcat_card" key={index}>
                            <img src={cat.image} alt={cat.title} className="avcat_card_img" />
                            <div className="avcat_card_overlay">
                                <h3 className="avcat_card_title">{cat.title}</h3>
                                <span className="avcat_card_explore">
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