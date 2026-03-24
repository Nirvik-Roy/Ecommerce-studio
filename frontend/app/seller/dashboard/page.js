import "../../animations.css";
import "./Dashboard.css";

const stats = [
    { label: "Total Revenue", value: "$24,580", change: "+12.5%", up: true, icon: "fa-solid fa-dollar-sign" },
    { label: "Orders", value: "342", change: "+8.2%", up: true, icon: "fa-solid fa-bag-shopping" },
    { label: "Products", value: "48", change: "+3", up: true, icon: "fa-solid fa-box-open" },
    { label: "Visitors", value: "12.4K", change: "-2.1%", up: false, icon: "fa-solid fa-eye" },
];

const recentOrders = [
    { id: "ORD-7291", customer: "Sarah M.", date: "Mar 24, 2026", amount: "$248.00", status: "Fulfilled" },
    { id: "ORD-7290", customer: "Alex K.", date: "Mar 24, 2026", amount: "$160.00", status: "Pending" },
    { id: "ORD-7289", customer: "Priya R.", date: "Mar 23, 2026", amount: "$90.00", status: "Shipped" },
    { id: "ORD-7288", customer: "James L.", date: "Mar 23, 2026", amount: "$345.00", status: "Fulfilled" },
    { id: "ORD-7287", customer: "Mika T.", date: "Mar 22, 2026", amount: "$120.00", status: "Pending" },
];

const topProducts = [
    { name: "Noir Sculpt Jacket", sold: 48, revenue: "$8,640" },
    { name: "Amber Drape Coat", sold: 35, revenue: "$7,700" },
    { name: "Clay Form Dress", sold: 29, revenue: "$4,205" },
    { name: "Ivory Flow Shirt", sold: 24, revenue: "$2,160" },
];

const revenueBars = [65, 42, 78, 55, 90, 68, 82];

export default function SellerDashboardPage() {
    return (
        <div>
            <h1 className="avsell_content_title font-display anim-fade-up anim-delay-1">
                Dashboard
            </h1>
            <p className="avsell_content_subtitle anim-fade-up anim-delay-2">
                Overview of your store performance
            </p>

            {/* Stats Cards */}
            <div className="avdash_stats anim-fade-up anim-delay-3">
                {stats.map((stat, i) => (
                    <div className="avdash_stat_card" key={i}>
                        <div className="avdash_stat_icon">
                            <i className={stat.icon}></i>
                        </div>
                        <div className="avdash_stat_label">{stat.label}</div>
                        <div className="avdash_stat_value">{stat.value}</div>
                        <div className={`avdash_stat_change ${stat.up ? "avdash_stat_up" : "avdash_stat_down"}`}>
                            <i className={`fa-solid ${stat.up ? "fa-arrow-up" : "fa-arrow-down"}`}></i>
                            {stat.change}
                        </div>
                    </div>
                ))}
            </div>

            {/* Charts Row */}
            <div className="avdash_charts_row anim-fade-up anim-delay-4">
                {/* Revenue Chart */}
                <div className="avdash_chart_card">
                    <h3 className="avdash_chart_title">Revenue This Week</h3>
                    <div className="avdash_bar_chart">
                        {revenueBars.map((height, i) => (
                            <div className="avdash_bar_col" key={i}>
                                <div
                                    className="avdash_bar"
                                    style={{ height: `${height}%` }}
                                >
                                    <span className="avdash_bar_tooltip">${Math.round(height * 30)}</span>
                                </div>
                                <span className="avdash_bar_label">
                                    {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"][i]}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Top Products */}
                <div className="avdash_chart_card">
                    <h3 className="avdash_chart_title">Top Products</h3>
                    <div className="avdash_top_products">
                        {topProducts.map((product, i) => (
                            <div className="avdash_product_row" key={i}>
                                <div className="avdash_product_rank">{i + 1}</div>
                                <div className="avdash_product_info">
                                    <div className="avdash_product_name">{product.name}</div>
                                    <div className="avdash_product_stats">
                                        {product.sold} sold
                                    </div>
                                </div>
                                <div className="avdash_product_revenue">{product.revenue}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Recent Orders Table */}
            <div className="avdash_table_card anim-fade-up anim-delay-5">
                <div className="avdash_table_header">
                    <h3 className="avdash_chart_title">Recent Orders</h3>
                    <a href="/seller/orders" className="avdash_table_link">
                        View All <i className="fa-solid fa-arrow-right"></i>
                    </a>
                </div>
                <div className="avdash_table_wrap">
                    <table className="avdash_table">
                        <thead>
                            <tr>
                                <th>Order</th>
                                <th>Customer</th>
                                <th>Date</th>
                                <th>Amount</th>
                                <th>Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            {recentOrders.map((order) => (
                                <tr key={order.id}>
                                    <td className="avdash_table_id">{order.id}</td>
                                    <td>{order.customer}</td>
                                    <td>{order.date}</td>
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
            </div>
        </div>
    );
}
