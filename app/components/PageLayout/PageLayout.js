import Navbar from "../Navbar/Navbar";
import Footer from "../Footer/Footer";
import FloatingThemeButton from "../FloatingThemeButton/FloatingThemeButton";
import "./PageLayout.css";

export default function PageLayout({ children }) {
    return (
        <>
            <Navbar />
            <main className="avpage_main">{children}</main>
            <Footer />
            <FloatingThemeButton />
        </>
    );
}