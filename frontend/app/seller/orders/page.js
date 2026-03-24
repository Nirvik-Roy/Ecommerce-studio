"use client";

import { useState } from "react";
import "../../animations.css";
import "../../seller/dashboard/Dashboard.css";
import "./Orders.css";

const allOrders = [
    { id: "ORD-7291", customer: "Sarah M.", email: "sarah@email.com", date: "Mar 24, 2026", amount: "$248.00", items: 2, status: "Fulfilled" },
    { id: "ORD-7290", customer: "Alex K.", email: "alex@email.com", date: "Mar 24, 2026", amount: "$160.00", items: 1, status: "Pending" },
    { id: "ORD-7289", customer: "Priya R.", email: "priya@email.com", date: "Mar 23, 2026", amount: "$90.00", items: 1, status: "Shipped" },
    { id: "ORD-7288", customer: "James L.", email: "james@email.com", date: "Mar 23, 2026", amount: "$345.00", items: 3, status: "Fulfilled" },
    { id: "ORD-7287", customer: "Mika T.", email: "mika@email.com", date: "Mar 22, 2026", amount: "$120.00", items: 1, status: "Pending" },
    { id: "ORD-7286", customer: "Elena V.", email: "elena@email.com", date: "Mar 22, 2026", amount: "$220.00", items: 1, status: "Cancelled" },
    { id: "ORD-7285", customer: "Noor H.", email: "noor@email.com", date: "Mar 21, 2026", amount: "$180.00", items: 1, status: "Fulfilled" },
];

export default function SellerOrdersPage() {
    const [filter, setFilter] = useState("All");

    const filtered =
        filter === "All" ? allOrders : allOrders.filter((o) => o.status === filter);

    const statuses = ["All", "Pending", "Shipped", "Fulfilled", "Cancelled"];

    return (
        <div>
            <h1 className="avsell_content_title font-display anim-fade-up anim-delay-1">
                Orders
            </h1>
            <p className="avsell_content_subtitle anim-fade-up anim-delay-2">
                {allOrders.length} total orders
            </p>

            <div className="avord_filters anim-fade-up anim-delay-3">
                {statuses.map((s) => (
                    <button
                        key={s}
                        className={`avord_filter_btn ${filter === s ? "avord_filter_active" : ""}`}
                        onClick={() => setFilter(s)}
                    >
                        {s}
                        {s !== "All" && (
                            <span className="avord_filter_count">
                                {allOrders.filter((o) => o.status === s).length}
                            </span>
                        )}
                    </button>
                ))}
            </div>

            <div className="avdash_table_card anim-fade-up anim-delay-4">
                <div className="avdash_table_wrap">
                    <table className="avdash_table">
                        <thead>
                            <tr>
                                <th>Order</th>
                                <th>Customer</th>
                                <th>Date</th>
                                <th>Items</th>
                                <th>Amount</th>
                                <th>Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filtered.map((order) => (
                                <tr key={order.id}>
                                    <td className="avdash_table_id">{order.id}</td>
                                    <td>
                                        <div>{order.customer}</div>
                                        <div style={{ fontSize: 13, color: "var(--text-tertiary)" }}>
                                            {order.email}
                                        </div>
                                    </td>
                                    <td>{order.date}</td>
                                    <td>{order.items}</td>
                                    <td className="avdash_table_amount">{order.amount}</td>
                                    <td>
                                        <span
                                            className={`avdash_status avdash_status_${order.status.toLowerCase()}`}
                                        >
                                            {order.status}
                                        </span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {filtered.length === 0 && (
                    <div className="avprod_empty">
                        <i className="fa-solid fa-receipt"></i>
                        <p>No orders found</p>
                    </div>
                )}
            </div>
        </div>
    );
}
