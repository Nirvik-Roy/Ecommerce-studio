import Link from "next/link";
import "./Hero.css";

export default function Hero() {
    return (
        <section className="avhero_shell">
            <video className="avhero_video" autoPlay muted loop playsInline>
                <source src="https://www.pexels.com/download/video/7779784/" type="video/mp4" />
            </video>

            <div className="avhero_gradient"></div>

            <div className="avhero_content universal_container">
                <div className="avhero_badge">
                    <span>✦ Collection 2025</span>
                </div>

                <h1 className="avhero_title font-display">
                    Where fabric <br /> meets feeling
                </h1>

                <p className="avhero_text">
                    Sculptural silhouettes designed for the confident and the curious.
                    Each piece exists at the intersection of art and intention.
                </p>

                <div className="avhero_actions">
                    <Link href="/all-products" className="avhero_btn_primary">
                        <span>Explore the Collection</span>
                        <i className="fa-solid fa-arrow-right"></i>
                    </Link>

                    <Link href="/about" className="avhero_btn_ghost">
                        Our Philosophy
                    </Link>
                </div>

                <div className="avhero_scroll_hint">
                    <div className="avhero_scroll_line"></div>
                    <span>Scroll to discover</span>
                </div>
            </div>
        </section>
    );
}