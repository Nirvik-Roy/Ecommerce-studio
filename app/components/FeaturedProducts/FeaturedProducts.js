"use client";

import Link from "next/link";
import "./FeaturedProducts.css";

const products = [
    {
        id: 1,
        name: "Noir Sculpt Jacket",
        price: 180,
        image: "https://images.unsplash.com/photo-1673042949302-8ea6f18231a9?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8YmxhY2slMjBqYWNrZXR8ZW58MHx8MHx8fDA%3D",
        tag: "New",
        slug: "noir-sculpt-jacket",
    },
    {
        id: 2,
        name: "Clay Form Dress",
        price: 145,
        image: "https://img.freepik.com/free-photo/high-fashion-look-glamor-stylish-sexy-smiling-beautiful-young-woman-model-summer-black-hipster-dress_158538-12433.jpg",
        tag: "Best Seller",
        slug: "clay-form-dress",
    },
    {
        id: 3,
        name: "Ivory Flow Shirt",
        price: 90,
        image: "https://img.freepik.com/premium-photo/stylish-young-man-with-curly-hair-poses-trendy-summer-outfit-studio-setting_1326977-20211.jpg",
        tag: "Iconic",
        slug: "ivory-flow-shirt",
    },
    {
        id: 4,
        name: "Sand Luxe Trouser",
        price: 120,
        image: "https://img.freepik.com/free-photo/view-beige-tone-colored-pants_23-2150773389.jpg",
        tag: "Trending",
        slug: "sand-luxe-trouser",
    },
];

export default function FeaturedProducts() {
    return (
        <section className="avfeat_shell">
            <div className="universal_container">
                <div className="avfeat_header">
                    <div>
                        <span className="avfeat_kicker">✦ Featured</span>
                        <h2 className="avfeat_title">Pieces that deserve attention</h2>
                    </div>
                    <Link href="/all-products" className="avfeat_view_all">
                        View All <i className="fa-solid fa-arrow-right"></i>
                    </Link>
                </div>

                <div className="avfeat_grid">
                    {products.map((product) => (
                        <Link
                            href={`/product/${product.slug}`}
                            className="avfeat_card"
                            key={product.id}
                        >
                            <div className="avfeat_card_img_wrap">
                                <img src={product.image} alt={product.name} />
                                <span className="avfeat_card_tag">{product.tag}</span>

                                <div className="avfeat_card_actions">
                                    <button
                                        className="avfeat_card_action_btn"
                                        onClick={(e) => e.preventDefault()}
                                    >
                                        <i className="fa-regular fa-heart"></i>
                                    </button>
                                    <button
                                        className="avfeat_card_action_btn"
                                        onClick={(e) => e.preventDefault()}
                                    >
                                        <i className="fa-solid fa-bag-shopping"></i>
                                    </button>
                                </div>
                            </div>

                            <div className="avfeat_card_info">
                                <h3 className="avfeat_card_name">{product.name}</h3>
                                <p className="avfeat_card_price">${product.price}</p>
                            </div>
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    );
}