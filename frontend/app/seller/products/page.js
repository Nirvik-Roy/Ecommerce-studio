"use client";

import { useState } from "react";
import Link from "next/link";
import "../../animations.css";
import "./Products.css";

const allProducts = [
    { id: 1, name: "Noir Sculpt Jacket", price: 180, stock: 12, status: "Active", category: "Jackets" },
    { id: 2, name: "Clay Form Dress", price: 145, stock: 8, status: "Active", category: "Dresses" },
    { id: 3, name: "Ivory Flow Shirt", price: 90, stock: 0, status: "Draft", category: "Shirts" },
    { id: 4, name: "Sand Luxe Trouser", price: 120, stock: 15, status: "Active", category: "Trousers" },
    { id: 5, name: "Amber Drape Coat", price: 220, stock: 5, status: "Active", category: "Coats" },
    { id: 6, name: "Silk Arc Top", price: 110, stock: 0, status: "Draft", category: "Tops" },
    { id: 7, name: "Motion Fit Pants", price: 130, stock: 20, status: "Active", category: "Trousers" },
    { id: 8, name: "Dusk Knit Cardigan", price: 160, stock: 3, status: "Active", category: "Knitwear" },
];

export default function SellerProductsPage() {
    const [search, setSearch] = useState("");
    const [filter, setFilter] = useState("All");

    const filtered = allProducts
        .filter((p) => filter === "All" || p.status === filter)
        .filter((p) => p.name.toLowerCase().includes(search.toLowerCase()));

    return (
        <div>
            <div className="avprod_header anim-fade-up anim-delay-1">
                <div>
                    <h1 className="avsell_content_title font-display">Products</h1>
                    <p className="avsell_content_subtitle">
                        {allProducts.length} products in your store
                    </p>
                </div>
                <Link href="/seller/products/add" className="avprod_add_btn">
                    <i className="fa-solid fa-plus"></i>
                    Add Product
                </Link>
            </div>

            {/* Filters */}
            <div className="avprod_filters anim-fade-up anim-delay-2">
                <div className="avprod_search_wrap">
                    <i className="fa-solid fa-magnifying-glass"></i>
                    <input
                        type="text"
                        placeholder="Search products..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                </div>
                <div className="avprod_filter_btns">
                    {["All", "Active", "Draft"].map((f) => (
                        <button
                            key={f}
                            className={`avprod_filter_btn ${filter === f ? "avprod_filter_active" : ""}`}
                            onClick={() => setFilter(f)}
                        >
                            {f}
                        </button>
                    ))}
                </div>
            </div>

            {/* Products Table */}
            <div className="avprod_table_card anim-fade-up anim-delay-3">
                <div className="avprod_table_wrap">
                    <table className="avprod_table">
                        <thead>
                            <tr>
                                <th>Product</th>
                                <th>Category</th>
                                <th>Price</th>
                                <th>Stock</th>
                                <th>Status</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filtered.map((product) => (
                                <tr key={product.id}>
                                    <td className="avprod_table_name">{product.name}</td>
                                    <td>{product.category}</td>
                                    <td className="avprod_table_price">${product.price}</td>
                                    <td>
                                        <span
                                            className={
                                                product.stock === 0
                                                    ? "avprod_stock_out"
                                                    : product.stock < 5
                                                    ? "avprod_stock_low"
                                                    : ""
                                            }
                                        >
                                            {product.stock === 0 ? "Out of stock" : product.stock}
                                        </span>
                                    </td>
                                    <td>
                                        <span
                                            className={`avdash_status avdash_status_${product.status.toLowerCase()}`}
                                        >
                                            {product.status}
                                        </span>
                                    </td>
                                    <td>
                                        <div className="avprod_actions">
                                            <button className="avprod_action_btn" title="Edit">
                                                <i className="fa-regular fa-pen-to-square"></i>
                                            </button>
                                            <button className="avprod_action_btn" title="Delete">
                                                <i className="fa-regular fa-trash-can"></i>
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {filtered.length === 0 && (
                    <div className="avprod_empty">
                        <i className="fa-solid fa-box-open"></i>
                        <p>No products found</p>
                    </div>
                )}
            </div>
        </div>
    );
}
