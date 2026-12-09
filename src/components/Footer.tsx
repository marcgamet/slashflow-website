import Link from "next/link";
import Image from "next/image";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <Link href="/" className="brand-logo">
          <Image
            src="/slashflow-logo.png"
            alt="Slashflow"
            width={1080}
            height={330}
            className="brand-image"
          />
        </Link>
        <span className="small">
          Give your business an AI department.
        </span>
        <span className="small">
          © 2026 Slash Digital
        </span>
      </div>
    </footer>
  );
}
