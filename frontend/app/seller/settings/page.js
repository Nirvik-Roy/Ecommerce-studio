"use client";

import { useState } from "react";
import "../../animations.css";
import "./Settings.css";

export default function SellerSettingsPage() {
    const [storeName, setStoreName] = useState("Aurevo Studio");
    const [storeDesc, setStoreDesc] = useState("Luxury fashion, designed with intention.");
    const [email, setEmail] = useState("seller@aurevo.com");
    const [phone, setPhone] = useState("+1 (555) 123-4567");
    const [notifOrders, setNotifOrders] = useState(true);
    const [notifMessages, setNotifMessages] = useState(true);
    const [notifMarketing, setNotifMarketing] = useState(false);

    const handleSave = (e) => {
        e.preventDefault();
        alert("Settings saved (demo)");
    };

    return (
        <div>
            <h1 className="avsell_content_title font-display anim-fade-up anim-delay-1">
                Settings
            </h1>
            <p className="avsell_content_subtitle anim-fade-up anim-delay-2">
                Manage your store profile and preferences
            </p>

            {/* Store Info */}
            <div className="avset_section anim-fade-up anim-delay-3">
                <h3 className="avset_section_title font-display">Store Information</h3>
                <form className="avset_form" onSubmit={handleSave}>
                    <div className="avset_field">
                        <label>Store Name</label>
                        <input
                            type="text"
                            value={storeName}
                            onChange={(e) => setStoreName(e.target.value)}
                        />
                    </div>
                    <div className="avset_field">
                        <label>Store Description</label>
                        <textarea
                            rows={3}
                            value={storeDesc}
                            onChange={(e) => setStoreDesc(e.target.value)}
                        />
                    </div>
                    <div className="avset_field">
                        <label>Logo</label>
                        <div className="avset_logo_upload">
                            <div className="avset_logo_placeholder">
                                <i className="fa-solid fa-image"></i>
                            </div>
                            <button type="button" className="avset_upload_btn">
                                Upload Logo
                            </button>
                        </div>
                    </div>
                </form>
            </div>

            {/* Contact */}
            <div className="avset_section anim-fade-up anim-delay-4">
                <h3 className="avset_section_title font-display">Contact Details</h3>
                <div className="avset_form">
                    <div className="avset_row">
                        <div className="avset_field">
                            <label>Business Email</label>
                            <input
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                            />
                        </div>
                        <div className="avset_field">
                            <label>Phone</label>
                            <input
                                type="tel"
                                value={phone}
                                onChange={(e) => setPhone(e.target.value)}
                            />
                        </div>
                    </div>
                </div>
            </div>

            {/* Notifications */}
            <div className="avset_section anim-fade-up anim-delay-5">
                <h3 className="avset_section_title font-display">Notifications</h3>
                <div className="avset_toggles">
                    <div className="avset_toggle_row">
                        <div>
                            <div className="avset_toggle_label">Order Notifications</div>
                            <div className="avset_toggle_desc">Receive alerts when new orders come in</div>
                        </div>
                        <button
                            className={`avset_toggle ${notifOrders ? "avset_toggle_on" : ""}`}
                            onClick={() => setNotifOrders(!notifOrders)}
                        >
                            <span className="avset_toggle_knob"></span>
                        </button>
                    </div>
                    <div className="avset_toggle_row">
                        <div>
                            <div className="avset_toggle_label">Customer Messages</div>
                            <div className="avset_toggle_desc">Get notified about customer inquiries</div>
                        </div>
                        <button
                            className={`avset_toggle ${notifMessages ? "avset_toggle_on" : ""}`}
                            onClick={() => setNotifMessages(!notifMessages)}
                        >
                            <span className="avset_toggle_knob"></span>
                        </button>
                    </div>
                    <div className="avset_toggle_row">
                        <div>
                            <div className="avset_toggle_label">Marketing Updates</div>
                            <div className="avset_toggle_desc">Tips and promotions from Aurevo</div>
                        </div>
                        <button
                            className={`avset_toggle ${notifMarketing ? "avset_toggle_on" : ""}`}
                            onClick={() => setNotifMarketing(!notifMarketing)}
                        >
                            <span className="avset_toggle_knob"></span>
                        </button>
                    </div>
                </div>
            </div>

            {/* Save */}
            <div className="avset_actions anim-fade-up anim-delay-6">
                <button className="avset_save_btn" onClick={handleSave}>
                    Save Changes
                </button>
            </div>
        </div>
    );
}
