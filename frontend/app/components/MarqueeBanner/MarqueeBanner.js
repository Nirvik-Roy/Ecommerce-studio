import "./MarqueeBanner.css";

export default function MarqueeBanner() {
    const items = [
        "Luxury Fabric",
        "Premium Tailoring",
        "Global Shipping",
        "Runway Inspired",
        "Modern Minimalism",
        "Sustainable Fashion",
        "Luxury Fabric",
        "Premium Tailoring",
        "Global Shipping",
        "Runway Inspired",
    ];

    return (
        <section className="avmarq_shell">
            <div className="avmarq_track">
                {items.map((item, index) => (
                    <span key={index}>
                        {item} <span className="avmarq_dot">✦</span>
                    </span>
                ))}
            </div>
        </section>
    );
}