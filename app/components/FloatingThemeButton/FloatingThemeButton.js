"use client";

import { useTheme } from "../ThemeProvider";
import "./FloatingThemeButton.css";

export default function FloatingThemeButton() {
    const { theme, toggleTheme } = useTheme();

    return (
        <button className="avfloat_btn" onClick={toggleTheme}>
            <i className={`fa-solid ${theme === "light" ? "fa-moon" : "fa-sun"}`}></i>
        </button>
    );
}