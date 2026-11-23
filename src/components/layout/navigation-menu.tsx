"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, ChevronDown } from "lucide-react";
import type { ProjectPhoto } from "@/data/projects";
import { ProjectImage } from "@/components/projects/project-image";
import { SmartImage } from "@/components/ui/smart-image";
import { cn } from "@/lib/cn";

export type NavigationMenuId = "services" | "portfolio";

type NavigationItem = {
  href: string;
  label: string;
  description: string;
  image: ProjectPhoto | { folder: string; base: string; alt: string };
  preview?: {
    href: string;
    title: string;
    description: string;
    label: string;
    action: string;
  };
};

export type NavigationMenuConfig = {
  id: NavigationMenuId;
  href: string;
  label: string;
  items: NavigationItem[];
  groups: { label: string; links: string[] }[];
  masthead?: [string, string];
  numbered?: boolean;
  overviewLabel: string;
};

export function isMenuSection(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function NavigationMenu({ menu, pathname, open, onOpenChange }: {
  menu: NavigationMenuConfig;
  pathname: string;
  open: boolean;
  onOpenChange: (id: NavigationMenuId, open: boolean) => void;
}) {
  const { id, href, label, items, groups, masthead, numbered, overviewLabel } = menu;
  const portfolio = id === "portfolio";
  const trigger = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const focusFirst = useRef(false);
  const [activeHref, setActiveHref] = useState(groups[0].links[0]);
  const [visited, setVisited] = useState(false);
  const active = items.find((item) => item.href === activeHref) ?? items[0];
  const prefetch = open ? undefined : false;
  const triggerId = `${id}-menu-trigger`;
  const panelId = `${id}-mega-menu`;

  const cancelClose = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    closeTimer.current = null;
  };

  const show = () => {
    cancelClose();
    if (!open) {
      setActiveHref(items.find((item) => isMenuSection(pathname, item.href))?.href ?? groups[0].links[0]);
    }
    setVisited(true);
    onOpenChange(id, true);
  };

  const close = () => {
    cancelClose();
    onOpenChange(id, false);
  };

  useEffect(() => () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
  }, []);

  useEffect(() => {
    if (!open) return;

    // Let the disclosure's visibility and inert attributes settle before focus.
    const timer = focusFirst.current ? setTimeout(() => {
      focusFirst.current = false;
      panel.current?.querySelector<HTMLAnchorElement>("a[data-navigation-link]")?.focus();
    }, 50) : undefined;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      event.preventDefault();
      onOpenChange(id, false);
      trigger.current?.focus();
    };
    document.addEventListener("keydown", onKey);
    return () => {
      clearTimeout(timer);
      focusFirst.current = false;
      document.removeEventListener("keydown", onKey);
    };
  }, [id, open, onOpenChange]);

  const preview = active.preview;
  const tileTitle = preview?.title ?? active.label;
  const image = active.image;

  return (
    <div
      onPointerEnter={cancelClose}
      onPointerLeave={(event) => {
        if (event.pointerType !== "mouse" || !open) return;
        cancelClose();
        closeTimer.current = setTimeout(() => onOpenChange(id, false), 170);
      }}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) close();
      }}
    >
      <button
        ref={trigger}
        id={triggerId}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onPointerEnter={(event) => {
          if (event.pointerType === "mouse") show();
        }}
        onClick={(event) => {
          if (open && (event.nativeEvent as PointerEvent).pointerType !== "mouse") close();
          else show();
        }}
        onKeyDown={(event) => {
          if (event.key !== "ArrowDown") return;
          event.preventDefault();
          if (open) panel.current?.querySelector<HTMLAnchorElement>("a[data-navigation-link]")?.focus();
          else {
            focusFirst.current = true;
            show();
          }
        }}
        className={cn(
          "flex items-center gap-1.5 whitespace-nowrap py-3 font-display text-sm font-normal uppercase tracking-normal transition-colors hover:text-accent",
          (open || isMenuSection(pathname, href)) && "text-accent",
        )}
      >
        {label}
        <ChevronDown size={14} aria-hidden className={cn("transition-transform duration-base motion-reduce:transition-none", open && "rotate-180")} />
      </button>

      <div
        ref={panel}
        id={panelId}
        role="group"
        aria-labelledby={triggerId}
        aria-hidden={!open}
        inert={!open ? true : undefined}
        data-lenis-prevent
        className={cn(
          "absolute right-[var(--space-gutter)] top-full pt-2 text-ink transition-[opacity,visibility] duration-fast motion-reduce:transition-none",
          portfolio ? "w-[min(61rem,calc(100vw-2*var(--space-gutter)))]" : "w-[min(70rem,calc(100vw-2*var(--space-gutter)))]",
          open ? "visible opacity-100" : "pointer-events-none invisible opacity-0",
        )}
      >
        <div className="max-h-[calc(100dvh-var(--header-h)-1rem)] overflow-y-auto border border-rule border-t-2 border-t-accent bg-paper shadow-[0_24px_60px_-20px_rgba(22,16,11,0.4)]">
          {masthead && (
            <div className="flex items-center justify-between border-b border-rule bg-paper-warm px-5 py-3 font-mono text-2xs uppercase tracking-[0.18em]">
              <span className="text-ink-mute">{masthead[0]}</span>
              <span className="text-accent-deep">{masthead[1]}</span>
            </div>
          )}

          <div className="grid grid-cols-[1fr_17rem] xl:grid-cols-[1fr_19rem]">
            <div className="grid grid-cols-2 gap-x-3 p-4">
              {groups.map((group, column) => (
                <div key={group.label} className="min-w-0">
                  <p className="px-3 pb-3 pt-2 font-mono text-2xs uppercase tracking-[0.14em] text-accent-deep">{group.label}</p>
                  <ul className={portfolio ? "divide-y divide-rule" : undefined}>
                    {group.links.map((itemHref, index) => {
                      const item = items.find((entry) => entry.href === itemHref);
                      if (!item) return null;
                      const isCurrent = isMenuSection(pathname, item.href);
                      return (
                        <li key={item.href}>
                          <Link
                            href={item.href}
                            prefetch={prefetch}
                            data-navigation-link
                            aria-current={pathname === item.href ? "page" : undefined}
                            onPointerEnter={() => setActiveHref(item.href)}
                            onFocus={() => setActiveHref(item.href)}
                            onClick={close}
                            className={cn(
                              "group relative flex gap-3 px-3 transition-colors duration-fast",
                              portfolio ? "min-h-[5.15rem] items-center py-3" : "py-2.5",
                              activeHref === item.href ? "bg-paper-warm" : "hover:bg-paper-warm/60",
                              isCurrent && "before:absolute before:inset-y-2 before:left-0 before:w-0.5 before:bg-accent",
                            )}
                          >
                            {numbered && <span className="pt-0.5 font-mono text-2xs text-ink-mute">{String(column * 6 + index + 1).padStart(2, "0")}</span>}
                            <span className="min-w-0">
                              <span className={cn("flex items-center gap-1.5 font-display text-base leading-snug", activeHref === item.href && "text-accent-deep")}>
                                {item.label}
                                {numbered && <ArrowRight size={13} aria-hidden className={cn("shrink-0 transition-opacity", activeHref === item.href ? "opacity-100" : "opacity-0")} />}
                              </span>
                              <span className="mt-0.5 block text-xs leading-snug text-ink-mute">{item.description}</span>
                            </span>
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              ))}
            </div>

            <Link
              href={preview?.href ?? active.href}
              prefetch={prefetch}
              onClick={close}
              className="group border-l border-rule bg-paper-warm/40 p-4"
              aria-label={preview ? `${preview.action}. ${tileTitle}` : `Explore ${active.label.toLowerCase()}`}
            >
              <div className="relative aspect-[4/3] overflow-hidden border border-rule bg-paper-warm [&>img]:h-full [&>img]:w-full [&>img]:object-cover">
                {visited && ("path" in image
                  ? <ProjectImage key={image.path} photo={image} sizes="288px" alt="" />
                  : <SmartImage key={active.href} {...image} loading="eager" ratio="4 / 3" sizes="320px" className="h-full w-full !rounded-none [&_img]:!opacity-100" />)}
                <span className="absolute left-0 top-0 bg-carbon/85 px-2 py-1 font-mono text-2xs uppercase tracking-[0.14em] text-accent-soft">{preview?.label ?? "Preview"}</span>
              </div>
              <p className="mt-4 font-display text-xl leading-tight">{tileTitle}</p>
              <p className="mt-2 text-sm text-ink-mute">{preview?.description ?? active.description}</p>
              <span className="mt-4 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-accent-deep group-hover:text-accent">
                {preview?.action ?? "Explore"} {numbered && <ArrowUpRight size={14} aria-hidden />}
              </span>
            </Link>
          </div>

          <div className="flex items-center justify-between gap-6 border-t border-rule px-5 py-4">
            <Link href={href} prefetch={prefetch} onClick={close} className="inline-flex items-center gap-2 font-display text-sm hover:text-accent-deep">{overviewLabel} {numbered && <ArrowRight size={15} aria-hidden />}</Link>
            <Link href="/contact" prefetch={prefetch} onClick={close} className="inline-flex items-center gap-2 font-mono text-2xs uppercase tracking-[0.12em] text-ink-mute hover:text-accent-deep">Discuss your project {numbered && <ArrowUpRight size={13} aria-hidden />}</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
