"use client";

import { useState } from "react";
import Link from "next/link";
import "../../animations.css";
import "./SellerAuth.css";

export default function SellerLoginPage() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!email || !password) {
            setError("Please fill in all fields");
            return;
        }
        setError("");
        alert("Seller login successful (demo)");
    };

    return (
        <section className="avsell_auth_shell">
            {/* Background mesh gradient */}
            <div className="avsell_auth_bg"></div>

            <div className="avsell_auth_card anim-fade-up anim-delay-1">
                <div className="avsell_auth_header">
                    <Link href="/" className="avsell_auth_logo">
                        <span className="avsell_auth_logo_icon">✦</span>
                        Aurevo
                    </Link>
                    <span className="avsell_auth_tag">Seller Portal</span>
                </div>

                <h1 className="avsell_auth_title font-display anim-fade-up anim-delay-2">
                    Welcome, Seller
                </h1>
                <p className="avsell_auth_subtitle anim-fade-up anim-delay-3">
                    Manage your store, track your growth, and connect with customers.
                </p>

                {error && (
                    <div className="avsell_auth_error anim-fade-up">
                        <i className="fa-solid fa-circle-exclamation"></i>
                        <span>{error}</span>
                    </div>
                )}

                <form className="avsell_auth_form" onSubmit={handleSubmit}>
                    <div className="avsell_auth_field anim-fade-up anim-delay-4">
                        <label>Business Email</label>
                        <div className="avsell_auth_input_wrap">
                            <i className="fa-regular fa-envelope"></i>
                            <input
                                type="email"
                                placeholder="seller@business.com"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                            />
                        </div>
                    </div>

                    <div className="avsell_auth_field anim-fade-up anim-delay-5">
                        <label>Password</label>
                        <div className="avsell_auth_input_wrap">
                            <i className="fa-solid fa-lock"></i>
                            <input
                                type={showPassword ? "text" : "password"}
                                placeholder="Enter your password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                            />
                            <button
                                type="button"
                                className="avsell_auth_eye"
                                onClick={() => setShowPassword(!showPassword)}
                            >
                                <i
                                    className={`fa-regular ${
                                        showPassword ? "fa-eye-slash" : "fa-eye"
                                    }`}
                                ></i>
                            </button>
                        </div>
                    </div>

                    <div className="avsell_auth_extras anim-fade-up anim-delay-6">
                        <Link href="#!">Forgot Password?</Link>
                    </div>

                    <button
                        type="submit"
                        className="avsell_auth_submit anim-fade-up anim-delay-7"
                    >
                        Sign In to Dashboard
                    </button>
                </form>

                <div className="avsell_auth_footer anim-fade-up anim-delay-8">
                    <p>
                        Are you a customer?{" "}
                        <Link href="/login" className="avsell_auth_link">
                            Shop instead
                        </Link>
                    </p>
                    <p>
                        New seller?{" "}
                        <Link href="#!" className="avsell_auth_link">
                            Apply to sell
                        </Link>
                    </p>
                </div>
            </div>
        </section>
    );
}
