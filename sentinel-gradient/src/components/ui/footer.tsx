import Image from "next/image";
import Link from "next/link";
import logoMark from "@/app/Logo.svg";
import { IdentifierStrip } from "@/components/identifier-strip";
import { siteConfig } from "@/lib/site";

export function Footer() {
  const currentYear = new Date().getFullYear();
  const a = siteConfig.address;

  return (
    <footer className="site-footer">
      <div className="wrap site-footer__grid">
        <div className="site-footer__brand">
          <Image src={logoMark} alt="Sentinel Gradient LLC" className="site-footer__mark" />
          <p className="site-footer__tagline">Advancing machine intelligence through rigorous research.</p>
        </div>
        <nav aria-label="Footer navigation" className="site-footer__nav">
          <Link href="/">Home</Link>
          <Link href="/capabilities">Capabilities</Link>
          <Link href="/about">About</Link>
          <Link href="/contracts">Contracts</Link>
          <Link href="/contact">Contact</Link>
        </nav>
        <div className="site-footer__contact">
          <a href="mailto:info@sentinelgradient.com">info@sentinelgradient.com</a>
          <p>
            {a.streetAddress}, {a.addressLocality}, {a.addressRegion} {a.postalCode}
          </p>
          <a href="https://www.linkedin.com/company/sentinel-gradient/" target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>
        </div>
      </div>
      <div className="wrap site-footer__block">
        <IdentifierStrip compact />
        <p className="site-footer__copy">&copy; {currentYear} Sentinel Gradient LLC</p>
      </div>
    </footer>
  );
}
