"use client";

import { useState } from "react";
import Link from "next/link";
import "../../animations.css";
import "./Auth.css";

export default function LoginPage() {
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
        alert("Login successful (demo)");
    };

    return (
        <section className="avauth_shell">
            {/* Left — Decorative Panel */}
            <div className="avauth_visual">
                <div className="avauth_orb avauth_orb_1"></div>
                <div className="avauth_orb avauth_orb_2"></div>
                <div className="avauth_orb avauth_orb_3"></div>

                <div className="avauth_visual_quote anim-fade-up anim-delay-3">
                    <p>
                        Where fabric <br /> meets feeling
                    </p>
                    <span>Aurevo Studio — Luxury Fashion</span>
                </div>
            </div>

            {/* Right — Form Panel */}
            <div className="avauth_form_panel">
                <div className="avauth_card">
                    <div className="avauth_header anim-fade-up anim-delay-1">
                        <Link href="/" className="avauth_logo">
                            <span className="avauth_logo_icon">✦</span>
                            Aurevo
                        </Link>
                        <h1 className="avauth_title font-display">Welcome Back</h1>
                        <p className="avauth_subtitle">
                            Sign in to access your account, orders, and wishlist.
                        </p>
                    </div>

                    {error && (
                        <div className="avauth_error anim-fade-up">
                            <i className="fa-solid fa-circle-exclamation"></i>
                            <span>{error}</span>
                        </div>
                    )}

                    <form className="avauth_form" onSubmit={handleSubmit}>
                        <div className="avauth_field anim-fade-up anim-delay-2">
                            <div className="avauth_input_wrap">
                                <i className="fa-regular fa-envelope"></i>
                                <input
                                    type="email"
                                    placeholder="Email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                />
                                <label className="avauth_field_label">Email Address</label>
                            </div>
                        </div>

                        <div className="avauth_field anim-fade-up anim-delay-3">
                            <div className="avauth_input_wrap">
                                <i className="fa-solid fa-lock"></i>
                                <input
                                    type={showPassword ? "text" : "password"}
                                    placeholder="Password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                />
                                <label className="avauth_field_label">Password</label>
                                <button
                                    type="button"
                                    className="avauth_eye_btn"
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

                        <div className="avauth_extras anim-fade-up anim-delay-4">
                            <label className="avauth_check_label">
                                <input type="checkbox" />
                                <span>Remember me</span>
                            </label>
                            <Link href="#!" className="avauth_forgot_link">
                                Forgot Password?
                            </Link>
                        </div>

                        <button
                            type="submit"
                            className="avauth_submit_btn anim-fade-up anim-delay-5"
                        >
                            Sign In
                        </button>
                    </form>

                    <div className="avauth_divider anim-fade-up anim-delay-6">
                        <span>or continue with</span>
                    </div>

                    <div className="avauth_social_row anim-fade-up anim-delay-7">
                        <button className="avauth_social_btn">
                            <i className="fa-brands fa-google"></i>
                            <span>Google</span>
                        </button>
                        <button className="avauth_social_btn">
                            <i className="fa-brands fa-apple"></i>
                            <span>Apple</span>
                        </button>
                    </div>

                    <p className="avauth_switch_text anim-fade-up anim-delay-8">
                        Don&apos;t have an account?{" "}
                        <Link href="/register" className="avauth_switch_link">
                            Create Account
                        </Link>
                    </p>
                </div>
            </div>
        </section>
    );
}
