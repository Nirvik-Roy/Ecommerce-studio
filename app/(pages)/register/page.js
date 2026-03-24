"use client";

import { useState } from "react";
import Link from "next/link";
import PageLayout from "../../components/PageLayout/PageLayout";
import "../login/Auth.css";

export default function RegisterPage() {
    const [firstName, setFirstName] = useState("");
    const [lastName, setLastName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [agreed, setAgreed] = useState(false);
    const [error, setError] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!firstName || !lastName || !email || !password || !confirmPassword) {
            setError("Please fill in all fields");
            return;
        }
        if (password !== confirmPassword) {
            setError("Passwords do not match");
            return;
        }
        if (password.length < 8) {
            setError("Password must be at least 8 characters");
            return;
        }
        if (!agreed) {
            setError("You must agree to the terms & conditions");
            return;
        }

        setError("");
        alert("Account created successfully (demo)");
    };

    return (
        <PageLayout>
            <section className="avauth_shell">
                <div className="avauth_card avauth_card_wide">
                    <div className="avauth_header">
                        <span className="avauth_logo">✦ Aurevo</span>
                        <h1 className="avauth_title">Create Your Account</h1>
                        <p className="avauth_subtitle">
                            Join the Aurevo community for exclusive access and a seamless
                            shopping experience.
                        </p>
                    </div>

                    {error && (
                        <div className="avauth_error">
                            <i className="fa-solid fa-circle-exclamation"></i>
                            <span>{error}</span>
                        </div>
                    )}

                    <form className="avauth_form" onSubmit={handleSubmit}>
                        <div className="avauth_row">
                            <div className="avauth_field">
                                <label>First Name</label>
                                <div className="avauth_input_wrap">
                                    <i className="fa-regular fa-user"></i>
                                    <input
                                        type="text"
                                        placeholder="First name"
                                        value={firstName}
                                        onChange={(e) => setFirstName(e.target.value)}
                                    />
                                </div>
                            </div>

                            <div className="avauth_field">
                                <label>Last Name</label>
                                <div className="avauth_input_wrap">
                                    <i className="fa-regular fa-user"></i>
                                    <input
                                        type="text"
                                        placeholder="Last name"
                                        value={lastName}
                                        onChange={(e) => setLastName(e.target.value)}
                                    />
                                </div>
                            </div>
                        </div>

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

                        <div className="avauth_row">
                            <div className="avauth_field">
                                <label>Password</label>
                                <div className="avauth_input_wrap">
                                    <i className="fa-solid fa-lock"></i>
                                    <input
                                        type={showPassword ? "text" : "password"}
                                        placeholder="Min 8 characters"
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                    />
                                </div>
                            </div>

                            <div className="avauth_field">
                                <label>Confirm Password</label>
                                <div className="avauth_input_wrap">
                                    <i className="fa-solid fa-lock"></i>
                                    <input
                                        type={showPassword ? "text" : "password"}
                                        placeholder="Re-enter password"
                                        value={confirmPassword}
                                        onChange={(e) => setConfirmPassword(e.target.value)}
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
                        </div>

                        <label className="avauth_check_label">
                            <input
                                type="checkbox"
                                checked={agreed}
                                onChange={(e) => setAgreed(e.target.checked)}
                            />
                            <span>
                                I agree to the{" "}
                                <Link href="/terms-conditions">Terms & Conditions</Link> and{" "}
                                <Link href="/privacy-policy">Privacy Policy</Link>
                            </span>
                        </label>

                        <button type="submit" className="avauth_submit_btn">
                            Create Account
                        </button>
                    </form>

                    <div className="avauth_divider">
                        <span>or sign up with</span>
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
                        Already have an account?{" "}
                        <Link href="/login" className="avauth_switch_link">
                            Sign In
                        </Link>
                    </p>
                </div>
            </section>
        </PageLayout>
    );
}