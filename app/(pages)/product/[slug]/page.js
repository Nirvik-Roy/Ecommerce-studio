"use client";

import { useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import PageLayout from "../../../components/PageLayout/PageLayout";
import "./ProductDetail.css";

const allProducts = [
    {
        slug: "noir-sculpt-jacket",
        name: "Noir Sculpt Jacket",
        price: 180,
        oldPrice: null,
        images: ["/images/p1.jpg", "/images/p2.jpg", "/images/p3.jpg", "/images/p4.jpg"],
        category: "Jackets",
        tag: "New",
        description:
            "A structured jacket with sculpted shoulders and a cinched waist, crafted from premium Italian wool blend. Designed to transition from editorial shoots to evening events with effortless grace.",
        details: [
            "Italian wool blend fabric",
            "Sculpted shoulder construction",
            "Interior silk lining",
            "Two front flap pockets",
            "Single button closure",
            "Dry clean only",
        ],
        sizes: ["XS", "S", "M", "L", "XL"],
        colors: ["Charcoal", "Ivory", "Sand"],
        sku: "AVR-NJ-2025-001",
        inStock: true,
        relatedSlugs: ["clay-form-dress", "ivory-flow-shirt", "sand-luxe-trouser"],
    },
    {
        slug: "clay-form-dress",
        name: "Clay Form Dress",
        price: 145,
        oldPrice: null,
        images: ["/images/p2.jpg", "/images/p1.jpg", "/images/p3.jpg"],
        category: "Dresses",
        tag: "Best Seller",
        description:
            "A flowing midi dress in warm clay tones, designed with a bias cut that drapes beautifully against the body. Perfect for elevated everyday dressing.",
        details: [
            "100% Tencel lyocell fabric",
            "Bias cut construction",
            "Hidden side zip closure",
            "Midi length",
            "Machine washable cold",
        ],
        sizes: ["XS", "S", "M", "L"],
        colors: ["Clay", "Dusty Rose", "Slate"],
        sku: "AVR-CD-2025-002",
        inStock: true,
        relatedSlugs: ["noir-sculpt-jacket", "ivory-flow-shirt", "sand-luxe-trouser"],
    },
    {
        slug: "ivory-flow-shirt",
        name: "Ivory Flow Shirt",
        price: 90,
        oldPrice: null,
        images: ["/images/p3.jpg", "/images/p1.jpg", "/images/p4.jpg"],
        category: "Shirts",
        tag: "Iconic",
        description:
            "An oversized linen-blend shirt in soft ivory, featuring a relaxed silhouette with dropped shoulders. The essential piece for warm-weather layering.",
        details: [
            "Linen-cotton blend",
            "Oversized relaxed fit",
            "Mother-of-pearl buttons",
            "Curved hemline",
            "Machine washable",
        ],
        sizes: ["S", "M", "L", "XL"],
        colors: ["Ivory", "Soft Blue", "Natural"],
        sku: "AVR-IF-2025-003",
        inStock: true,
        relatedSlugs: ["noir-sculpt-jacket", "clay-form-dress", "sand-luxe-trouser"],
    },
    {
        slug: "sand-luxe-trouser",
        name: "Sand Luxe Trouser",
        price: 120,
        oldPrice: null,
        images: ["/images/p4.jpg", "/images/p2.jpg", "/images/p3.jpg"],
        category: "Trousers",
        tag: "Trending",
        description:
            "Wide-leg trousers in a rich sand hue, constructed from structured crepe with a high waist and clean front pleat. A modern essential for the refined wardrobe.",
        details: [
            "Crepe fabric with stretch",
            "High rise waist",
            "Front pleat detail",
            "Wide leg silhouette",
            "Side zip closure",
            "Dry clean recommended",
        ],
        sizes: ["XS", "S", "M", "L", "XL"],
        colors: ["Sand", "Charcoal", "Off White"],
        sku: "AVR-SL-2025-004",
        inStock: true,
        relatedSlugs: ["noir-sculpt-jacket", "clay-form-dress", "ivory-flow-shirt"],
    },
    {
        slug: "amber-drape-coat",
        name: "Amber Drape Coat",
        price: 160,
        oldPrice: 220,
        images: ["/images/s1.jpg", "/images/p1.jpg", "/images/p2.jpg"],
        category: "Coats",
        tag: "Sale",
        description:
            "A draped overcoat in warm amber, designed with an open front and a waterfall collar. Lightweight enough for transitional weather, elegant enough for evening outings.",
        details: [
            "Wool-cashmere blend",
            "Waterfall collar design",
            "Open front — no closure",
            "Side seam pockets",
            "Fully lined",
            "Dry clean only",
        ],
        sizes: ["S", "M", "L"],
        colors: ["Amber", "Camel"],
        sku: "AVR-AD-2025-005",
        inStock: true,
        relatedSlugs: ["silk-arc-top", "motion-fit-pants", "noir-sculpt-jacket"],
    },
    {
        slug: "silk-arc-top",
        name: "Silk Arc Top",
        price: 78,
        oldPrice: 110,
        images: ["/images/s2.jpg", "/images/p3.jpg", "/images/p4.jpg"],
        category: "Tops",
        tag: "Sale",
        description:
            "A fluid silk top with an asymmetric hemline and delicate arc seaming. Designed to feel weightless against the skin with a subtle sheen.",
        details: [
            "100% Mulberry silk",
            "Asymmetric hemline",
            "Invisible back zip",
            "Hand wash recommended",
        ],
        sizes: ["XS", "S", "M", "L"],
        colors: ["Blush", "Ivory", "Midnight"],
        sku: "AVR-SA-2025-006",
        inStock: true,
        relatedSlugs: ["amber-drape-coat", "motion-fit-pants", "clay-form-dress"],
    },
    {
        slug: "motion-fit-pants",
        name: "Motion Fit Pants",
        price: 89,
        oldPrice: 130,
        images: ["/images/s3.jpg", "/images/p1.jpg", "/images/p2.jpg"],
        category: "Trousers",
        tag: "Sale",
        description:
            "Athletic-inspired tailored pants with a tapered leg and elastic waistband. Constructed from four-way stretch fabric for ultimate comfort and movement.",
        details: [
            "Four-way stretch fabric",
            "Elastic waistband with drawstring",
            "Tapered leg",
            "Two side pockets",
            "Machine washable",
        ],
        sizes: ["S", "M", "L", "XL"],
        colors: ["Dark Olive", "Stone", "Black"],
        sku: "AVR-MF-2025-007",
        inStock: false,
        relatedSlugs: ["amber-drape-coat", "silk-arc-top", "sand-luxe-trouser"],
    },
    {
        slug: "dusk-knit-cardigan",
        name: "Dusk Knit Cardigan",
        price: 160,
        oldPrice: null,
        images: ["/images/p1.jpg", "/images/p4.jpg", "/images/p3.jpg"],
        category: "Knitwear",
        tag: "New",
        description:
            "A chunky knit cardigan in warm dusk tones, featuring an oversized fit with ribbed cuffs and a shawl collar. The perfect layering companion.",
        details: [
            "Merino wool blend",
            "Shawl collar",
            "Ribbed cuffs and hem",
            "Oversized fit",
            "Two patch pockets",
        ],
        sizes: ["S", "M", "L"],
        colors: ["Dusk", "Cream", "Graphite"],
        sku: "AVR-DK-2025-008",
        inStock: true,
        relatedSlugs: ["noir-sculpt-jacket", "ivory-flow-shirt", "clay-form-dress"],
    },
];

export default function ProductDetailPage() {
    const params = useParams();
    const product = allProducts.find((p) => p.slug === params.slug);

    const [selectedSize, setSelectedSize] = useState("");
    const [selectedColor, setSelectedColor] = useState("");
    const [mainImage, setMainImage] = useState(0);
    const [quantity, setQuantity] = useState(1);
    const [activeTab, setActiveTab] = useState("description");
    const [addedToCart, setAddedToCart] = useState(false);
    const [addedToWish, setAddedToWish] = useState(false);

    if (!product) {
        return (
            <PageLayout>
                <section className="avpd_shell">
                    <div className="universal_container">
                        <div className="avpd_not_found">
                            <h1>Product Not Found</h1>
                            <p>Sorry, we couldn't find the product you're looking for.</p>
                            <Link href="/all-products" className="avpd_back_link">
                                <i className="fa-solid fa-arrow-left"></i> Back to Shop
                            </Link>
                        </div>
                    </div>
                </section>
            </PageLayout>
        );
    }

    const relatedProducts = allProducts.filter((p) =>
        product.relatedSlugs.includes(p.slug)
    );

    const handleAddToCart = () => {
        setAddedToCart(true);
        setTimeout(() => setAddedToCart(false), 2500);
    };

    const handleAddToWish = () => {
        setAddedToWish(!addedToWish);
    };

    const discount = product.oldPrice
        ? Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100)
        : 0;

    return (
        <PageLayout>
            <section className="avpd_shell">
                <div className="universal_container">
                    <div className="avpd_breadcrumb">
                        <Link href="/">Home</Link>
                        <span>/</span>
                        <Link href="/all-products">Shop</Link>
                        <span>/</span>
                        <span className="avpd_breadcrumb_current">{product.name}</span>
                    </div>

                    <div className="avpd_main_grid">
                        <div className="avpd_gallery">
                            <div className="avpd_main_img_wrap">
                                <img
                                    src={product.images[mainImage]}
                                    alt={product.name}
                                    className="avpd_main_img"
                                />

                                {product.oldPrice && (
                                    <span className="avpd_sale_badge">{discount}% OFF</span>
                                )}

                                {!product.oldPrice && product.tag && (
                                    <span className="avpd_tag_badge">{product.tag}</span>
                                )}
                            </div>

                            <div className="avpd_thumb_row">
                                {product.images.map((img, i) => (
                                    <button
                                        key={i}
                                        className={`avpd_thumb ${mainImage === i ? "avpd_thumb_active" : ""}`}
                                        onClick={() => setMainImage(i)}
                                    >
                                        <img src={img} alt={`Thumb ${i + 1}`} />
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div className="avpd_info">
                            <span className="avpd_category">{product.category}</span>
                            <h1 className="avpd_name">{product.name}</h1>

                            <div className="avpd_price_row">
                                {product.oldPrice && (
                                    <span className="avpd_old_price">${product.oldPrice}</span>
                                )}
                                <span className="avpd_price">${product.price}</span>
                            </div>

                            <p className="avpd_short_desc">{product.description}</p>

                            <div className="avpd_option_group">
                                <h4>Color</h4>
                                <div className="avpd_options_row">
                                    {product.colors.map((color) => (
                                        <button
                                            key={color}
                                            className={`avpd_option_btn ${selectedColor === color ? "avpd_option_btn_active" : ""}`}
                                            onClick={() => setSelectedColor(color)}
                                        >
                                            {color}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            <div className="avpd_option_group">
                                <h4>Size</h4>
                                <div className="avpd_options_row">
                                    {product.sizes.map((size) => (
                                        <button
                                            key={size}
                                            className={`avpd_option_btn avpd_size_btn ${selectedSize === size ? "avpd_option_btn_active" : ""}`}
                                            onClick={() => setSelectedSize(size)}
                                        >
                                            {size}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            <div className="avpd_option_group">
                                <h4>Quantity</h4>
                                <div className="avpd_qty_wrap">
                                    <button
                                        className="avpd_qty_btn"
                                        onClick={() => setQuantity(Math.max(1, quantity - 1))}
                                    >
                                        −
                                    </button>
                                    <span className="avpd_qty_val">{quantity}</span>
                                    <button
                                        className="avpd_qty_btn"
                                        onClick={() => setQuantity(quantity + 1)}
                                    >
                                        +
                                    </button>
                                </div>
                            </div>

                            <div className="avpd_action_row">
                                {product.inStock ? (
                                    <button
                                        className={`avpd_add_cart_btn ${addedToCart ? "avpd_added" : ""}`}
                                        onClick={handleAddToCart}
                                    >
                                        <i className={`fa-solid ${addedToCart ? "fa-check" : "fa-bag-shopping"}`}></i>
                                        <span>{addedToCart ? "Added to Cart" : "Add to Cart"}</span>
                                    </button>
                                ) : (
                                    <button className="avpd_add_cart_btn avpd_out_of_stock" disabled>
                                        Out of Stock
                                    </button>
                                )}

                                <button
                                    className={`avpd_wish_btn ${addedToWish ? "avpd_wish_active" : ""}`}
                                    onClick={handleAddToWish}
                                >
                                    <i className={`${addedToWish ? "fa-solid" : "fa-regular"} fa-heart`}></i>
                                </button>
                            </div>

                            <div className="avpd_meta">
                                <p>
                                    <span>SKU:</span> {product.sku}
                                </p>
                                <p>
                                    <span>Availability:</span>{" "}
                                    {product.inStock ? "In Stock" : "Out of Stock"}
                                </p>
                            </div>

                            <div className="avpd_trust_row">
                                <div className="avpd_trust_item">
                                    <i className="fa-solid fa-truck-fast"></i>
                                    <span>Free Shipping</span>
                                </div>
                                <div className="avpd_trust_item">
                                    <i className="fa-solid fa-rotate-left"></i>
                                    <span>14-Day Returns</span>
                                </div>
                                <div className="avpd_trust_item">
                                    <i className="fa-solid fa-shield-halved"></i>
                                    <span>Secure Checkout</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="avpd_tabs_section">
                        <div className="avpd_tabs_bar">
                            <button
                                className={`avpd_tab_btn ${activeTab === "description" ? "avpd_tab_btn_active" : ""}`}
                                onClick={() => setActiveTab("description")}
                            >
                                Description
                            </button>
                            <button
                                className={`avpd_tab_btn ${activeTab === "details" ? "avpd_tab_btn_active" : ""}`}
                                onClick={() => setActiveTab("details")}
                            >
                                Product Details
                            </button>
                            <button
                                className={`avpd_tab_btn ${activeTab === "shipping" ? "avpd_tab_btn_active" : ""}`}
                                onClick={() => setActiveTab("shipping")}
                            >
                                Shipping & Returns
                            </button>
                        </div>

                        <div className="avpd_tab_content">
                            {activeTab === "description" && (
                                <p>{product.description}</p>
                            )}

                            {activeTab === "details" && (
                                <ul className="avpd_details_list">
                                    {product.details.map((detail, i) => (
                                        <li key={i}>
                                            <i className="fa-solid fa-check"></i>
                                            <span>{detail}</span>
                                        </li>
                                    ))}
                                </ul>
                            )}

                            {activeTab === "shipping" && (
                                <div>
                                    <p>Free standard shipping on orders over $100.</p>
                                    <p>Domestic delivery: 5–7 business days.</p>
                                    <p>International delivery: 10–15 business days.</p>
                                    <p>Returns accepted within 14 days of delivery for unworn items with tags.</p>
                                </div>
                            )}
                        </div>
                    </div>

                    {relatedProducts.length > 0 && (
                        <div className="avpd_related">
                            <h2 className="avpd_related_title">You May Also Like</h2>
                            <div className="avpd_related_grid">
                                {relatedProducts.map((rp) => (
                                    <Link
                                        href={`/product/${rp.slug}`}
                                        className="avpd_related_card"
                                        key={rp.slug}
                                    >
                                        <div className="avpd_related_img_wrap">
                                            <img src={rp.images[0]} alt={rp.name} />
                                        </div>
                                        <div className="avpd_related_info">
                                            <h3>{rp.name}</h3>
                                            <p>${rp.price}</p>
                                        </div>
                                    </Link>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            </section>
        </PageLayout>
    );
}