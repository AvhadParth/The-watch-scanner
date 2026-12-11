"use client";

import { ShopifyImage } from "@/components/ui/ShopifyImage";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { CurrencySwitch } from "./CurrencySwitch";
import { Heart, Menu, Search, ShoppingBag, User, X, ChevronRight, ChevronLeft } from "lucide-react";
import { useCart, useUI, useWishlist } from "@/store";
import { Logo } from "../ui/Logo";
import { StarMark, WhatsAppIcon } from "../ui/icons";
import { site, whatsappLink } from "@/lib/site";
import type { ProductSummary } from "@/lib/types";
import { useDialog } from "../ui/useDialog";
import { Price } from "../commerce/Price";
import { PrefsSelect } from "./PrefsSelect";

export interface NavData {
  collections: { handle: string; title: string; count: number }[];
  priceRanges: { key: string; label: string }[];
  popularModels: { label: string; q: string }[];
  signatureBrands: { handle: string; title: string; count: number }[];
  officialBrands: { handle: string; title: string }[];
  allBrands: { handle: string; title: string; officialRetailer: boolean }[];
  featured: ProductSummary[];
  total: number;
}

type MenuKey = "watches" | "brands" | null;

const SIMPLE_LINKS = [
  { href: "/sell-your-watch", label: "Sell & Trade" },
  { href: "/services", label: "Services" },
  { href: "/visit-us", label: "Visit us" },
];

export function Header({ nav }: { nav: NavData }) {
  const pathname = usePathname();
  const [menu, setMenu] = useState<MenuKey>(null);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [onDark, setOnDark] = useState(false);
  const hoverTimer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const headerRef = useRef<HTMLElement>(null);
  const openSearch = useUI((s) => s.openSearch);
  const openCart = useUI((s) => s.openCart);
  const bagCount = useCart((s) => s.lines.reduce((n, l) => n + l.quantity, 0));
  const wishCount = useWishlist((s) => s.items.length);

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      // A page can ask for the solid header from the top (e.g. a split hero, half dark and half light).
      setScrolled(y > 24 || Boolean(document.querySelector("[data-header-theme='solid']")));
      // Light-on-dark whenever a dark section sits under the header bar.
      const under = [...document.querySelectorAll<HTMLElement>("[data-header-theme='dark']")].some((el) => {
        const r = el.getBoundingClientRect();
        return r.top <= 36 && r.bottom > 36;
      });
      setOnDark(under);
      setHidden(y > 480 && y > last + 4);
      if (y < last - 4) setHidden(false);
      last = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  // Close menus when the route changes (adjusting state during render, not in an effect).
  const [menuPath, setMenuPath] = useState(pathname);
  if (menuPath !== pathname) {
    setMenuPath(pathname);
    setMenu(null);
    setMobileOpen(false);
  }

  useEffect(() => {
    if (!menu) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenu(null);
    const onDown = (e: PointerEvent) => {
      if (!headerRef.current?.contains(e.target as Node)) setMenu(null);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onDown);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onDown);
    };
  }, [menu]);

  const hoverOpen = (key: MenuKey) => (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    clearTimeout(hoverTimer.current);
    hoverTimer.current = setTimeout(() => setMenu(key), menu ? 0 : 120);
  };
  const hoverClose = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    clearTimeout(hoverTimer.current);
    hoverTimer.current = setTimeout(() => setMenu(null), 220);
  };

  const solid = scrolled || menu !== null;
  const light = onDark && menu === null;

  return (
    <>
      <a href="#main" className="sr-only z-[70] rounded bg-navy px-4 py-2 text-ivory focus:not-sr-only focus:fixed focus:left-4 focus:top-4">
        Skip to content
      </a>
      <header
        ref={headerRef}
        className="site-header fixed inset-x-0 top-0 z-50"
        data-scrolled={solid}
        data-hidden={hidden && !menu}
        data-light={light}
        onPointerLeave={hoverClose}
      >
        <div className="shell flex h-[var(--header-h)] items-center gap-6 lg:gap-10">
          <Link href="/" className="block w-[8.5rem] flex-none sm:w-[9.5rem]" aria-label="The Watch Scanner, home">
            <Logo priority onDark={light} />
          </Link>

          <nav aria-label="Main" className="hidden flex-1 lg:block">
            <ul className="flex items-center gap-1 text-[0.8125rem] font-medium tracking-[0.02em]">
              {(["watches", "brands"] as const).map((key) => (
                <li key={key} onPointerEnter={hoverOpen(key)}>
                  <button
                    type="button"
                    className={`relative rounded-full px-3.5 py-2 transition-colors hover:bg-navy/5 ${menu === key ? "bg-navy/5" : ""}`}
                    aria-expanded={menu === key}
                    aria-controls={`mega-${key}`}
                    onClick={() => setMenu(menu === key ? null : key)}
                  >
                    {key === "watches" ? "Watches" : "Brands"}
                  </button>
                </li>
              ))}
              {SIMPLE_LINKS.map((l) => (
                <li key={l.href} onPointerEnter={hoverClose}>
                  <Link
                    href={l.href}
                    className="rounded-full px-3.5 py-2 transition-colors hover:bg-navy/5"
                    aria-current={pathname.startsWith(l.href) ? "page" : undefined}
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="ml-auto flex items-center gap-0.5 lg:ml-0">
            <CurrencySwitch className="mr-1" />
            <button
              type="button"
              onClick={openSearch}
              className="hidden h-10 items-center gap-3 rounded-full border border-navy/15 pl-3.5 pr-2 text-[0.8125rem] text-ink-soft transition-colors hover:border-navy/40 xl:inline-flex"
            >
              <Search className="size-4" strokeWidth={1.5} aria-hidden="true" />
              <span>Search {nav.total} watches</span>
              <kbd className="spec rounded-full bg-navy/5 px-2 py-0.5 text-ink-faint">/</kbd>
            </button>
            <button type="button" onClick={openSearch} className="icon-btn xl:hidden" aria-label="Search">
              <Search className="size-[1.15rem]" strokeWidth={1.5} />
            </button>
            <Link href="/account" className="icon-btn max-sm:hidden" aria-label="Account">
              <User className="size-[1.15rem]" strokeWidth={1.5} />
            </Link>
            <Link href="/wishlist" className="icon-btn relative max-sm:hidden" aria-label={`Wishlist, ${wishCount} saved`}>
              <Heart className="size-[1.15rem]" strokeWidth={1.5} />
              {wishCount > 0 && <Badge n={wishCount} />}
            </Link>
            <button type="button" onClick={openCart} className="icon-btn relative" aria-label={`Bag, ${bagCount} items`}>
              <ShoppingBag className="size-[1.15rem]" strokeWidth={1.5} />
              {bagCount > 0 && <Badge n={bagCount} />}
            </button>
            <button type="button" onClick={() => setMobileOpen(true)} className="icon-btn lg:hidden" aria-label="Open menu" aria-haspopup="dialog">
              <Menu className="size-5" strokeWidth={1.4} />
            </button>
          </div>
        </div>

        <WatchesMega nav={nav} open={menu === "watches"} onPointerEnter={hoverOpen("watches")} close={() => setMenu(null)} />
        <BrandsMega nav={nav} open={menu === "brands"} onPointerEnter={hoverOpen("brands")} close={() => setMenu(null)} />
      </header>
      <MobileMenu nav={nav} open={mobileOpen} onClose={() => setMobileOpen(false)} />
    </>
  );
}

function Badge({ n }: { n: number }) {
  return (
    <span className="tnum absolute right-1 top-1 grid min-w-4 place-items-center rounded-full bg-navy px-1 text-[0.625rem] font-semibold leading-4 text-ivory" aria-hidden="true">
      {n}
    </span>
  );
}

/* ------------------------------------------------------------------ */

interface MegaProps {
  nav: NavData;
  open: boolean;
  onPointerEnter: (e: React.PointerEvent) => void;
  close: () => void;
}

function MegaShell({ id, label, open, onPointerEnter, children }: { id: string; label: string; open: boolean; onPointerEnter: (e: React.PointerEvent) => void; children: React.ReactNode }) {
  return (
    <div
      id={id}
      role="region"
      aria-label={label}
      className="mega absolute inset-x-0 top-full hidden border-t border-stone bg-ivory shadow-[0_40px_60px_-40px_rgb(0_16_48/0.35)] lg:block"
      data-open={open}
      onPointerEnter={onPointerEnter}
      inert={!open}
    >
      <div className="shell py-10">{children}</div>
    </div>
  );
}

function WatchesMega({ nav, open, onPointerEnter, close }: MegaProps) {
  const shop = nav.collections.filter((c) => !["men", "women"].includes(c.handle));
  const forWho = nav.collections.filter((c) => ["men", "women"].includes(c.handle));
  return (
    <MegaShell id="mega-watches" label="Watches" open={open} onPointerEnter={onPointerEnter}>
      <div className="grid-12 gap-y-8">
        <div className="col-span-4">
          <h2 className="spec mb-4 text-ink-faint">Shop</h2>
          <ul className="space-y-1">
            {shop.map((c) => (
              <li key={c.handle}>
                <Link href={`/collections/${c.handle}`} onClick={close} className="group flex items-baseline gap-3 py-0.5">
                  <span className="heading text-[1.65rem] transition-transform duration-300 group-hover:translate-x-1">{c.title}</span>
                  <span className="spec text-ink-faint">{c.count}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="col-span-2">
          <h2 className="spec mb-4 text-ink-faint">For</h2>
          <ul className="space-y-2 text-sm">
            {forWho.map((c) => (
              <li key={c.handle}>
                <Link href={`/collections/${c.handle}`} onClick={close} className="hover:underline">
                  {c.title}
                </Link>
              </li>
            ))}
          </ul>
          <h2 className="spec mb-4 mt-8 text-ink-faint">By price</h2>
          <ul className="space-y-2 text-sm">
            {nav.priceRanges.map((p) => (
              <li key={p.key}>
                <Link href={`/collections/shop-all?price=${encodeURIComponent(p.key)}`} onClick={close} className="tnum hover:underline">
                  {p.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="col-span-2">
          <h2 className="spec mb-4 text-ink-faint">Popular models</h2>
          <ul className="space-y-2 text-sm">
            {nav.popularModels.map((m) => (
              <li key={m.q}>
                <Link href={`/search?q=${encodeURIComponent(m.q)}`} onClick={close} className="hover:underline">
                  {m.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="col-span-4">
          <h2 className="spec mb-4 text-ink-faint">Just in</h2>
          <ul className="grid grid-cols-2 gap-5">
            {nav.featured.slice(0, 2).map((p) => (
              <li key={p.handle}>
                <Link href={`/products/${p.handle}`} onClick={close} className="group block">
                  <span className="aperture block overflow-hidden bg-mist">
                    {p.image && (
                      <ShopifyImage
                                                src={p.image.src}
                        alt=""
                        fill
                        sizes="12rem"
                        fetchPriority="low"
                        className="watch-fit object-contain p-5 transition-transform duration-700 group-hover:scale-105"
                      />
                    )}
                  </span>
                  <span className="spec mt-3 block text-ink-soft">{p.brand}</span>
                  <span className="block text-sm font-medium leading-snug">{p.title}</span>
                  <span className="spec block pt-1">
                    <Price aed={p.price} />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </MegaShell>
  );
}

function BrandsMega({ nav, open, onPointerEnter, close }: MegaProps) {
  return (
    <MegaShell id="mega-brands" label="Brands" open={open} onPointerEnter={onPointerEnter}>
      <div className="grid-12 gap-y-8">
        <div className="col-span-4">
          <h2 className="spec mb-4 text-ink-faint">Most requested</h2>
          <ul className="space-y-1">
            {nav.signatureBrands.map((b) => (
              <li key={b.handle}>
                <Link href={`/collections/${b.handle}`} onClick={close} className="group flex items-baseline gap-3 py-0.5">
                  <span className="heading text-[1.65rem] transition-transform duration-300 group-hover:translate-x-1">{b.title}</span>
                  <span className="spec text-ink-faint">{b.count}</span>
                </Link>
              </li>
            ))}
          </ul>
          <h2 className="spec mb-3 mt-8 flex items-center gap-1.5 text-ink-faint">
            <StarMark className="size-2.5 text-[#8a7650]" /> Official UAE retailer
          </h2>
          <ul className="flex flex-wrap gap-2">
            {nav.officialBrands.map((b) => (
              <li key={b.handle}>
                <Link href={`/collections/${b.handle}`} onClick={close} className="inline-block rounded-full border border-stone px-3.5 py-1.5 text-sm hover:border-navy">
                  {b.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="col-span-8 border-l border-stone pl-[var(--gutter)]">
          <div className="mb-4 flex items-baseline justify-between">
            <h2 className="spec text-ink-faint">All brands, A to Z</h2>
            <Link href="/brands" onClick={close} className="spec link-line">
              Browse the brand index
            </Link>
          </div>
          <ul className="columns-4 gap-6 text-sm">
            {nav.allBrands.map((b) => (
              <li key={b.handle} className="break-inside-avoid py-1">
                <Link href={`/collections/${b.handle}`} onClick={close} className="hover:underline">
                  {b.title}
                </Link>
                {b.officialRetailer && <StarMark className="ml-1 inline size-2 text-[#8a7650]" />}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </MegaShell>
  );
}

/* ------------------------------------------------------------------ */

function MenuRow({ href, children, onClick, onNavigate }: { href?: string; children: React.ReactNode; onClick?: () => void; onNavigate: () => void }) {
  return href ? (
    <Link href={href} onClick={onNavigate} className="flex items-center justify-between border-b border-stone py-4">
      {children}
    </Link>
  ) : (
    <button type="button" onClick={onClick} className="flex w-full items-center justify-between border-b border-stone py-4 text-left">
      {children}
    </button>
  );
}

function MobileMenu({ nav, open, onClose }: { nav: NavData; open: boolean; onClose: () => void }) {
  const cb = useCallback(() => onClose(), [onClose]);
  const ref = useDialog<HTMLDialogElement>(open, cb);
  const [panel, setPanel] = useState<"root" | "watches" | "brands">("root");
  // Reopening the menu starts at the top level.
  const [wasOpen, setWasOpen] = useState(open);
  if (wasOpen !== open) {
    setWasOpen(open);
    if (!open) setPanel("root");
  }

  return (
    <dialog ref={ref} className="drawer drawer-left w-full!" aria-label="Menu">
      <div className="flex h-full flex-col">
        <div className="flex items-center justify-between px-5 py-4">
          <Link href="/" onClick={onClose} className="block w-[8.5rem]" aria-label="The Watch Scanner, home">
            <Logo />
          </Link>
          <button type="button" onClick={onClose} className="icon-btn" aria-label="Close menu">
            <X className="size-5" strokeWidth={1.4} />
          </button>
        </div>
        <div className="relative flex-1 overflow-hidden">
          <div
            className="absolute inset-0 flex w-[300%] transition-transform duration-500 ease-[var(--ease-out-quint)]"
            style={{ transform: `translateX(${panel === "root" ? 0 : panel === "watches" ? "-33.333%" : "-66.666%"})` }}
          >
            <div className="w-1/3 overflow-y-auto px-5 pb-10" inert={panel !== "root"}>
              <nav aria-label="Mobile">
                <MenuRow onNavigate={onClose} onClick={() => setPanel("watches")}>
                  <span className="heading text-3xl">Watches</span>
                  <ChevronRight className="size-5" strokeWidth={1.3} />
                </MenuRow>
                <MenuRow onNavigate={onClose} onClick={() => setPanel("brands")}>
                  <span className="heading text-3xl">Brands</span>
                  <ChevronRight className="size-5" strokeWidth={1.3} />
                </MenuRow>
                {SIMPLE_LINKS.map((l) => (
                  <MenuRow onNavigate={onClose} key={l.href} href={l.href}>
                    <span className="heading text-3xl">{l.label}</span>
                  </MenuRow>
                ))}
                <MenuRow onNavigate={onClose} href="/journal">
                  <span className="heading text-3xl">Journal</span>
                </MenuRow>
              </nav>
              <div className="mt-8 grid grid-cols-2 gap-3 text-sm">
                <Link href="/account" onClick={onClose} className="btn btn-outline btn-sm">
                  <User className="size-4" strokeWidth={1.5} /> Account
                </Link>
                <Link href="/wishlist" onClick={onClose} className="btn btn-outline btn-sm">
                  <Heart className="size-4" strokeWidth={1.5} /> Wishlist
                </Link>
              </div>
              <a href={whatsappLink("Hello, I have a question.")} target="_blank" rel="noopener" className="btn btn-primary mt-3 w-full">
                <WhatsAppIcon /> WhatsApp an advisor
              </a>
              <div className="mt-8 space-y-1 text-sm text-ink-soft">
                <p>{site.address.line1}</p>
                {site.hours.map((h) => (
                  <p key={h.short} className="tnum">
                    {h.short} {h.time}
                  </p>
                ))}
              </div>
              <div className="mt-6">
                <PrefsSelect />
              </div>
            </div>

            <div className="w-1/3 overflow-y-auto px-5 pb-10" inert={panel !== "watches"}>
              <button type="button" onClick={() => setPanel("root")} className="spec mb-2 inline-flex items-center gap-1 py-3 text-ink-soft">
                <ChevronLeft className="size-4" /> Back
              </button>
              <h2 className="heading mb-4 text-4xl">Watches</h2>
              {nav.collections.map((c) => (
                <MenuRow onNavigate={onClose} key={c.handle} href={`/collections/${c.handle}`}>
                  <span className="text-lg">{c.title}</span>
                  <span className="spec text-ink-faint">{c.count}</span>
                </MenuRow>
              ))}
              <h3 className="spec mb-2 mt-8 text-ink-faint">By price</h3>
              {nav.priceRanges.map((p) => (
                <MenuRow onNavigate={onClose} key={p.key} href={`/collections/shop-all?price=${encodeURIComponent(p.key)}`}>
                  <span className="tnum">{p.label}</span>
                </MenuRow>
              ))}
              <h3 className="spec mb-2 mt-8 text-ink-faint">Popular models</h3>
              {nav.popularModels.map((m) => (
                <MenuRow onNavigate={onClose} key={m.q} href={`/search?q=${encodeURIComponent(m.q)}`}>
                  <span>{m.label}</span>
                </MenuRow>
              ))}
            </div>

            <div className="w-1/3 overflow-y-auto px-5 pb-10" inert={panel !== "brands"}>
              <button type="button" onClick={() => setPanel("root")} className="spec mb-2 inline-flex items-center gap-1 py-3 text-ink-soft">
                <ChevronLeft className="size-4" /> Back
              </button>
              <h2 className="heading mb-4 text-4xl">Brands</h2>
              {nav.allBrands.map((b) => (
                <MenuRow onNavigate={onClose} key={b.handle} href={`/collections/${b.handle}`}>
                  <span>
                    {b.title}
                    {b.officialRetailer && <StarMark className="ml-1.5 inline size-2.5 text-[#8a7650]" />}
                  </span>
                </MenuRow>
              ))}
            </div>
          </div>
        </div>
      </div>
    </dialog>
  );
}
