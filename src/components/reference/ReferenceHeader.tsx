import Link from "@/components/SiteLink";
import BrandMark from "./BrandMark";
/* Approved 30 September mockup, adapted to React. */

export default function ReferenceHeader() {
  return (
    <header className="ribbon">
      <div className="nav shell">
        <Link className="brand" href="/" aria-label="Amaea home">
          <BrandMark className="mark" />
        </Link>
        <button
          className="menu-toggle"
          aria-expanded="false"
          aria-controls="navigation"
        >
          {"Menu"}
        </button>
        <nav id="navigation" aria-label="Main navigation">
          <Link href="/about">{"About"}</Link>
          <Link href="/features">{"Features"}</Link>
          <Link href="/ask-amaea">{"Ask Amaea"}</Link>
          <Link href="/pricing">{"Pricing"}</Link>
          <Link href="/contact">{"Contact"}</Link>
          <a href="https://app.amaea.co.uk/login" className="sign-in">
            {"Sign in"}
          </a>
        </nav>
        <Link className="button nav-register" href="/register-interest">
          {"Register your interest"}
        </Link>
        <button
          className="theme-toggle"
          aria-label="Switch to dark theme"
          aria-pressed="false"
        >
          <span className="theme-icon" aria-hidden="true">
            {"◐"}
          </span>
          <span className="theme-label">{"Dark"}</span>
        </button>
      </div>
    </header>
  );
}
