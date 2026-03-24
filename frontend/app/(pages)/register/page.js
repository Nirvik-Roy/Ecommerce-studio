"use client";

import { useState } from "react";
import Link from "next/link";
import "../../animations.css";
import "../login/Auth.css";

export default function RegisterPage() {
    const [step, setStep] = useState(1);
    const [firstName, setFirstName] = useState("");
    const [lastName, setLastName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [agreed, setAgreed] = useState(false);
    const [error, setError] = useState("");

    const handleNext = (e) => {
        e.preventDefault();
        if (!firstName || !lastName || !email) {
            setError("Please fill in all fields");
            return;
        }
        setError("");
        setStep(2);
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!password || !confirmPassword) {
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
        <section className="avauth_shell">
            {/* Left — Decorative Panel */}
            <div className="avauth_visual">
                <div className="avauth_orb avauth_orb_1"></div>
                <div className="avauth_orb avauth_orb_2"></div>
                <div className="avauth_orb avauth_orb_3"></div>

                <div className="avauth_visual_quote anim-fade-up anim-delay-3">
                    <p>
                        Join the Aurevo <br /> community
                    </p>
                    <span>Exclusive access to luxury fashion</span>
                </div>
            </div>

            {/* Right — Form Panel */}
            <div className="avauth_form_panel">
                <div className="avauth_card avauth_card_wide">
                    <div className="avauth_header anim-fade-up anim-delay-1">
                        <Link href="/" className="avauth_logo">
                            <span className="avauth_logo_icon">✦</span>
                            Aurevo
                        </Link>
                        <h1 className="avauth_title font-display">Create Your Account</h1>
                        <p className="avauth_subtitle">
                            Join the Aurevo community for exclusive access and a seamless
                            shopping experience.
                        </p>
                    </div>

                    {/* Step indicators */}
                    <div className="avauth_steps anim-fade-up anim-delay-2">
                        <div
                            className={`avauth_step ${step >= 1 ? "avauth_step_active" : ""}`}
                        ></div>
                        <div
                            className={`avauth_step ${step >= 2 ? "avauth_step_active" : ""}`}
                        ></div>
                        <span className="avauth_step_label">
                            Step {step} of 2
                        </span>
                    </div>

                    {error && (
                        <div className="avauth_error anim-fade-up">
                            <i className="fa-solid fa-circle-exclamation"></i>
                            <span>{error}</span>
                        </div>
                    )}

                    {/* Step 1: Name + Email */}
                    {step === 1 && (
                        <form className="avauth_form" onSubmit={handleNext}>
                            <div className="avauth_row">
                                <div className="avauth_field anim-fade-up anim-delay-3">
                                    <div className="avauth_input_wrap">
                                        <i className="fa-regular fa-user"></i>
                                        <input
                                            type="text"
                                            placeholder="First"
                                            value={firstName}
                                            onChange={(e) => setFirstName(e.target.value)}
                                        />
                                        <label className="avauth_field_label">First Name</label>
                                    </div>
                                </div>

                                <div className="avauth_field anim-fade-up anim-delay-3">
                                    <div className="avauth_input_wrap">
                                        <i className="fa-regular fa-user"></i>
                                        <input
                                            type="text"
                                            placeholder="Last"
                                            value={lastName}
                                            onChange={(e) => setLastName(e.target.value)}
                                        />
                                        <label className="avauth_field_label">Last Name</label>
                                    </div>
                                </div>
                            </div>

                            <div className="avauth_field anim-fade-up anim-delay-4">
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

                            <button
                                type="submit"
                                className="avauth_submit_btn anim-fade-up anim-delay-5"
                            >
                                Continue
                            </button>
                        </form>
                    )}

                    {/* Step 2: Password + Terms */}
                    {step === 2 && (
                        <form className="avauth_form" onSubmit={handleSubmit}>
                            <div className="avauth_row">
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
                                    </div>
                                </div>

                                <div className="avauth_field anim-fade-up anim-delay-3">
                                    <div className="avauth_input_wrap">
                                        <i className="fa-solid fa-lock"></i>
                                        <input
                                            type={showPassword ? "text" : "password"}
                                            placeholder="Confirm"
                                            value={confirmPassword}
                                            onChange={(e) => setConfirmPassword(e.target.value)}
                                        />
                                        <label className="avauth_field_label">
                                            Confirm Password
                                        </label>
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
                            </div>

                            <label className="avauth_check_label anim-fade-up anim-delay-4">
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

                            <div
                                className="avauth_row anim-fade-up anim-delay-5"
                                style={{ gap: "12px" }}
                            >
                                <button
                                    type="button"
                                    className="avauth_submit_btn"
                                    style={{
                                        backgroundColor: "transparent",
                                        color: "var(--text-secondary)",
                                        border: "1px solid var(--border-medium)",
                                    }}
                                    onClick={() => setStep(1)}
                                >
                                    Back
                                </button>
                                <button type="submit" className="avauth_submit_btn">
                                    Create Account
                                </button>
                            </div>
                        </form>
                    )}

                    <div className="avauth_divider anim-fade-up anim-delay-6">
                        <span>or sign up with</span>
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
                        Already have an account?{" "}
                        <Link href="/login" className="avauth_switch_link">
                            Sign In
                        </Link>
                    </p>
                </div>
            </div>
        </section>
    );
}
