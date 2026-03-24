import "../../animations.css";
import "../dashboard/Dashboard.css";
import "./Analytics.css";

const monthlyRevenue = [3200, 4100, 3800, 5200, 4700, 6100, 5800, 7200, 6500, 7800, 8200, 9500];
const months = ["Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec", "Jan", "Feb", "Mar"];

const topCategories = [
    { name: "Jackets", revenue: "$8,640", percent: 35 },
    { name: "Coats", revenue: "$5,280", percent: 22 },
    { name: "Dresses", revenue: "$4,205", percent: 17 },
    { name: "Shirts", revenue: "$3,120", percent: 13 },
    { name: "Trousers", revenue: "$3,335", percent: 13 },
];

export default function SellerAnalyticsPage() {
    const maxRevenue = Math.max(...monthlyRevenue);

    return (
        <div>
            <h1 className="avsell_content_title font-display anim-fade-up anim-delay-1">
                Analytics
            </h1>
            <p className="avsell_content_subtitle anim-fade-up anim-delay-2">
                Track your store performance over time
            </p>

            {/* Date range pills */}
            <div className="avan_range anim-fade-up anim-delay-3">
                {["7 Days", "30 Days", "90 Days", "Year"].map((range, i) => (
                    <button
                        key={range}
                        className={`avan_range_btn ${i === 1 ? "avan_range_active" : ""}`}
                    >
                        {range}
                    </button>
                ))}
            </div>

            {/* Summary stats */}
            <div className="avdash_stats anim-fade-up anim-delay-4">
                <div className="avdash_stat_card">
                    <div className="avdash_stat_icon">
                        <i className="fa-solid fa-dollar-sign"></i>
                    </div>
                    <div className="avdash_stat_label">Total Revenue</div>
                    <div className="avdash_stat_value">$24,580</div>
                    <div className="avdash_stat_change avdash_stat_up">
                        <i className="fa-solid fa-arrow-up"></i> +18.3%
                    </div>
                </div>
                <div className="avdash_stat_card">
                    <div className="avdash_stat_icon">
                        <i className="fa-solid fa-bag-shopping"></i>
                    </div>
                    <div className="avdash_stat_label">Total Orders</div>
                    <div className="avdash_stat_value">342</div>
                    <div className="avdash_stat_change avdash_stat_up">
                        <i className="fa-solid fa-arrow-up"></i> +12.5%
                    </div>
                </div>
                <div className="avdash_stat_card">
                    <div className="avdash_stat_icon">
                        <i className="fa-solid fa-cart-shopping"></i>
                    </div>
                    <div className="avdash_stat_label">Conversion Rate</div>
                    <div className="avdash_stat_value">3.2%</div>
                    <div className="avdash_stat_change avdash_stat_up">
                        <i className="fa-solid fa-arrow-up"></i> +0.4%
                    </div>
                </div>
                <div className="avdash_stat_card">
                    <div className="avdash_stat_icon">
                        <i className="fa-solid fa-repeat"></i>
                    </div>
                    <div className="avdash_stat_label">Avg Order Value</div>
                    <div className="avdash_stat_value">$71.80</div>
                    <div className="avdash_stat_change avdash_stat_down">
                        <i className="fa-solid fa-arrow-down"></i> -2.1%
                    </div>
                </div>
            </div>

            {/* Revenue chart */}
            <div className="avan_chart_card anim-fade-up anim-delay-5">
                <h3 className="avdash_chart_title">Revenue — Last 12 Months</h3>
                <div className="avan_chart_area">
                    <div className="avan_bars">
                        {monthlyRevenue.map((rev, i) => (
                            <div className="avan_bar_col" key={i}>
                                <div
                                    className="avan_bar"
                                    style={{ height: `${(rev / maxRevenue) * 100}%` }}
                                >
                                    <span className="avan_bar_tip">${(rev / 1000).toFixed(1)}K</span>
                                </div>
                                <span className="avan_bar_lbl">{months[i]}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Categories breakdown */}
            <div className="avdash_chart_card anim-fade-up anim-delay-6" style={{ marginTop: 16 }}>
                <h3 className="avdash_chart_title">Revenue by Category</h3>
                <div className="avan_categories">
                    {topCategories.map((cat) => (
                        <div className="avan_cat_row" key={cat.name}>
                            <div className="avan_cat_info">
                                <span className="avan_cat_name">{cat.name}</span>
                                <span className="avan_cat_rev">{cat.revenue}</span>
                            </div>
                            <div className="avan_cat_bar_wrap">
                                <div
                                    className="avan_cat_bar"
                                    style={{ width: `${cat.percent}%` }}
                                ></div>
                            </div>
                            <span className="avan_cat_pct">{cat.percent}%</span>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
