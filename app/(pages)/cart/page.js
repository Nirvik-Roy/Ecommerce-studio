import PageLayout from "../../components/PageLayout/PageLayout";
import Link from "next/link";
import "./Cart.css";

const cartItems = [
    { id: 1, name: "Noir Sculpt Jacket", price: 180, qty: 1, image: "/images/p1.jpg", size: "M" },
    { id: 2, name: "Clay Form Dress", price: 145, qty: 2, image: "/images/p2.jpg", size: "S" },
];

export default function CartPage() {
    const subtotal = cartItems.reduce((acc, item) => acc + item.price * item.qty, 0);

    return (
        <PageLayout>
            <section className="avcart_shell">
                <div className="universal_container">
                    <h1 className="avcart_title">Shopping Bag</h1>

                    <div className="avcart_grid">
                        <div className="avcart_items">
                            {cartItems.map((item) => (
                                <div className="avcart_item" key={item.id}>
                                    <img src={item.image} alt={item.name} className="avcart_item_img" />
                                    <div className="avcart_item_info">
                                        <h3>{item.name}</h3>
                                        <p>Size: {item.size}</p>
                                        <p>Qty: {item.qty}</p>
                                    </div>
                                    <div className="avcart_item_price">${item.price * item.qty}</div>
                                </div>
                            ))}
                        </div>

                        <div className="avcart_summary">
                            <h3>Order Summary</h3>
                            <div className="avcart_summary_row">
                                <span>Subtotal</span>
                                <span>${subtotal}</span>
                            </div>
                            <div className="avcart_summary_row">
                                <span>Shipping</span>
                                <span>Free</span>
                            </div>
                            <div className="avcart_summary_row avcart_summary_total">
                                <span>Total</span>
                                <span>${subtotal}</span>
                            </div>
                            <Link href="/checkout" className="avcart_checkout_btn">
                                Proceed to Checkout
                            </Link>
                        </div>
                    </div>
                </div>
            </section>
        </PageLayout>
    );
}