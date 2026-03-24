"use client";

import { useState } from "react";
import Link from "next/link";
import PageLayout from "../../components/PageLayout/PageLayout";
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
        <PageLayout>
            <section className="avauth_shell">
                <div className="avauth_card">
                    <div className="avauth_header">
                        <span className="avauth_logo">✦ Aurevo</span>
                        <h1 className="avauth_title">Welcome Back</h1>
                        <p className="avauth_subtitle">
                            Sign in to access your account, orders, and wishlist.
                        </p>
                    </div>

                    {error && (
                        <div className="avauth_error">
                            <i className="fa-solid fa-circle-exclamation"></i>
                            <span>{error}</span>
                        </div>
                    )}

                    <form className="avauth_form" onSubmit={handleSubmit}>
                        <div className="avauth_field">
                            <label>Email Address</label>
                            <div className="avauth_input_wrap">
                                <i className="fa-regular fa-envelope"></i>
                                <input
                                    type="email"
                                    placeholder="you@email.com"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                />
                            </div>
                        </div>

                        <div className="avauth_field">
                            <label>Password</label>
                            <div className="avauth_input_wrap">
                                <i className="fa-solid fa-lock"></i>
                                <input
                                    type={showPassword ? "text" : "password"}
                                    placeholder="Enter your password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                />
                                <button
                                    type="button"
                                    className="avauth_eye_btn"
                                    onClick={() => setShowPassword(!showPassword)}
                                >
                                    <i className={`fa-regular ${showPassword ? "fa-eye-slash" : "fa-eye"}`}></i>
                                </button>
                            </div>
                        </div>

                        <div className="avauth_extras">
                            <label className="avauth_check_label">
                                <input type="checkbox" />
                                <span>Remember me</span>
                            </label>
                            <Link href="#!" className="avauth_forgot_link">
                                Forgot Password?
                            </Link>
                        </div>

                        <button type="submit" className="avauth_submit_btn">
                            Sign In
                        </button>
                    </form>

                    <div className="avauth_divider">
                        <span>or continue with</span>
                    </div>

                    <div className="avauth_social_row">
                        <button className="avauth_social_btn">
                            <i className="fa-brands fa-google"></i>
                            <span>Google</span>
                        </button>
                        <button className="avauth_social_btn">
                            <i className="fa-brands fa-apple"></i>
                            <span>Apple</span>
                        </button>
                    </div>

                    <p className="avauth_switch_text">
                        Don't have an account?{" "}
                        <Link href="/register" className="avauth_switch_link">
                            Create Account
                        </Link>
                    </p>
                </div>
            </section>
        </PageLayout>
    );
}