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

const priceRanges = [
    { key: "all", label: "All Prices" },
    { key: "under100", label: "Under $100" },
    { key: "100to200", label: "$100 – $200" },
    { key: "over200", label: "$200+" },
];

const sortOptions = [
    { key: "featured", label: "Featured" },
    { key: "price-asc", label: "Price: Low to High" },
    { key: "price-desc", label: "Price: High to Low" },
    { key: "newest", label: "Newest First" },
    { key: "name", label: "Name: A – Z" },
];

export default function AllProductsPage() {
    const [activeCategory, setActiveCategory] = useState("All");
    const [activePrice, setActivePrice] = useState("all");
    const [sortBy, setSortBy] = useState("featured");

    const filtered = allProducts
        .filter((p) => activeCategory === "All" || p.category === activeCategory)
        .filter((p) => {
            if (activePrice === "all") return true;
            if (activePrice === "under100") return p.price < 100;
            if (activePrice === "100to200") return p.price >= 100 && p.price <= 200;
            if (activePrice === "over200") return p.price > 200;
            return true;
        })
        .toSorted((a, b) => {
            if (sortBy === "price-asc") return a.price - b.price;
            if (sortBy === "price-desc") return b.price - a.price;
            if (sortBy === "name") return a.name.localeCompare(b.name);
            if (sortBy === "newest") return b.id - a.id;
            return 0;
        });

    return (
        <PageLayout>
            <section className="avshop_shell">
                <div className="universal_container">
                    {/* Header with title + sort */}
                    <div className="avshop_header">
                        <h1 className="avshop_title font-display">Shop All</h1>
                        <div className="avshop_header_right">
                            <label className="avshop_sort_label">Sort by:</label>
                            <select
                                className="avshop_sort_select"
                                value={sortBy}
                                onChange={(e) => setSortBy(e.target.value)}
                            >
                                {sortOptions.map((opt) => (
                                    <option key={opt.key} value={opt.key}>
                                        {opt.label}
                                    </option>
                                ))}
                            </select>
                            <span className="avshop_count">{filtered.length} products</span>
                        </div>
                    </div>

                    {/* Filter row: categories + price ranges */}
                    <div className="avshop_filter_row">
                        <div className="avshop_filter_group">
                            {categories.map((cat) => (
                                <button
                                    key={cat}
                                    className={`avshop_filter_btn ${activeCategory === cat ? "avshop_filter_btn_active" : ""}`}
                                    onClick={() => setActiveCategory(cat)}
                                >
                                    {cat}
                                </button>
                            ))}
                        </div>

                        <div className="avshop_filter_divider"></div>

                        <div className="avshop_filter_group">
                            {priceRanges.map((range) => (
                                <button
                                    key={range.key}
                                    className={`avshop_filter_btn avshop_price_btn ${activePrice === range.key ? "avshop_filter_btn_active" : ""}`}
                                    onClick={() => setActivePrice(range.key)}
                                >
                                    {range.label}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Product grid */}
                    <div className="avshop_grid">
                        {filtered.map((product) => (
                            <Link
                                href={`/product/${product.slug}`}
                                className="avshop_card"
                                key={product.id}
                            >
                                <div className="avshop_card_img_wrap">
                                    <img src={product.image} alt={product.name} loading="lazy" />
                                </div>
                                <div className="avshop_card_info">
                                    <h3 className="font-display">{product.name}</h3>
                                    <p>${product.price}</p>
                                </div>
                            </Link>
                        ))}
                    </div>

                    {/* Empty state */}
                    {filtered.length === 0 && (
                        <div className="avshop_empty">
                            <i className="fa-solid fa-box-open"></i>
                            <p>No products match your filters</p>
                            <button
                                className="avshop_empty_reset"
                                onClick={() => {
                                    setActiveCategory("All");
                                    setActivePrice("all");
                                }}
                            >
                                Clear Filters
                            </button>
                        </div>
                    )}
                </div>
            </section>
        </PageLayout>
    );
}
