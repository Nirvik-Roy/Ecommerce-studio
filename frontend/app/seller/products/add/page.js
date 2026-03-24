"use client";

import { useState } from "react";
import "../../../animations.css";
import "./AddProduct.css";

export default function AddProductPage() {
    const [name, setName] = useState("");
    const [description, setDescription] = useState("");
    const [price, setPrice] = useState("");
    const [category, setCategory] = useState("");
    const [stock, setStock] = useState("");
    const [status, setStatus] = useState("Active");
    const [expanded, setExpanded] = useState({ basic: true, pricing: true, images: true, inventory: true });

    const toggle = (section) => {
        setExpanded((prev) => ({ ...prev, [section]: !prev[section] }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        alert("Product created (demo)");
    };

    return (
        <div>
            <h1 className="avsell_content_title font-display anim-fade-up anim-delay-1">
                Add Product
            </h1>
            <p className="avsell_content_subtitle anim-fade-up anim-delay-2">
                Create a new product listing for your store
            </p>

            <form onSubmit={handleSubmit}>
                {/* Basic Info */}
                <div className="avadd_section anim-fade-up anim-delay-3">
                    <button type="button" className="avadd_section_header" onClick={() => toggle("basic")}>
                        <h3 className="font-display">Basic Information</h3>
                        <i className={`fa-solid ${expanded.basic ? "fa-chevron-up" : "fa-chevron-down"}`}></i>
                    </button>
                    {expanded.basic && (
                        <div className="avadd_section_body">
                            <div className="avadd_field">
                                <label>Product Name</label>
                                <input
                                    type="text"
                                    placeholder="e.g. Noir Sculpt Jacket"
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                />
                            </div>
                            <div className="avadd_field">
                                <label>Description</label>
                                <textarea
                                    rows={4}
                                    placeholder="Describe your product..."
                                    value={description}
                                    onChange={(e) => setDescription(e.target.value)}
                                />
                            </div>
                            <div className="avadd_row">
                                <div className="avadd_field">
                                    <label>Category</label>
                                    <select value={category} onChange={(e) => setCategory(e.target.value)}>
                                        <option value="">Select category</option>
                                        <option>Jackets</option>
                                        <option>Dresses</option>
                                        <option>Shirts</option>
                                        <option>Trousers</option>
                                        <option>Coats</option>
                                        <option>Tops</option>
                                        <option>Knitwear</option>
                                    </select>
                                </div>
                                <div className="avadd_field">
                                    <label>Status</label>
                                    <select value={status} onChange={(e) => setStatus(e.target.value)}>
                                        <option>Active</option>
                                        <option>Draft</option>
                                    </select>
                                </div>
                            </div>
                        </div>
                    )}
                </div>

                {/* Pricing */}
                <div className="avadd_section anim-fade-up anim-delay-4">
                    <button type="button" className="avadd_section_header" onClick={() => toggle("pricing")}>
                        <h3 className="font-display">Pricing</h3>
                        <i className={`fa-solid ${expanded.pricing ? "fa-chevron-up" : "fa-chevron-down"}`}></i>
                    </button>
                    {expanded.pricing && (
                        <div className="avadd_section_body">
                            <div className="avadd_row">
                                <div className="avadd_field">
                                    <label>Price ($)</label>
                                    <input
                                        type="number"
                                        placeholder="0.00"
                                        value={price}
                                        onChange={(e) => setPrice(e.target.value)}
                                    />
                                </div>
                                <div className="avadd_field">
                                    <label>Compare at Price ($)</label>
                                    <input type="number" placeholder="0.00" />
                                </div>
                            </div>
                        </div>
                    )}
                </div>

                {/* Images */}
                <div className="avadd_section anim-fade-up anim-delay-5">
                    <button type="button" className="avadd_section_header" onClick={() => toggle("images")}>
                        <h3 className="font-display">Images</h3>
                        <i className={`fa-solid ${expanded.images ? "fa-chevron-up" : "fa-chevron-down"}`}></i>
                    </button>
                    {expanded.images && (
                        <div className="avadd_section_body">
                            <div className="avadd_dropzone">
                                <i className="fa-solid fa-cloud-arrow-up"></i>
                                <p>Drag and drop images here, or click to browse</p>
                                <span>PNG, JPG up to 5MB</span>
                            </div>
                        </div>
                    )}
                </div>

                {/* Inventory */}
                <div className="avadd_section anim-fade-up anim-delay-6">
                    <button type="button" className="avadd_section_header" onClick={() => toggle("inventory")}>
                        <h3 className="font-display">Inventory</h3>
                        <i className={`fa-solid ${expanded.inventory ? "fa-chevron-up" : "fa-chevron-down"}`}></i>
                    </button>
                    {expanded.inventory && (
                        <div className="avadd_section_body">
                            <div className="avadd_row">
                                <div className="avadd_field">
                                    <label>Stock Quantity</label>
                                    <input
                                        type="number"
                                        placeholder="0"
                                        value={stock}
                                        onChange={(e) => setStock(e.target.value)}
                                    />
                                </div>
                                <div className="avadd_field">
                                    <label>SKU</label>
                                    <input type="text" placeholder="SKU-001" />
                                </div>
                            </div>
                        </div>
                    )}
                </div>

                {/* Submit */}
                <div className="avadd_actions anim-fade-up anim-delay-7">
                    <button type="button" className="avadd_cancel">
                        Cancel
                    </button>
                    <button type="submit" className="avadd_submit">
                        Create Product
                    </button>
                </div>
            </form>
        </div>
    );
}
