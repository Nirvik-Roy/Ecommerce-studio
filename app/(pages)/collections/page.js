import PageLayout from "../../components/PageLayout/PageLayout";
import Link from "next/link";
import "./Collections.css";

const collections = [
    { title: "Summer Essence 2025", image: "https://burst.shopifycdn.com/photos/fashion-model-in-pink.jpg?width=373&format=pjpg&exif=0&iptc=0" },
    { title: "Noir Edit", image: "https://images.pexels.com/photos/5264910/pexels-photo-5264910.jpeg" },
    { title: "The Minimal Drop", image: "https://images.unsplash.com/photo-1642984120374-da83fef6bb20?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8YmxhY2slMjB3YXRjaHxlbnwwfHwwfHx8MA%3D%3D", link: "/collections" },
    { title: "Accessory Vault", image: "https://images.unsplash.com/photo-1680690653166-1618c3bcdf51?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8QWNjZXNzb3JpZXMlMjBuZWNrbGFjZSUyMGRhcmt8ZW58MHx8MHx8fDA%3D" },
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