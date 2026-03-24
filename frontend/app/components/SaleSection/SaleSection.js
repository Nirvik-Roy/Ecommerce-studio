import Link from "next/link";
import "./SaleSection.css";

const saleProducts = [
    { name: "Amber Drape Coat", old: 220, now: 160, image: "/images/s1.jpg", slug: "amber-drape-coat" },
    { name: "Silk Arc Top", old: 110, now: 78, image: "/images/s2.jpg", slug: "silk-arc-top" },
    { name: "Motion Fit Pants", old: 130, now: 89, image: "/images/s3.jpg", slug: "motion-fit-pants" },
];

export default function SaleSection() {
    return (
        <section className="avsale_shell">
            <div className="universal_container">
                <div className="avsale_header">
                    <div>
                        <span className="avsale_kicker">✦ Limited Offer</span>
                        <h2 className="avsale_title font-display">Luxury pieces, rare pricing</h2>
                    </div>
                    <Link href="/all-products" className="avsale_view_all">
                        View All <i className="fa-solid fa-arrow-right"></i>
                    </Link>
                </div>

                <div className="avsale_grid">
                    {saleProducts.map((item, i) => (
                        <Link
                            href={`/product/${item.slug}`}
                            className="avsale_card"
                            key={i}
                        >
                            <div className="avsale_card_img_wrap">
                                <img src={item.image} alt={item.name} />
                                <span className="avsale_badge">
                                    {Math.round(((item.old - item.now) / item.old) * 100)}% OFF
                                </span>
                            </div>

                            <div className="avsale_card_info">
                                    <h3 className="font-display">{item.name}</h3>
                                <div className="avsale_price_row">
                                    <span className="avsale_old">${item.old}</span>
                                    <span className="avsale_now">${item.now}</span>
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    );
}