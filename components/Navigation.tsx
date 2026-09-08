"use client";

import { useState, useEffect, useRef } from "react";
import { Mail, X, ArrowUpRight } from "lucide-react";

const NAV_LINKS = [
  { href: "#home", label: "Home", short: "~" },
  { href: "#about", label: "About", short: "01" },
  { href: "#projects", label: "Projects", short: "02" },
  { href: "#blog", label: "Blog", short: "03" },
  { href: "#contact", label: "Contact", short: "04" },
];

const SOCIALS = [
  // { href: 'https://github.com/',               Icon: Github,   label: 'GitHub' },
  // { href: 'https://www.linkedin.com/in/',  Icon: Linkedin, label: 'LinkedIn' },
  { href: "mailto:__@gmail.com", Icon: Mail, label: "Email" },
];

export default function Navigation() {
  const [active, setActive] = useState("home");
  const [scrollPct, setScrollPct] = useState(0);
  const [pillVisible, setPillVisible] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [indicatorStyle, setIndicatorStyle] = useState({ left: 0, width: 0 });

  const navRef = useRef<HTMLDivElement>(null);
  const linkRefs = useRef<Record<string, HTMLAnchorElement | null>>({});

  /* ── Scroll tracking ── */
  useEffect(() => {
    const onScroll = () => {
      const total = document.body.scrollHeight - window.innerHeight;
      setScrollPct(total > 0 ? (window.scrollY / total) * 100 : 0);
      setPillVisible(window.scrollY > 60);

      const sections = NAV_LINKS.map((l) => l.href.slice(1));
      for (const id of [...sections].reverse()) {
        const el = document.getElementById(id);
        if (el && window.scrollY >= el.offsetTop - 140) {
          setActive(id);
          break;
        }
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* ── Sliding indicator ── */
  useEffect(() => {
    const activeLink = linkRefs.current[active];
    const nav = navRef.current;
    if (!activeLink || !nav) return;
    const navRect = nav.getBoundingClientRect();
    const linkRect = activeLink.getBoundingClientRect();
    setIndicatorStyle({
      left: linkRect.left - navRect.left,
      width: linkRect.width,
    });
  }, [active]);

  /* ── Close drawer on scroll ── */
  useEffect(() => {
    if (drawerOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [drawerOpen]);

  return (
    <>
      {/* ══════════════════════════════════════
          DESKTOP — floating pill
      ══════════════════════════════════════ */}
      <header className="fixed top-0 left-0 right-0 z-50 pointer-events-none">
        {/* Scroll progress bar — full width, top edge */}
        <div className="absolute top-0 left-0 right-0 h-0.5 z-10">
          <div
            className="h-full"
            style={{
              width: `${scrollPct}%`,
              background: "linear-gradient(90deg, #665ca6, #8276d1, #665ca6)",
              backgroundSize: "200% 100%",
              animation: "shimmer-bar 2s linear infinite",
              boxShadow: "0 0 8px #665ca680",
              transition: "width 0.1s linear",
            }}
          />
        </div>

        {/* Top bar — logo + socials, always visible */}
        <div className="pointer-events-auto max-w-6xl mx-auto px-6 pt-4 flex justify-between items-center">
          {/* Logo */}
          <a
            href="#home"
            className="group relative font-saira text-sm font-bold tracking-wider transition-all duration-300"
            style={{ color: "#3b82f6" }}
          >
            {/* <span className="relative z-10">&lt;NTT /&gt;</span> */}
            <span
              className="absolute inset-0 rounded-lg -m-1.5 transition-all duration-300 opacity-0 group-hover:opacity-100"
              style={{ background: "#3b82f610" }}
            />
          </a>

          {/* Mobile: just hamburger */}
          <button
            className="md:hidden w-9 h-9 flex items-center justify-center rounded-xl transition-all"
            onClick={() => setDrawerOpen(true)}
            aria-label="Open menu"
            style={{ color: "oklch(0.45 0.04 255)" }}
          >
            <MenuIcon />
          </button>
        </div>

        {/* ── Floating pill nav — appears after scroll */}
        <div
          className="hidden md:flex justify-center mt-3 transition-all duration-500"
          style={{
            opacity: pillVisible ? 1 : 0,
            transform: pillVisible ? "translateY(0)" : "translateY(-12px)",
            pointerEvents: pillVisible ? "auto" : "none",
          }}
        >
          <div
            ref={navRef}
            className="relative flex items-center px-2 py-2 rounded-full"
            style={{
              background: "rgba(255,255,255,0.88)",
              backdropFilter: "blur(20px)",
              WebkitBackdropFilter: "blur(20px)",
              border: "1px solid oklch(0.88 0.015 255)",
              boxShadow:
                "0 8px 32px oklch(0.48 0.22 255 / 0.1), 0 2px 8px oklch(0 0 0 / 0.06)",
            }}
          >
            {/* Sliding background indicator */}
            <div
              className="absolute top-2 bottom-2 rounded-full transition-all duration-400"
              style={{
                left: indicatorStyle.left,
                width: indicatorStyle.width,
                background: "#6366F1",
                boxShadow: "0 4px 16px #3b82f640",
                transition:
                  "left 0.35s cubic-bezier(0.34,1.56,0.64,1), width 0.35s cubic-bezier(0.34,1.56,0.64,1)",
              }}
            />

            {NAV_LINKS.map(({ href, label }) => {
              const isActive = active === href.slice(1);
              return (
                <a
                  key={href}
                  href={href}
                  ref={(el) => {
                    linkRefs.current[href.slice(1)] = el;
                  }}
                  className="relative z-10 px-4 py-1.5 rounded-full font-saira text-xs font-semibold tracking-widest uppercase transition-colors duration-200"
                  style={{ color: isActive ? "white" : "oklch(0.48 0.04 255)" }}
                >
                  {label}
                </a>
              );
            })}
          </div>
        </div>
      </header>

      {/* ══════════════════════════════════════
          MOBILE DRAWER
      ══════════════════════════════════════ */}

      {/* Backdrop */}
      <div
        className="fixed inset-0 z-60 md:hidden transition-all duration-400"
        style={{
          background: "oklch(0 0 0 / 0.35)",
          backdropFilter: drawerOpen ? "blur(4px)" : "none",
          opacity: drawerOpen ? 1 : 0,
          pointerEvents: drawerOpen ? "auto" : "none",
        }}
        onClick={() => setDrawerOpen(false)}
      />

      {/* Drawer panel */}
      <div
        className="fixed top-0 right-0 bottom-0 z-70 md:hidden w-72 flex flex-col"
        style={{
          background: "white",
          boxShadow: "-20px 0 60px oklch(0.48 0.22 255 / 0.12)",
          transform: drawerOpen ? "translateX(0)" : "translateX(100%)",
          transition: "transform 0.45s cubic-bezier(0.22,1,0.36,1)",
        }}
      >
        {/* Drawer header */}
        <div
          className="flex items-center justify-between px-6 py-5 border-b"
          style={{ borderColor: "oklch(0.91 0.012 255)" }}
        >
          <span
            className="font-saira text-sm font-bold"
            style={{ color: "#3b82f6" }}
          >
            &lt;NTT /&gt;
          </span>
          <button
            onClick={() => setDrawerOpen(false)}
            className="w-8 h-8 flex items-center justify-center rounded-lg transition-all"
            style={{ color: "oklch(0.5 0.04 255)" }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.background = "#3b82f610";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.background = "transparent";
            }}
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Nav links */}
        <nav className="flex-1 px-4 py-6 space-y-1 overflow-y-auto">
          {NAV_LINKS.map(({ href, label, short }, i) => {
            const isActive = active === href.slice(1);
            return (
              <a
                key={href}
                href={href}
                onClick={() => setDrawerOpen(false)}
                className="flex items-center gap-4 px-4 py-3.5 rounded-xl transition-all duration-200 group"
                style={{
                  background: isActive ? "#3b82f610" : "transparent",
                  borderLeft: `3px solid ${isActive ? "#3b82f6" : "transparent"}`,
                  animation: drawerOpen
                    ? `slide-in-right 0.4s cubic-bezier(0.22,1,0.36,1) ${i * 0.06}s both`
                    : "none",
                }}
                onMouseEnter={(e) => {
                  if (!isActive)
                    (e.currentTarget as HTMLElement).style.background =
                      "oklch(0.96 0.01 255)";
                }}
                onMouseLeave={(e) => {
                  if (!isActive)
                    (e.currentTarget as HTMLElement).style.background =
                      "transparent";
                }}
              >
                <span
                  className="font-saira text-[10px] font-bold w-6"
                  style={{
                    color: isActive ? "#3b82f6" : "oklch(0.72 0.04 255)",
                  }}
                >
                  {short}
                </span>
                <span
                  className="font-semibold text-sm flex-1"
                  style={{
                    color: isActive ? "#3b82f6" : "oklch(0.22 0.02 260)",
                  }}
                >
                  {label}
                </span>
                <ArrowUpRight
                  className="w-3.5 h-3.5 transition-all duration-200 opacity-0 group-hover:opacity-100"
                  style={{ color: "#3b82f6" }}
                />
              </a>
            );
          })}
        </nav>

        {/* Drawer footer */}
        <div
          className="px-6 py-5 border-t space-y-4"
          style={{ borderColor: "oklch(0.91 0.012 255)" }}
        >
          <p className="text-xs text-muted-foreground font-saira uppercase tracking-widest">
            Connect
          </p>

          {/* Scroll progress mini */}
          <div>
            <div className="flex justify-between mb-1.5">
              <span className="text-[10px] font-saira text-muted-foreground uppercase tracking-widest">
                Page progress
              </span>
              <span
                className="text-[10px] font-saira"
                style={{ color: "#3b82f6" }}
              >
                {Math.round(scrollPct)}%
              </span>
            </div>
            <div
              className="h-1 rounded-full overflow-hidden"
              style={{ background: "oklch(0.91 0.012 255)" }}
            >
              <div
                className="h-full rounded-full transition-all duration-300"
                style={{
                  width: `${scrollPct}%`,
                  background: "linear-gradient(90deg, #3b82f6, #6366f1)",
                }}
              />
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes shimmer-bar {
          0%   { background-position: 200% 0; }
          100% { background-position: -200% 0; }
        }
        @keyframes slide-in-right {
          from { opacity: 0; transform: translateX(20px); }
          to   { opacity: 1; transform: translateX(0); }
        }
      `}</style>
    </>
  );
}

function MenuIcon() {
  return (
    <svg width="18" height="14" viewBox="0 0 18 14" fill="none">
      <rect width="18" height="2" rx="1" fill="currentColor" />
      <rect y="6" width="12" height="2" rx="1" fill="currentColor" />
      <rect y="12" width="16" height="2" rx="1" fill="currentColor" />
    </svg>
  );
}
