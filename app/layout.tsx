import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "NextBites | Good food, no fuss",
  description: "Everyday recipes for the meals you can't wait to make.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>
        <header className="site-header">
          <Link className="brand-mark" href="/" aria-label="NextBites home">
            next<span>bites</span>
            <span className="brand-dot">.</span>
          </Link>
          <nav className="main-nav" aria-label="Main navigation">
            <a href="#recipes">Recipes</a>
            <a className="nav-cta" href="#recipes">
              Let&apos;s cook <span aria-hidden="true">↗</span>
            </a>
          </nav>
        </header>
        {children}
      </body>
    </html>
  );
}
