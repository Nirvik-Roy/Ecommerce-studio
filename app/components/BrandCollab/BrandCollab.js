import "./BrandCollab.css";

export default function BrandCollab() {
    const brands = [
        "VELORA",
        "MAISON NÉ",
        "AZURE FORM",
        "LUXE LINE",
        "STUDIO NÉO",
        "NOIR ATELIER",
    ];

    return (
        <section className="avbrand_shell">
            <div className="universal_container">
                <div className="avbrand_header">
                    <span className="avbrand_kicker">✦ Partners</span>
                    <h2 className="avbrand_title">
                        Trusted by global fashion voices
                    </h2>
                </div>

                <div className="avbrand_grid">
                    {brands.map((brand, i) => (
                        <div className="avbrand_card" key={i}>
                            <span>{brand}</span>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}