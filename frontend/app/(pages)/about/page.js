import PageLayout from "../../components/PageLayout/PageLayout";
import "./About.css";

export default function AboutPage() {
    return (
        <PageLayout>
            <section className="avabt_shell">
                <div className="universal_container">
                    <div className="avabt_hero">
                        <span>✦ Our Story</span>
                        <h1>We believe fashion is an emotional language</h1>
                    </div>

                    <div className="avabt_content">
                        <p>
                            Aurevo was born from the idea that clothing should feel like
                            poetry in motion. Every collection starts as an emotion — a
                            mood board of textures, silhouettes, and stories. We design
                            for the person who values intention over trends, quality over
                            quantity, and meaning over noise. Founded in 2023, we've grown
                            into a globally recognized brand that blends cinematic
                            storytelling with meticulous craftsmanship.
                        </p>
                    </div>
                </div>
            </section>
        </PageLayout>
    );
}