"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useTheme } from "next-themes";
import {
  Code2,
  LogIn,
  Menu,
  Moon,
  Sun,
  X,
  LayoutDashboard,
  ArrowRight,
  LogOut,
  ChevronLeft,
  ChevronRight,
  Sparkles,
} from "lucide-react";
import { useAuth } from "@/components/providers/AuthProvider";
import { AuthModal } from "@/components/auth/AuthModal";

const BANNER_SLIDES = [
  {
    text: "3 Months AI Web Development Cohort — ₹2,999 | Next.js 15, MongoDB & AI Agents",
    cta: "Enroll Now",
    href: "#courses",
  },
  {
    text: "AI Web Development Internships (1, 2 & 3 Months) starting at just ₹999 with Certificate!",
    cta: "View Plans",
    href: "#internships",
  },
];

export function LandingNavbar() {
  const { user, logout } = useAuth();
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [authOpen, setAuthOpen] = useState(false);
  const [authTab, setAuthTab] = useState<"login" | "register">("login");
  const [showBanner, setShowBanner] = useState(true);
  const [slideIdx, setSlideIdx] = useState(0);

  useEffect(() => {
    setMounted(true);
    const onScroll = () => setScrolled(window.scrollY > 16);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!showBanner) return;
    const timer = setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % BANNER_SLIDES.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [showBanner]);

  const navItems = [
    { label: "Courses", href: "#courses" },
    { label: "Internships", href: "#internships" },
    { label: "Placements", href: "#placements" },
    { label: "Dashboard", href: "/dashboard" },
    { label: "Contact", href: "#contact" },
  ];

  const activeSlide = BANNER_SLIDES[slideIdx];

  return (
    <>
      <div className="fixed top-0 left-0 right-0 z-50">
        {/* Top Announcement Banner (Awwwards / Screenshot style) */}
        {showBanner && (
          <div className="bg-gradient-to-r from-[#2e3157] via-[#454078] to-[#2e3157] text-white border-b border-white/10">
            <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-2 text-xs sm:text-sm">
              <div className="hidden sm:block w-12" />
              <div className="flex flex-wrap items-center justify-center gap-2.5 text-center flex-1">
                <Sparkles className="h-3.5 w-3.5 text-amber-300 shrink-0 hidden sm:inline" />
                <span className="font-medium text-white/95 line-clamp-1">
                  {activeSlide.text}
                </span>
                <a
                  href={activeSlide.href}
                  className="rounded-lg border border-white/25 bg-white/10 px-2.5 py-1 text-[11px] font-semibold hover:bg-white/20 transition-colors shrink-0"
                >
                  {activeSlide.cta}
                </a>
              </div>

              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  onClick={() =>
                    setSlideIdx(
                      (prev) =>
                        (prev - 1 + BANNER_SLIDES.length) % BANNER_SLIDES.length
                    )
                  }
                  aria-label="Previous announcement"
                  className="hidden sm:flex p-1 text-white/70 hover:text-white"
                >
                  <ChevronLeft className="h-3.5 w-3.5" />
                </button>
                <div className="hidden sm:flex items-center gap-1">
                  {BANNER_SLIDES.map((_, i) => (
                    <span
                      key={i}
                      className={`h-1.5 w-1.5 rounded-full ${
                        i === slideIdx ? "bg-primary" : "bg-white/30"
                      }`}
                    />
                  ))}
                </div>
                <button
                  onClick={() =>
                    setSlideIdx((prev) => (prev + 1) % BANNER_SLIDES.length)
                  }
                  aria-label="Next announcement"
                  className="hidden sm:flex p-1 text-white/70 hover:text-white"
                >
                  <ChevronRight className="h-3.5 w-3.5" />
                </button>
                <button
                  onClick={() => setShowBanner(false)}
                  aria-label="Close banner"
                  className="p-1 text-white/70 hover:text-white"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Navbar */}
        <header
          className={`transition-all duration-300 ${
            scrolled
              ? "border-b border-border/70 bg-background/85 backdrop-blur-xl py-3 shadow-sm"
              : "bg-background/60 backdrop-blur-md py-3.5"
          }`}
        >
          <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
            <Link href="/" className="flex items-center gap-2.5 group shrink-0">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl codehelp-gradient text-white shadow-md transition-transform group-hover:scale-105">
                <Code2 className="h-5 w-5" />
              </div>
              <span className="text-xl font-extrabold tracking-tight font-heading">
                GoFor<span className="text-primary">Code</span>
              </span>
            </Link>

            <nav className="hidden md:flex items-center gap-6 lg:gap-8">
              {navItems.map((item) =>
                item.href.startsWith("/") ? (
                  <Link
                    key={item.label}
                    href={item.href}
                    className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {item.label}
                  </Link>
                ) : (
                  <a
                    key={item.label}
                    href={item.href}
                    className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {item.label}
                  </a>
                )
              )}
            </nav>

            <div className="flex items-center gap-2.5">
              <button
                onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                aria-label="Toggle theme"
                className="flex h-9 w-9 items-center justify-center rounded-xl border border-border bg-card/80 text-muted-foreground hover:text-foreground transition-colors"
              >
                {mounted ? (
                  theme === "dark" ? (
                    <Sun className="h-4 w-4" />
                  ) : (
                    <Moon className="h-4 w-4" />
                  )
                ) : (
                  <span className="h-4 w-4" />
                )}
              </button>

              {user ? (
                <div className="hidden sm:flex items-center gap-2">
                  <Link
                    href="/dashboard"
                    className="flex items-center gap-2 rounded-xl codehelp-gradient px-4 py-2 text-sm font-semibold text-white shadow-md hover:opacity-95 transition-opacity"
                  >
                    <LayoutDashboard className="h-4 w-4" />
                    Dashboard
                  </Link>
                  <button
                    onClick={logout}
                    title="Logout"
                    className="flex h-9 w-9 items-center justify-center rounded-xl border border-border bg-card text-muted-foreground hover:text-destructive transition-colors"
                  >
                    <LogOut className="h-4 w-4" />
                  </button>
                </div>
              ) : (
                <div className="hidden sm:flex items-center gap-2">
                  <button
                    onClick={() => {
                      setAuthTab("login");
                      setAuthOpen(true);
                    }}
                    className="flex items-center gap-1.5 rounded-xl border border-border bg-card px-4 py-2 text-sm font-medium hover:bg-secondary transition-colors"
                  >
                    <LogIn className="h-4 w-4 text-primary" />
                    Login
                  </button>
                  <button
                    onClick={() => {
                      setAuthTab("register");
                      setAuthOpen(true);
                    }}
                    className="flex items-center gap-1.5 rounded-xl codehelp-gradient px-4 py-2 text-sm font-semibold text-white shadow-md hover:opacity-95 transition-opacity"
                  >
                    Get Started
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              )}

              <button
                onClick={() => setMobileOpen(!mobileOpen)}
                className="flex md:hidden h-9 w-9 items-center justify-center rounded-xl border border-border bg-card"
                aria-label="Toggle menu"
              >
                {mobileOpen ? (
                  <X className="h-5 w-5" />
                ) : (
                  <Menu className="h-5 w-5" />
                )}
              </button>
            </div>
          </div>

          {mobileOpen && (
            <div className="md:hidden border-t border-border bg-background/95 backdrop-blur-xl px-4 py-4 space-y-3">
              {navItems.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="block rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground hover:bg-secondary hover:text-foreground"
                >
                  {item.label}
                </Link>
              ))}
              <div className="pt-2 flex gap-2">
                {user ? (
                  <Link
                    href="/dashboard"
                    onClick={() => setMobileOpen(false)}
                    className="flex-1 rounded-xl codehelp-gradient py-2.5 text-center text-sm font-semibold text-white"
                  >
                    Open Dashboard
                  </Link>
                ) : (
                  <>
                    <button
                      onClick={() => {
                        setMobileOpen(false);
                        setAuthTab("login");
                        setAuthOpen(true);
                      }}
                      className="flex-1 rounded-xl border border-border py-2.5 text-sm font-medium"
                    >
                      Login
                    </button>
                    <button
                      onClick={() => {
                        setMobileOpen(false);
                        setAuthTab("register");
                        setAuthOpen(true);
                      }}
                      className="flex-1 rounded-xl codehelp-gradient py-2.5 text-sm font-semibold text-white"
                    >
                      Get Started
                    </button>
                  </>
                )}
              </div>
            </div>
          )}
        </header>
      </div>

      <AuthModal
        open={authOpen}
        onClose={() => setAuthOpen(false)}
        defaultTab={authTab}
      />
    </>
  );
}
