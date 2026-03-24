"use client";

import { useState } from "react";
import Link from "next/link";
import PageLayout from "../../components/PageLayout/PageLayout";
import "./AllProducts.css";

const allProducts = [
    { id: 1, name: "Noir Sculpt Jacket", price: 180, image: "https://images.unsplash.com/photo-1673042949302-8ea6f18231a9?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8YmxhY2slMjBqYWNrZXR8ZW58MHx8MHx8fDA%3D", category: "Jackets", slug: "noir-sculpt-jacket" },
    { id: 2, name: "Clay Form Dress", price: 145, image: "https://img.freepik.com/free-photo/high-fashion-look-glamor-stylish-sexy-smiling-beautiful-young-woman-model-summer-black-hipster-dress_158538-12433.jpg", category: "Dresses", slug: "clay-form-dress" },
    { id: 3, name: "Ivory Flow Shirt", price: 90, image: "https://img.freepik.com/premium-photo/stylish-young-man-with-curly-hair-poses-trendy-summer-outfit-studio-setting_1326977-20211.jpg", category: "Shirts", slug: "ivory-flow-shirt" },
    { id: 4, name: "Sand Luxe Trouser", price: 120, image: "https://img.freepik.com/free-photo/view-beige-tone-colored-pants_23-2150773389.jpg", category: "Trousers", slug: "sand-luxe-trouser" },
    
];

const categories = ["All", "Jackets", "Dresses", "Shirts", "Trousers", "Coats", "Tops", "Knitwear"];

export default function AllProductsPage() {
    const [activeFilter, setActiveFilter] = useState("All");

    const filtered =
        activeFilter === "All"
            ? allProducts
            : allProducts.filter((p) => p.category === activeFilter);

    return (
        <PageLayout>
            <section className="avshop_shell">
                <div className="universal_container">
                    <div className="avshop_header">
                        <h1 className="avshop_title">Shop All</h1>
                        <p className="avshop_count">{filtered.length} products</p>
                    </div>

                    <div className="avshop_filters">
                        {categories.map((cat) => (
                            <button
                                key={cat}
                                className={`avshop_filter_btn ${activeFilter === cat ? "avshop_filter_btn_active" : ""}`}
                                onClick={() => setActiveFilter(cat)}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>

                    <div className="avshop_grid">
                        {filtered.map((product) => (
                            <Link
                                href={`/product/${product.slug}`}
                                className="avshop_card"
                                key={product.id}
                            >
                                <div className="avshop_card_img_wrap">
                                    <img src={product.image} alt={product.name} />
                                </div>
                                <div className="avshop_card_info">
                                    <h3>{product.name}</h3>
                                    <p>${product.price}</p>
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>
        </PageLayout>
    );
}