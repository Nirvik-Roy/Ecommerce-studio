import "./EditorialSection.css";

export default function EditorialSection() {
    return (
        <section className="avedit_shell">
            <div className="universal_container avedit_grid">
                <div className="avedit_left">
                    <span className="avedit_kicker">✦ Editorial Story</span>
                    <h2 className="avedit_title">
                        Wearable poetry in every stitch
                    </h2>
                    <p className="avedit_text">
                        Our pieces are envisioned as a meeting point of architecture,
                        softness, and silhouette. Every collection is designed to feel
                        cinematic, tactile, and emotionally charged — a luxury that speaks
                        quietly but stays with you.
                    </p>
                    <div className="avedit_stats">
                        <div>
                            <h3>150+</h3>
                            <span>Unique Pieces</span>
                        </div>
                        <div>
                            <h3>40+</h3>
                            <span>Countries</span>
                        </div>
                        <div>
                            <h3>12K+</h3>
                            <span>Clients</span>
                        </div>
                    </div>
                </div>

                <div className="avedit_right">
                    <video autoPlay muted loop playsInline className="avedit_video">
                        <source src="https://www.pexels.com/download/video/5699539/" type="video/mp4" />
                    </video>
                </div>
            </div>
        </section>
    );
}