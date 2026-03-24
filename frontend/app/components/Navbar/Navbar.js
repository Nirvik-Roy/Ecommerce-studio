"use client";

import Link from "next/link";
import { useState } from "react";
import { useTheme } from "../ThemeProvider";
import "./Navbar.css";

export default function Navbar() {
    const { theme, toggleTheme } = useTheme();
    const [mobileOpen, setMobileOpen] = useState(false);

    return (
        <header className="avnav_shell">
            <div className="avnav_inner universal_container">
                <Link href="/" className="avnav_logo">
                    <span className="avnav_logo_icon">✦</span>
                    Aurevo
                </Link>

                <nav className={`avnav_links ${mobileOpen ? "avnav_links_open" : ""}`}>
                    <Link href="/" onClick={() => setMobileOpen(false)}>
                        Home
                    </Link>
                    <Link href="/all-products" onClick={() => setMobileOpen(false)}>
                        Shop
                    </Link>
                    <Link href="/collections" onClick={() => setMobileOpen(false)}>
                        Collections
                    </Link>
                    <Link href="/about" onClick={() => setMobileOpen(false)}>
                        About
                    </Link>
                    <Link href="/contact" onClick={() => setMobileOpen(false)}>
                        Contact
                    </Link>
                    <Link href="/login">Login</Link>
                </nav>

                <div className="avnav_right">
                    <button className="avnav_theme_btn" onClick={toggleTheme}>
                        <i className={`fa-solid ${theme === "light" ? "fa-moon" : "fa-sun"}`}></i>
                    </button>

                    <Link href="/wishlist" className="avnav_icon_link">
                        <i className="fa-regular fa-heart"></i>
                    </Link>

                    <Link href="/cart" className="avnav_icon_link">
                        <i className="fa-solid fa-bag-shopping"></i>
                        <span className="avnav_cart_badge">3</span>
                    </Link>

                    <button
                        className="avnav_hamburger"
                        onClick={() => setMobileOpen(!mobileOpen)}
                    >
                        <i className={`fa-solid ${mobileOpen ? "fa-xmark" : "fa-bars"}`}></i>
                    </button>
                </div>
            </div>
        </header>
    );
}