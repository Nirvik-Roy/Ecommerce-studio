import Link from "next/link";
import "./Footer.css";

export default function Footer() {
    return (
        <footer className="avftr_shell">
            <div className="universal_container">
                <div className="avftr_top">
                    <div className="avftr_brand">
                        <h2 className="avftr_logo">✦ Aurevo</h2>
                        <p className="avftr_tagline">
                            Future-facing luxury fashion crafted with mood, movement, and
                            intention.
                        </p>
                    </div>

                    <div className="avftr_col">
                        <h4>Shop</h4>
                        <Link href="/all-products">All Products</Link>
                        <Link href="/collections">Collections</Link>
                        <Link href="/all-products">New Arrivals</Link>
                        <Link href="/all-products">On Sale</Link>
                    </div>

                    <div className="avftr_col">
                        <h4>Company</h4>
                        <Link href="/about">About Us</Link>
                        <Link href="/contact">Contact</Link>
                        <Link href="/faq">FAQ</Link>
                        <Link href="/careers">Careers</Link>
                    </div>

                    <div className="avftr_col">
                        <h4>Legal</h4>
                        <Link href="/privacy-policy">Privacy Policy</Link>
                        <Link href="/terms-conditions">Terms & Conditions</Link>
                        <Link href="/shipping-policy">Shipping Policy</Link>
                        <Link href="/return-policy">Return Policy</Link>
                    </div>

                    <div className="avftr_col">
                        <h4>Connect</h4>
                        <a href="#!">Instagram</a>
                        <Link href="/order-tracking">Track Order</Link>
                        <Link href="/login">Login</Link>
                        <Link href="/register">Register</Link>
                    </div>
                </div>

                <div className="avftr_bottom">
                    <span>© 2025 Aurevo Studio. All rights reserved.</span>
                    <Link href="/seller/login" className="avftr_seller_link">
                        <i className="fa-solid fa-store"></i>
                        Sell on Aurevo
                    </Link>
                </div>
            </div>
        </footer>
    );
}