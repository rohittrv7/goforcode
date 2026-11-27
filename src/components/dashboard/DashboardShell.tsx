"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useTheme } from "next-themes";
import {
  BookOpen,
  ChevronDown,
  ChevronRight,
  Code2,
  Compass,
  FileSpreadsheet,
  GraduationCap,
  LayoutDashboard,
  ListChecks,
  LogOut,
  Menu,
  Moon,
  PanelLeftClose,
  PanelLeftOpen,
  Search,
  Sun,
  Timer,
  Trophy,
  UserCircle2,
  X,
} from "lucide-react";
import { useAuth } from "@/components/providers/AuthProvider";
import { AuthModal } from "@/components/auth/AuthModal";
import { SEED_COURSES } from "@/lib/catalogData";

const BREADCRUMB_MAP: Record<string, string> = {
  "/dashboard": "Dashboard",
  "/dashboard/courses": "Courses",
  "/dashboard/learn": "Learn",
  "/dashboard/mock-test": "Mock Test",
  "/dashboard/contests": "Contests",
  "/dashboard/core-subjects": "Core Subjects",
  "/dashboard/sheets": "Sheets",
  "/dashboard/problems": "Problems",
};

export function DashboardShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { user, logout } = useAuth();
  const { theme, setTheme } = useTheme();

  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [practiceOpen, setPracticeOpen] = useState(true);
  const [authOpen, setAuthOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Keyboard shortcuts: Ctrl+K (Search) & Ctrl+M (Night Mode)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "m") {
        e.preventDefault();
        setTheme(theme === "dark" ? "light" : "dark");
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [theme, setTheme]);

  const practiceItems = [
    { label: "Mock Test", href: "/dashboard/mock-test", icon: Timer },
    { label: "Contests", href: "/dashboard/contests", icon: Trophy },
    { label: "Core Subjects", href: "/dashboard/core-subjects", icon: BookOpen },
    { label: "Sheets", href: "/dashboard/sheets", icon: FileSpreadsheet },
    { label: "Problems", href: "/dashboard/problems", icon: ListChecks },
  ];

  const allSearchItems = SEED_COURSES.flatMap((course) => [
    {
      title: course.title,
      subtitle: course.category,
      href:
        course.kind === "sheet"
          ? `/dashboard/sheets?subject=${course.slug}`
          : `/dashboard/core-subjects?subject=${course.slug}`,
    },
    ...course.modules.flatMap((m) =>
      m.items.map((item) => ({
        title: item.title,
        subtitle: `${course.title} • ${m.title}`,
        href: `/dashboard/core-subjects?subject=${course.slug}`,
      }))
    ),
  ]).filter(
    (entry) =>
      !searchQuery.trim() ||
      entry.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      entry.subtitle.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const currentCrumb = (pathname && BREADCRUMB_MAP[pathname]) || "Dashboard";

  const sidebarContent = (
    <div className="flex h-full flex-col justify-between bg-[#0f1014] text-zinc-200 border-r border-zinc-800/80">
      <div>
        {/* Brand */}
        <div className="flex h-16 items-center justify-between px-4 border-b border-zinc-800/70">
          <Link href="/" className="flex items-center gap-2.5 overflow-hidden">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg codehelp-gradient text-white">
              <Code2 className="h-4 w-4" />
            </div>
            {!collapsed && (
              <span className="text-lg font-extrabold tracking-tight font-heading text-white">
                GoFor<span className="text-primary">Code</span>
              </span>
            )}
          </Link>
          <button
            onClick={() => setMobileOpen(false)}
            className="lg:hidden rounded-lg p-1 text-zinc-400 hover:text-white"
            aria-label="Close sidebar"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Navigation */}
        <nav className="p-3 space-y-1 text-sm">
          <Link
            href="/dashboard"
            onClick={() => setMobileOpen(false)}
            className={`flex items-center gap-3 rounded-xl px-3 py-2.5 font-medium transition-colors ${pathname === "/dashboard"
              ? "bg-zinc-800/90 text-white"
              : "text-zinc-400 hover:bg-zinc-800/50 hover:text-zinc-100"
              }`}
          >
            <LayoutDashboard className="h-4 w-4 shrink-0" />
            {!collapsed && <span>Dashboard</span>}
          </Link>

          <Link
            href="/dashboard/courses"
            onClick={() => setMobileOpen(false)}
            className={`flex items-center justify-between rounded-xl px-3 py-2.5 font-medium transition-colors ${pathname === "/dashboard/courses"
              ? "bg-zinc-800/90 text-white"
              : "text-zinc-400 hover:bg-zinc-800/50 hover:text-zinc-100"
              }`}
          >
            <span className="flex items-center gap-3">
              <GraduationCap className="h-4 w-4 shrink-0" />
              {!collapsed && <span>Courses</span>}
            </span>
            {!collapsed && <ChevronRight className="h-3.5 w-3.5 text-zinc-500" />}
          </Link>

          <Link
            href="/dashboard/learn"
            onClick={() => setMobileOpen(false)}
            className={`flex items-center justify-between rounded-xl px-3 py-2.5 font-medium transition-colors ${pathname === "/dashboard/learn"
              ? "bg-zinc-800/90 text-white"
              : "text-zinc-400 hover:bg-zinc-800/50 hover:text-zinc-100"
              }`}
          >
            <span className="flex items-center gap-3">
              <Compass className="h-4 w-4 shrink-0" />
              {!collapsed && <span>Learn</span>}
            </span>
            {!collapsed && <ChevronRight className="h-3.5 w-3.5 text-zinc-500" />}
          </Link>

          {/* Practice Group */}
          <div className="pt-1">
            <button
              onClick={() => setPracticeOpen(!practiceOpen)}
              className={`flex w-full items-center justify-between rounded-xl px-3 py-2.5 font-medium transition-colors ${practiceItems.some((p) => p.href === pathname)
                ? "bg-zinc-800/80 text-white border border-zinc-700/60"
                : "text-zinc-300 hover:bg-zinc-800/50"
                }`}
            >
              <span className="flex items-center gap-3">
                <Code2 className="h-4 w-4 shrink-0 text-primary" />
                {!collapsed && <span>Practice</span>}
              </span>
              {!collapsed &&
                (practiceOpen ? (
                  <ChevronDown className="h-3.5 w-3.5 text-zinc-400" />
                ) : (
                  <ChevronRight className="h-3.5 w-3.5 text-zinc-400" />
                ))}
            </button>

            {practiceOpen && !collapsed && (
              <div className="mt-1 ml-3 space-y-0.5 border-l border-zinc-800 pl-3">
                {practiceItems.map((item) => {
                  const active = pathname === item.href;
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className={`flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-xs sm:text-sm transition-colors ${active
                        ? "font-semibold text-white bg-zinc-800/70"
                        : "text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800/40"
                        }`}
                    >
                      <span>{item.label}</span>
                    </Link>
                  );
                })}
              </div>
            )}
          </div>
        </nav>
      </div>

      {/* Bottom Controls */}
      <div className="p-3 space-y-2 border-t border-zinc-800/70">
        <button
          onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
          className="flex w-full items-center justify-between rounded-xl px-3 py-2 text-xs font-medium text-zinc-400 hover:bg-zinc-800/60 hover:text-white transition-colors"
        >
          <span className="flex items-center gap-2.5">
            {mounted && theme === "dark" ? (
              <Moon className="h-4 w-4 shrink-0" />
            ) : (
              <Sun className="h-4 w-4 shrink-0" />
            )}
            {!collapsed && <span>Night Mode</span>}
          </span>
          {!collapsed && (
            <kbd className="rounded bg-zinc-800 px-1.5 py-0.5 text-[10px] text-zinc-400">
              Ctrl+M
            </kbd>
          )}
        </button>

        {user ? (
          <div className="flex items-center justify-between rounded-xl border border-zinc-800 bg-zinc-900/80 p-2.5">
            <div className="flex items-center gap-2.5 overflow-hidden">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg codehelp-gradient text-xs font-bold text-white">
                {user.name.charAt(0).toUpperCase()}
              </div>
              {!collapsed && (
                <div className="min-w-0">
                  <div className="truncate text-xs font-semibold text-white">
                    {user.name}
                  </div>
                  <div className="truncate text-[11px] text-zinc-400">
                    {user.email}
                  </div>
                </div>
              )}
            </div>
            {!collapsed && (
              <button
                onClick={async () => {
                  await logout();
                  router.push("/");
                }}
                title="Logout"
                className="rounded-lg p-1.5 text-zinc-400 hover:bg-zinc-800 hover:text-rose-400 transition-colors"
              >
                <LogOut className="h-4 w-4" />
              </button>
            )}
          </div>
        ) : (
          <button
            onClick={() => setAuthOpen(true)}
            className="flex w-full items-center justify-between rounded-xl border border-zinc-800 bg-zinc-900/80 p-2.5 text-left hover:border-primary/50 transition-colors"
          >
            <div className="flex items-center gap-2.5 overflow-hidden">
              <UserCircle2 className="h-6 w-6 shrink-0 text-zinc-400" />
              {!collapsed && (
                <div className="min-w-0">
                  <div className="text-xs font-semibold text-white">
                    Get Started
                  </div>
                  <div className="truncate text-[11px] text-zinc-400">
                    Create your account
                  </div>
                </div>
              )}
            </div>
            {!collapsed && <ChevronRight className="h-4 w-4 text-zinc-400" />}
          </button>
        )}

        {!collapsed && (
          <div className="pt-1 text-center text-[10px] text-zinc-500">
            By{" "}
            <a
              href="https://github.com/rohittrv7"
              target="_blank"
              rel="noreferrer"
              className="text-primary hover:underline"
            >
              Rohit (rohittrv7)
            </a>
          </div>
        )}
      </div>
    </div>
  );

  return (
    <div className="flex min-h-screen bg-background text-foreground">
      {/* Desktop Sidebar */}
      <aside
        className={`hidden lg:block shrink-0 transition-all duration-200 ${collapsed ? "w-[72px]" : "w-64"
          }`}
      >
        <div className="sticky top-0 h-screen">{sidebarContent}</div>
      </aside>

      {/* Mobile Sidebar Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-black/60"
            onClick={() => setMobileOpen(false)}
          />
          <div className="relative z-10 w-64 h-full">{sidebarContent}</div>
        </div>
      )}

      {/* Main Content */}
      <div className="flex flex-1 flex-col min-w-0">
        {/* Top Bar */}
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-border/70 bg-background/85 backdrop-blur-xl px-4 sm:px-6">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setMobileOpen(true)}
              className="lg:hidden rounded-lg p-1.5 text-muted-foreground hover:bg-secondary"
              aria-label="Open menu"
            >
              <Menu className="h-5 w-5" />
            </button>
            <button
              onClick={() => setCollapsed(!collapsed)}
              className="hidden lg:flex rounded-lg p-1.5 text-muted-foreground hover:bg-secondary hover:text-foreground transition-colors"
              aria-label="Toggle sidebar"
            >
              {collapsed ? (
                <PanelLeftOpen className="h-4 w-4" />
              ) : (
                <PanelLeftClose className="h-4 w-4" />
              )}
            </button>

            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Link href="/" className="hover:text-foreground transition-colors">
                Home
              </Link>
              <span>&gt;</span>
              <span className="font-medium text-foreground">{currentCrumb}</span>
            </div>
          </div>

          {/* Search Trigger */}
          <button
            onClick={() => setSearchOpen(true)}
            className="flex items-center gap-3 rounded-xl border border-border bg-card px-3.5 py-2 text-xs sm:text-sm text-muted-foreground hover:border-primary/50 hover:text-foreground transition-colors w-44 sm:w-64 justify-between"
          >
            <span className="flex items-center gap-2">
              <Search className="h-4 w-4" />
              <span>Search</span>
            </span>
            <span className="hidden sm:flex items-center gap-1">
              <kbd className="rounded border border-border bg-secondary px-1.5 py-0.5 text-[10px]">
                Ctrl
              </kbd>
              <kbd className="rounded border border-border bg-secondary px-1.5 py-0.5 text-[10px]">
                K
              </kbd>
            </span>
          </button>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8">{children}</main>
      </div>

      {/* Ctrl+K Search Modal */}
      {searchOpen && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center pt-20 px-4 bg-black/65 backdrop-blur-sm"
          onClick={() => setSearchOpen(false)}
        >
          <div
            className="w-full max-w-lg rounded-2xl border border-border bg-card shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-2.5 border-b border-border px-4 py-3">
              <Search className="h-4 w-4 text-muted-foreground" />
              <input
                autoFocus
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search subjects, lessons, DSA problems..."
                className="flex-1 bg-transparent text-sm outline-none"
              />
              <button
                onClick={() => setSearchOpen(false)}
                className="text-xs text-muted-foreground hover:text-foreground"
              >
                ESC
              </button>
            </div>
            <div className="max-h-80 overflow-y-auto p-2 space-y-1">
              {allSearchItems.slice(0, 12).map((item, idx) => (
                <button
                  key={`${item.title}-${idx}`}
                  onClick={() => {
                    setSearchOpen(false);
                    setSearchQuery("");
                    router.push(item.href);
                  }}
                  className="flex w-full flex-col items-start rounded-xl px-3 py-2 text-left hover:bg-secondary transition-colors"
                >
                  <span className="text-sm font-medium">{item.title}</span>
                  <span className="text-xs text-muted-foreground">
                    {item.subtitle}
                  </span>
                </button>
              ))}
              {allSearchItems.length === 0 && (
                <div className="py-8 text-center text-sm text-muted-foreground">
                  No matching topics found.
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      <AuthModal open={authOpen} onClose={() => setAuthOpen(false)} />
    </div>
  );
}
