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
                    <h2 className="avbrand_title font-display">
                        Trusted by global fashion voices
                    </h2>
                </div>

                <div className="avbrand_row_wrap">
                    <div className="avbrand_row">
                        {brands.map((brand, i) => (
                            <span key={i} className="avbrand_name font-display">
                                {brand}
                                {i < brands.length - 1 && (
                                    <span className="avbrand_dot" aria-hidden="true">
                                        ·
                                    </span>
                                )}
                            </span>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
