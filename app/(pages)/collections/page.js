import PageLayout from "../../components/PageLayout/PageLayout";
import Link from "next/link";
import "./Collections.css";

const collections = [
    { title: "Summer Essence 2025", image: "/images/cat-women.jpg" },
    { title: "Noir Edit", image: "/images/cat-men.jpg" },
    { title: "The Minimal Drop", image: "/images/cat-essentials.jpg" },
    { title: "Accessory Vault", image: "/images/cat-accessories.jpg" },
];

export default function CollectionsPage() {
    return (
        <PageLayout>
            <section className="avcoll_shell">
                <div className="universal_container">
                    <h1 className="avcoll_title">Collections</h1>

                    <div className="avcoll_grid">
                        {collections.map((col, i) => (
                            <Link href="/all-products" className="avcoll_card" key={i}>
                                <img src={col.image} alt={col.title} />
                                <div className="avcoll_overlay">
                                    <h3>{col.title}</h3>
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>
        </PageLayout>
    );
}