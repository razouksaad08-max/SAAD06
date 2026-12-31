import React from "react";
import ProductSection from "./components/ProductSection";
export default function App() {
  return (
    <main className="page-shell">
      <header className="topbar">
        <a className="brand" href="/" aria-label="Forma home"><span className="brand-mark">f.</span> forma</a>
        <span className="top-note">DESIGNED FOR EVERYDAY</span>
      </header>
      <ProductSection />
      <footer>© 2026 FORMA STUDIO <span>Thoughtful essentials for your everyday.</span></footer>
    </main>
  );
}