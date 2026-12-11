
import Link from "next/link";
import Footer from "@/components/Footer";

export default function IndustryPage() {
  return (
    <>
      <div className="slashflow-home">
        <section className="section home-hero ad-service-page">
          <div className="container">
            <div className="home-heading center">
              <div className="eyebrow">HOSPITALITY</div>
              <h1>Specialised AI for Hospitality.</h1>
              <p>Coming soon.</p>
              <Link href="/" className="ad-back-link">
                ← Explore other industries
              </Link>
            </div>
          </div>
        </section>
      </div>
      <Footer />
    </>
  );
}
