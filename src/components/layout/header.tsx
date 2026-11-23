"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Phone, ChevronDown } from "lucide-react";
import { cn } from "@/lib/cn";
import { SITE } from "@/lib/site";
import { isMenuSection, NavigationMenu, type NavigationMenuConfig, type NavigationMenuId } from "@/components/layout/navigation-menu";

const NAV_LINKS = [
  { label: "Craft", href: "/#craft" },
  { label: "Process", href: "/#process" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

// Nav entries that point at an on-page section rather than a route ("/#craft"
// -> "craft"). These need a scroll-spy to stay lit, since the pathname alone
// can't tell us where on the home page we are.
const SECTION_IDS = NAV_LINKS.filter((item) => item.href.startsWith("/#")).map((item) =>
  item.href.slice(2),
);

export function Header({ menus }: { menus: Record<NavigationMenuId, NavigationMenuConfig> }) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [desktopMenu, setDesktopMenu] = useState<NavigationMenuId | null>(null);
  const [mobileMenu, setMobileMenu] = useState<NavigationMenuId | null>(
    isMenuSection(pathname, menus.portfolio.href) ? "portfolio" : "services",
  );
  const menuList = [menus.services, menus.portfolio];
  // The closed drawer can still intersect Next's prefetch margin.
  const mobilePrefetch = mobileOpen ? undefined : false;
  const [activeSection, setActiveSection] = useState<string | null>(null);
  const headerRef = useRef<HTMLElement>(null);
  const mobileToggleRef = useRef<HTMLButtonElement>(null);
  const mobilePanelRef = useRef<HTMLElement>(null);
  const changeDesktopMenu = useCallback((menu: NavigationMenuId, open: boolean) => {
    // A delayed pointer-leave from one panel must not close the other panel.
    setDesktopMenu((current) => open ? menu : current === menu ? null : current);
  }, []);

  useEffect(() => {
    const sectionIds = pathname === "/" ? SECTION_IDS : [];

    let frame = 0;
    const measure = () => {
      frame = 0;
      setScrolled(window.scrollY > 24);

      if (!sectionIds.length) {
        setActiveSection(null);
        return;
      }
      // A section counts as "current" while it straddles the line just below
      // the fixed header — the same line the anchor jump parks it at.
      const probeY = (headerRef.current?.offsetHeight ?? 72) + 1;
      let current: string | null = null;
      // Resolved every pass rather than cached: the sections sit after pinned
      // scroll scenes whose height settles after mount.
      for (const id of sectionIds) {
        const rect = document.getElementById(id)?.getBoundingClientRect();
        if (rect && rect.top <= probeY && rect.bottom > probeY) {
          current = id;
          break;
        }
      }
      setActiveSection(current);
    };

    const onScroll = () => {
      if (frame) return;
      frame = requestAnimationFrame(measure);
    };

    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [pathname]);

  useEffect(() => {
    setMobileOpen(false);
    setDesktopMenu(null);
    setMobileMenu(isMenuSection(pathname, menus.portfolio.href) ? "portfolio" : "services");
  }, [pathname, menus.portfolio.href]);

  useEffect(() => {
    if (!mobileOpen) return;
    const previousOverflow = document.body.style.overflow;
    const previouslyFocused = document.activeElement as HTMLElement | null;
    document.body.style.overflow = "hidden";
    mobilePanelRef.current?.querySelector<HTMLButtonElement>("button")?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
        return;
      }
      if (event.key !== "Tab") return;
      const elements = Array.from(mobilePanelRef.current?.querySelectorAll<HTMLElement>("a[href], button") ?? []).filter((element) => element.getClientRects().length > 0);
      const first = elements[0];
      const last = elements[elements.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last?.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKey);
      previouslyFocused?.focus({ preventScroll: true });
    };
  }, [mobileOpen]);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 1024px)");
    const onChange = () => {
      setDesktopMenu(null);
      setMobileOpen(false);
    };
    desktop.addEventListener("change", onChange);
    return () => desktop.removeEventListener("change", onChange);
  }, []);

  // Every primary page opens with a dark hero, so use light chrome (transparent
  // bar + inverted logo) at the top of those routes; solid paper once scrolled.
  const DARK_HERO_ROUTES = ["/", "/about", "/contact", "/services"];
  const darkHero = DARK_HERO_ROUTES.includes(pathname)
    || pathname.startsWith("/services/")
    || isMenuSection(pathname, menus.portfolio.href);
  const darkChrome = darkHero && !scrolled && !mobileOpen && !desktopMenu;

  const isActive = (href: string) => {
    if (href.startsWith("/#")) return pathname === "/" && activeSection === href.slice(2);
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  return (
    <>
      {desktopMenu && (
        <div
          aria-hidden
          onPointerDown={() => setDesktopMenu(null)}
          className="fixed inset-x-0 bottom-0 top-[var(--header-h)] z-30 hidden bg-carbon/35 lg:block"
        />
      )}
      <header
        ref={headerRef}
        className={cn(
          "c-header fixed inset-x-0 top-0 z-40 transition-colors duration-base ease-out-soft",
          scrolled
            ? "border-b border-rule bg-paper text-ink"
            : darkChrome
              ? "border-b border-transparent bg-transparent text-paper"
              : "border-b border-rule bg-paper text-ink",
        )}
      >
        {darkChrome && (
          <div
            aria-hidden
            className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[calc(var(--header-h)+2.5rem)] bg-gradient-to-b from-carbon/70 to-transparent"
          />
        )}
        <div className="container-wide relative flex h-[var(--header-h)] items-center justify-between gap-6">
          {/* Mobile menu button — left */}
          <button
            ref={mobileToggleRef}
            type="button"
            aria-label="Open menu"
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMobileOpen(true)}
            className={cn(
              "inline-flex h-10 w-10 items-center justify-center rounded border-2 lg:hidden",
              darkChrome ? "border-paper/70 text-paper" : "border-ink/25 text-ink",
            )}
          >
            <Menu size={20} aria-hidden />
          </button>

          <Link
            href="/"
            className="inline-flex items-center absolute left-1/2 -translate-x-1/2 lg:static lg:left-auto lg:translate-x-0"
            aria-label="Joinery.ae — home"
          >
            <Image
              src="/joinery-logo.webp"
              alt="Joinery.ae"
              width={200}
              height={80}
              priority
              className={cn(
                "h-20 w-auto transition-[filter] duration-base lg:h-[4.5rem]",
                darkChrome && "brightness-0 invert",
              )}
            />
          </Link>

          {/* Matches halo-ae-next's `.main-menu ul li a`: the display face at
              --text-small, weight 400, uppercase, no extra tracking. */}
          <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary">
            {menuList.map((menu) => (
              <NavigationMenu
                key={menu.id}
                menu={menu}
                pathname={pathname}
                open={desktopMenu === menu.id}
                onOpenChange={changeDesktopMenu}
              />
            ))}
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive(item.href) ? "page" : undefined}
                className={cn(
                  "whitespace-nowrap font-display text-sm font-normal uppercase tracking-normal transition-colors hover:text-accent",
                  isActive(item.href) && "text-accent",
                )}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href={`tel:${SITE.phoneE164}`}
              className={cn(
                "hidden items-center gap-2 font-display text-sm font-normal uppercase tracking-normal transition-colors hover:text-accent md:inline-flex",
              )}
            >
              <Phone size={15} aria-hidden />
              <span className="hidden xl:inline">{SITE.phone}</span>
            </a>
            <a
              href={SITE.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                "hidden rounded-xs px-5 py-2.5 font-display text-sm font-normal uppercase tracking-normal transition-colors md:inline-flex",
                darkChrome
                  ? "bg-paper text-ink hover:bg-accent hover:text-paper"
                  : "bg-accent text-paper hover:bg-accent-deep",
              )}
            >
              Start a Project
            </a>
            {/* Mobile call icon — right */}
            <a
              href={`tel:${SITE.phoneE164}`}
              aria-label={`Call ${SITE.phone}`}
              className={cn(
                "inline-flex h-10 w-10 items-center justify-center rounded border-2 md:hidden",
                darkChrome ? "border-paper/70 text-paper" : "border-ink/25 text-ink",
              )}
            >
              <Phone size={20} aria-hidden />
            </a>
          </div>
        </div>
      </header>

      {/* Mobile drawer */}
      <div
        className={cn("fixed inset-0 z-50 lg:hidden", mobileOpen ? "visible" : "invisible")}
        aria-hidden={!mobileOpen}
        data-lenis-prevent
      >
        <div
          onClick={() => setMobileOpen(false)}
          className={cn(
            "absolute inset-0 bg-carbon/50 transition-opacity duration-base",
            mobileOpen ? "opacity-100" : "opacity-0",
          )}
        />
        <aside
          ref={mobilePanelRef}
          id="mobile-navigation"
          role="dialog"
          aria-modal="true"
          aria-label="Navigation"
          className={cn(
            "absolute left-0 top-0 flex h-full w-[min(420px,92vw)] flex-col overflow-y-auto bg-paper px-6 py-5 shadow-xl transition-transform duration-base ease-out-soft",
            mobileOpen ? "translate-x-0" : "-translate-x-full",
          )}
        >
          <div className="flex items-center justify-between">
            <Image src="/joinery-logo.webp" alt="Joinery.ae" width={200} height={80} className="h-20 w-auto" />
            <button
              type="button"
              aria-label="Close menu"
              onClick={() => setMobileOpen(false)}
              className="inline-flex h-10 w-10 items-center justify-center rounded border-2 border-ink/25"
            >
              <X size={20} aria-hidden />
            </button>
          </div>

          {/* Link sizing matches halo-ae-next's .mobile-sidebar-menu, which
              runs both link levels at --text-small (14 -> 15px). */}
          <nav className="mt-10 grid gap-1" aria-label="Mobile">
            {menuList.map((menu) => {
              const expanded = mobileMenu === menu.id;
              return (
                <div key={menu.id} className="border-b border-rule/60">
                  <div className="flex items-center justify-between">
                    <Link
                      href={menu.href}
                      prefetch={mobilePrefetch}
                      onClick={() => setMobileOpen(false)}
                      aria-current={pathname === menu.href ? "page" : undefined}
                      className={cn("py-3 font-display text-sm uppercase hover:text-accent", isMenuSection(pathname, menu.href) && "text-accent")}
                    >
                      {menu.label}
                    </Link>
                    <button
                      type="button"
                      aria-label={`${expanded ? "Hide" : "Show"} ${menu.label.toLowerCase()}`}
                      aria-expanded={expanded}
                      aria-controls={`mobile-${menu.id}`}
                      onClick={() => setMobileMenu(expanded ? null : menu.id)}
                      className="grid h-11 w-11 place-items-center"
                    >
                      <ChevronDown size={17} aria-hidden className={cn("transition-transform duration-base motion-reduce:transition-none", expanded && "rotate-180")} />
                    </button>
                  </div>
                  <ul id={`mobile-${menu.id}`} className={cn("grid-cols-2 gap-x-4 pb-4", expanded ? "grid" : "hidden")}>
                    {menu.items.map((item) => (
                      <li key={item.href}>
                        <Link
                          href={item.href}
                          prefetch={expanded ? mobilePrefetch : false}
                          onClick={() => setMobileOpen(false)}
                          aria-current={pathname === item.href ? "page" : undefined}
                          className={cn("flex min-h-11 items-center border-l border-rule py-2 pl-3 text-sm hover:text-accent", isMenuSection(pathname, item.href) && "border-accent text-accent-deep")}
                        >
                          {item.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                prefetch={mobilePrefetch}
                onClick={() => setMobileOpen(false)}
                aria-current={isActive(item.href) ? "page" : undefined}
                className={cn(
                  "border-b border-rule/60 py-3 font-display text-sm font-normal uppercase transition-colors hover:text-accent",
                  isActive(item.href) && "text-accent",
                )}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="mt-auto grid gap-2 pt-8">
            <a
              href={SITE.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary justify-center"
            >
              Start a Project
            </a>
            <a href={`tel:${SITE.phoneE164}`} className="mt-2 text-center text-sm text-ink-mute">
              Or call {SITE.phone}
            </a>
          </div>
        </aside>
      </div>
    </>
  );
}
