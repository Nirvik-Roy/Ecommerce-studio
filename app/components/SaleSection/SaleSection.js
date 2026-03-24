import Link from "next/link";
import "./SaleSection.css";

const saleProducts = [
    { name: "Amber Drape Coat", old: 220, now: 160, image: "https://images.unsplash.com/photo-1673042949302-8ea6f18231a9?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8YmxhY2slMjBqYWNrZXR8ZW58MHx8MHx8fDA%3D", slug: "amber-drape-coat" },
    { name: "Silk Arc Top", old: 110, now: 78, image: "https://img.freepik.com/free-photo/high-fashion-look-glamor-stylish-sexy-smiling-beautiful-young-woman-model-summer-black-hipster-dress_158538-12433.jpg", slug: "silk-arc-top" },
    { name: "Motion Fit Pants", old: 130, now: 89, image: "https://img.freepik.com/premium-photo/stylish-young-man-with-curly-hair-poses-trendy-summer-outfit-studio-setting_1326977-20211.jpg", slug: "motion-fit-pants" },

];

export default function SaleSection() {
    return (
        <section className="avsale_shell">
            <div className="universal_container">
                <div className="avsale_header">
                    <div>
                        <span className="avsale_kicker">✦ Limited Offer</span>
                        <h2 className="avsale_title">Luxury pieces, rare pricing</h2>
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
                                <h3>{item.name}</h3>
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