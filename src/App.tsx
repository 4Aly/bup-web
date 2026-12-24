import { BrowserRouter, Navigate, Route, Routes, useLocation } from "react-router-dom";
import { lazy, Suspense, useEffect } from "react";
import Home from "./Home";
import Legal from "./Legal";
import Header from "./Header";
import Footer from "./Footer";
import { track } from "./stats";

const Wiki = lazy(() => import("./Wiki"));

function ScrollTo() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const el = document.getElementById(hash.slice(1));
      if (el) {
        el.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" });
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname, hash]);
  return null;
}

function Count() {
  const { pathname } = useLocation();
  useEffect(() => track("page_view", pathname), [pathname]);
  useEffect(() => {
    const click = (e: MouseEvent) => {
      if ((e.target as Element).closest?.('a[href^="https://buy.polar.sh/"]')) track("subscribe_click");
    };
    document.addEventListener("click", click);
    return () => document.removeEventListener("click", click);
  }, []);
  return null;
}

function Reveal() {
  const { pathname } = useLocation();
  useEffect(() => {
    const els = [...document.querySelectorAll<HTMLElement>("[data-reveal]")];
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("in");
          io.unobserve(e.target);
        }
      }),
      { threshold: 0.1, rootMargin: "0px 0px -6% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollTo />
      <Count />
      <Reveal />
      <Header />
      <main id="main" className="wrap">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/legal" element={<Legal />} />
          <Route path="/legal/:slug" element={<Legal />} />
          <Route path="/wiki" element={<Suspense fallback={<div className="min-h-screen" />}><Wiki /></Suspense>} />
          <Route path="/wiki/:slug" element={<Suspense fallback={<div className="min-h-screen" />}><Wiki /></Suspense>} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <Footer />
    </BrowserRouter>
  );
}
