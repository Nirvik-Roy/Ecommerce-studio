"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import "./SellerLayout.css";

const navItems = [
    { href: "/seller/dashboard", label: "Dashboard", icon: "fa-solid fa-chart-line" },
    { href: "/seller/products", label: "Products", icon: "fa-solid fa-box-open" },
    { href: "/seller/orders", label: "Orders", icon: "fa-solid fa-receipt" },
    { href: "/seller/analytics", label: "Analytics", icon: "fa-solid fa-chart-pie" },
    { href: "/seller/settings", label: "Settings", icon: "fa-solid fa-gear" },
];

export default function SellerLayout({ children }) {
    const pathname = usePathname();
    const [sidebarOpen, setSidebarOpen] = useState(false);

    return (
        <div className="avsell_shell">
            {/* Sidebar */}
            <aside className={`avsell_sidebar ${sidebarOpen ? "avsell_sidebar_open" : ""}`}>
                <Link href="/seller/dashboard" className="avsell_logo">
                    <span className="avsell_logo_icon">✦</span>
                    <span>Aurevo Seller</span>
                </Link>

                <nav className="avsell_nav">
                    {navItems.map((item) => (
                        <Link
                            key={item.href}
                            href={item.href}
                            className={`avsell_nav_item ${
                                pathname === item.href || pathname.startsWith(item.href + "/")
                                    ? "avsell_nav_active"
                                    : ""
                            }`}
                            onClick={() => setSidebarOpen(false)}
                        >
                            <i className={item.icon}></i>
                            <span>{item.label}</span>
                        </Link>
                    ))}
                </nav>

                <div className="avsell_sidebar_footer">
                    <div className="avsell_seller_info">
                        <div className="avsell_avatar">S</div>
                        <div>
                            <div className="avsell_seller_name">Store Owner</div>
                            <div className="avsell_seller_email">seller@aurevo.com</div>
                        </div>
                    </div>
                    <Link href="/seller/login" className="avsell_logout">
                        <i className="fa-solid fa-arrow-right-from-bracket"></i>
                        <span>Logout</span>
                    </Link>
                </div>
            </aside>

            {/* Main content */}
            <div className="avsell_main">
                <header className="avsell_topbar">
                    <button
                        className="avsell_hamburger"
                        onClick={() => setSidebarOpen(!sidebarOpen)}
                    >
                        <i className={`fa-solid ${sidebarOpen ? "fa-xmark" : "fa-bars"}`}></i>
                    </button>

                    <div className="avsell_topbar_right">
                        <button className="avsell_topbar_icon">
                            <i className="fa-regular fa-bell"></i>
                            <span className="avsell_topbar_badge"></span>
                        </button>
                        <Link href="/" className="avsell_topbar_link">
                            <i className="fa-solid fa-store"></i>
                            <span>View Store</span>
                        </Link>
                    </div>
                </header>

                <main className="avsell_content">{children}</main>
            </div>

            {/* Mobile overlay */}
            {sidebarOpen && (
                <div
                    className="avsell_overlay"
                    onClick={() => setSidebarOpen(false)}
                ></div>
            )}
        </div>
    );
}
