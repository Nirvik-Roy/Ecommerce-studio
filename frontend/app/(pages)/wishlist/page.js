import PageLayout from "../../components/PageLayout/PageLayout";
import "./Wishlist.css";

const wishlistItems = [
    { id: 1, name: "Ivory Flow Shirt", price: 90, image: "/images/p3.jpg" },
    { id: 2, name: "Sand Luxe Trouser", price: 120, image: "/images/p4.jpg" },
];

export default function WishlistPage() {
    return (
        <PageLayout>
            <section className="avwish_shell">
                <div className="universal_container">
                    <h1 className="avwish_title">Wishlist</h1>

                    <div className="avwish_grid">
                        {wishlistItems.map((item) => (
                            <div className="avwish_card" key={item.id}>
                                <img src={item.image} alt={item.name} />
                                <div className="avwish_card_info">
                                    <h3>{item.name}</h3>
                                    <p>${item.price}</p>
                                    <button className="avwish_add_btn">Add to Cart</button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </PageLayout>
    );
}