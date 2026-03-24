"use client";

import { useState } from "react";
import PageLayout from "../../components/PageLayout/PageLayout";
import "./OrderTracking.css";

const mockOrders = {
    "AVR-20250315-001": {
        id: "AVR-20250315-001",
        date: "March 15, 2025",
        total: 325,
        status: "shipped",
        items: [
            { name: "Noir Sculpt Jacket", qty: 1, price: 180, image: "/images/p1.jpg" },
            { name: "Clay Form Dress", qty: 1, price: 145, image: "/images/p2.jpg" },
        ],
        timeline: [
            { step: "Order Placed", date: "March 15, 2025", completed: true },
            { step: "Payment Confirmed", date: "March 15, 2025", completed: true },
            { step: "Processing", date: "March 16, 2025", completed: true },
            { step: "Shipped", date: "March 17, 2025", completed: true },
            { step: "Out for Delivery", date: "Estimated March 22", completed: false },
            { step: "Delivered", date: "—", completed: false },
        ],
        trackingNumber: "AWB98765432IN",
        carrier: "Express Logistics",
        address: "Flat 4B, Fashion Lane, Kolkata 700001",
    },
};

export default function OrderTrackingPage() {
    const [orderId, setOrderId] = useState("");
    const [searched, setSearched] = useState(false);
    const [order, setOrder] = useState(null);

    const handleSearch = (e) => {
        e.preventDefault();
        const found = mockOrders[orderId.trim().toUpperCase()] || null;
        setOrder(found);
        setSearched(true);
    };

    return (
        <PageLayout>
            <section className="avtrack_shell">
                <div className="universal_container">
                    <div className="avtrack_header">
                        <span className="avtrack_kicker">✦ Order Status</span>
                        <h1 className="avtrack_title">Track Your Order</h1>
                        <p className="avtrack_subtitle">
                            Enter your order ID to view real-time status and delivery updates.
                        </p>
                    </div>

                    <form className="avtrack_search_form" onSubmit={handleSearch}>
                        <div className="avtrack_search_wrap">
                            <i className="fa-solid fa-magnifying-glass"></i>
                            <input
                                type="text"
                                placeholder="Enter Order ID (e.g. AVR-20250315-001)"
                                value={orderId}
                                onChange={(e) => setOrderId(e.target.value)}
                            />
                        </div>
                        <button type="submit" className="avtrack_search_btn">
                            Track Order
                        </button>
                    </form>

                    {searched && !order && (
                        <div className="avtrack_not_found">
                            <i className="fa-regular fa-face-frown"></i>
                            <h3>No order found</h3>
                            <p>
                                We couldn't find an order with that ID. Please check and try
                                again.
                            </p>
                        </div>
                    )}

                    {order && (
                        <div className="avtrack_result">
                            <div className="avtrack_summary_card">
                                <div className="avtrack_summary_top">
                                    <div>
                                        <h3>Order #{order.id}</h3>
                                        <p>Placed on {order.date}</p>
                                    </div>
                                    <div className="avtrack_status_badge">
                                        <i className="fa-solid fa-truck-fast"></i>
                                        <span>{order.status}</span>
                                    </div>
                                </div>

                                <div className="avtrack_meta_row">
                                    <div className="avtrack_meta_item">
                                        <span className="avtrack_meta_label">Total</span>
                                        <span className="avtrack_meta_value">${order.total}</span>
                                    </div>
                                    <div className="avtrack_meta_item">
                                        <span className="avtrack_meta_label">Tracking #</span>
                                        <span className="avtrack_meta_value">{order.trackingNumber}</span>
                                    </div>
                                    <div className="avtrack_meta_item">
                                        <span className="avtrack_meta_label">Carrier</span>
                                        <span className="avtrack_meta_value">{order.carrier}</span>
                                    </div>
                                    <div className="avtrack_meta_item">
                                        <span className="avtrack_meta_label">Delivery To</span>
                                        <span className="avtrack_meta_value">{order.address}</span>
                                    </div>
                                </div>
                            </div>

                            <div className="avtrack_progress_card">
                                <h3>Shipment Progress</h3>

                                <div className="avtrack_timeline">
                                    {order.timeline.map((step, index) => (
                                        <div
                                            className={`avtrack_step ${step.completed ? "avtrack_step_done" : ""}`}
                                            key={index}
                                        >
                                            <div className="avtrack_step_dot_col">
                                                <div className="avtrack_step_dot">
                                                    {step.completed && <i className="fa-solid fa-check"></i>}
                                                </div>
                                                {index < order.timeline.length - 1 && (
                                                    <div
                                                        className={`avtrack_step_line ${step.completed ? "avtrack_step_line_done" : ""}`}
                                                    ></div>
                                                )}
                                            </div>

                                            <div className="avtrack_step_content">
                                                <h4>{step.step}</h4>
                                                <p>{step.date}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div className="avtrack_items_card">
                                <h3>Items in This Order</h3>

                                <div className="avtrack_items_list">
                                    {order.items.map((item, i) => (
                                        <div className="avtrack_item_row" key={i}>
                                            <img src={item.image} alt={item.name} />
                                            <div className="avtrack_item_info">
                                                <h4>{item.name}</h4>
                                                <p>Qty: {item.qty}</p>
                                            </div>
                                            <span className="avtrack_item_price">${item.price}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </section>
        </PageLayout>
    );
}