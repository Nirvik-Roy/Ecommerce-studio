"use client";

import { useState } from "react";
import Link from "next/link";
import PageLayout from "../../components/PageLayout/PageLayout";
import "./AllProducts.css";

const allProducts = [
    { id: 1, name: "Noir Sculpt Jacket", price: 180, image: "/images/p1.jpg", category: "Jackets", slug: "noir-sculpt-jacket" },
    { id: 2, name: "Clay Form Dress", price: 145, image: "/images/p2.jpg", category: "Dresses", slug: "clay-form-dress" },
    { id: 3, name: "Ivory Flow Shirt", price: 90, image: "/images/p3.jpg", category: "Shirts", slug: "ivory-flow-shirt" },
    { id: 4, name: "Sand Luxe Trouser", price: 120, image: "/images/p4.jpg", category: "Trousers", slug: "sand-luxe-trouser" },
    { id: 5, name: "Amber Drape Coat", price: 220, image: "/images/s1.jpg", category: "Coats", slug: "amber-drape-coat" },
    { id: 6, name: "Silk Arc Top", price: 110, image: "/images/s2.jpg", category: "Tops", slug: "silk-arc-top" },
    { id: 7, name: "Motion Fit Pants", price: 130, image: "/images/s3.jpg", category: "Trousers", slug: "motion-fit-pants" },
    { id: 8, name: "Dusk Knit Cardigan", price: 160, image: "/images/p1.jpg", category: "Knitwear", slug: "dusk-knit-cardigan" },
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