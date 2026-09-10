import Link from "next/link";
import { categories } from "@/lib/content";

export default function SiteHeader() {
  return (
    <header className="topbar">
      <div className="topbar-inner">
        <Link href="/" className="brand-lockup" aria-label="Lunex and EuroMoonMars home">
          <span className="brand-mark">LUNEX</span>
          <span className="brand-divider" aria-hidden="true" />
          <span className="partner-mark">
            <span>EURO</span>
            <span>MOON</span>
            <span>MARS</span>
          </span>
        </Link>
        <nav className="main-nav" aria-label="Main navigation">
          {categories.map((category) => (
            <Link key={category.slug} href={`/category/${category.slug}`}>
              {category.label}
            </Link>
          ))}
          <Link href="/about">About</Link>
        </nav>
      </div>
    </header>
  );
}
