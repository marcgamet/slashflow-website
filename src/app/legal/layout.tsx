import Footer from "@/components/Footer";
import LegalNavigation from "@/components/LegalNavigation";

export default function LegalLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <main className="legal-centre">
        <div className="legal-container">
          <LegalNavigation />
          {children}
        </div>
      </main>
      <div className="homepage-footer">
        <Footer />
      </div>
    </>
  );
}
