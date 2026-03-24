import SellerLayout from "../components/SellerLayout/SellerLayout";

export const metadata = {
    title: "Aurevo Seller Portal",
    description: "Manage your Aurevo store",
};

export default function SellerRootLayout({ children }) {
    return <SellerLayout>{children}</SellerLayout>;
}
