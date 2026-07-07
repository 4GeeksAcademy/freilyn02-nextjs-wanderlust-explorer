"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { useFavorites } from "../context/FavoritesContext";

type NavItem = {
  href: string;
  label: string;
};

const navItems: NavItem[] = [
  { href: "/", label: "Home" },
  { href: "/experiences", label: "Explorador" },
  { href: "/favorites", label: "Favoritos" },
  { href: "/profile", label: "Perfil" },
];

export default function Navbar() {
  const pathname = usePathname();
  const { favoritesCount } = useFavorites();

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <nav className="w-full border-b border-black/10 bg-white/80 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="text-lg font-semibold tracking-tight text-slate-900"
        >
          Wanderlust Explorer
        </Link>

        <ul className="flex items-center gap-2 sm:gap-4">
          {navItems.map((item) => {
            const active = isActive(item.href);

            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  prefetch={item.href === "/" || item.href === "/favorites"}
                  className={[
                    "relative inline-flex items-center gap-2 rounded-md px-2 py-1 text-sm font-medium transition-colors sm:px-3",
                    active
                      ? "text-slate-900"
                      : "text-slate-500 hover:text-slate-800",
                  ].join(" ")}
                  aria-current={active ? "page" : undefined}
                >
                  {item.label}
                  {item.href === "/favorites" ? (
                    <span className="inline-flex min-w-5 items-center justify-center rounded-full bg-slate-100 px-1.5 py-0.5 text-xs font-semibold text-slate-700">
                      {favoritesCount}
                    </span>
                  ) : null}
                  <span
                    className={[
                      "absolute inset-x-2 -bottom-0.5 h-0.5 rounded-full transition-opacity sm:inset-x-3",
                      active ? "bg-slate-900 opacity-100" : "opacity-0",
                    ].join(" ")}
                  />
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </nav>
  );
}
