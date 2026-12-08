"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ChevronDown, Menu, X } from "lucide-react";
import { Logo } from "./Logo";
import { nav } from "@/content/site";

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [menu, setMenu] = useState<string | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const [prevPath, setPrevPath] = useState(pathname);
  if (prevPath !== pathname) {
    setPrevPath(pathname);
    setOpen(false);
    setMenu(null);
  }

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled ? "bg-tn-navy/85 shadow-[0_10px_40px_-20px_rgba(0,0,0,0.6)] backdrop-blur-xl" : "bg-transparent"
      }`}
    >
      <div className="container-tn flex h-18 items-center justify-between gap-6 py-3">
        <Logo variant="dark" className="h-9 w-auto sm:h-10" />

        <nav aria-label="Navigation principale" className="hidden xl:block">
          <ul className="flex items-center gap-1">
            {nav.map((item) =>
              "items" in item ? (
                <li
                  key={item.label}
                  className="relative"
                  onMouseEnter={() => setMenu(item.label)}
                  onMouseLeave={() => setMenu(null)}
                >
                  <button
                    type="button"
                    aria-expanded={menu === item.label}
                    onClick={() => setMenu(menu === item.label ? null : item.label)}
                    className="flex items-center gap-1 whitespace-nowrap rounded-full px-3 py-2 text-sm font-medium text-white/80 transition hover:text-white"
                  >
                    {item.label}
                    <ChevronDown className={`size-4 transition ${menu === item.label ? "rotate-180" : ""}`} aria-hidden />
                  </button>
                  <AnimatePresence>
                    {menu === item.label && (
                      <motion.div
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 8 }}
                        transition={{ duration: 0.18 }}
                        className="absolute left-1/2 top-full w-[22rem] -translate-x-1/2 pt-3"
                      >
                        <ul className="rounded-2xl bg-tn-navy-2/95 p-2 shadow-2xl ring-1 ring-white/10 backdrop-blur-xl">
                          {item.items.map((sub) => (
                            <li key={sub.href}>
                              <Link
                                href={sub.href}
                                className="group block rounded-xl px-4 py-3 transition hover:bg-white/5"
                              >
                                <span className="flex items-center gap-2 text-sm font-semibold text-white">
                                  <span className="size-1.5 rounded-full bg-tn-gradient" aria-hidden />
                                  {sub.label}
                                </span>
                                <span className="mt-0.5 block pl-3.5 text-xs text-white/55">{sub.desc}</span>
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </li>
              ) : (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={`whitespace-nowrap rounded-full px-3 py-2 text-sm font-medium transition ${
                      pathname === item.href ? "text-tn-yellow" : "text-white/80 hover:text-white"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              ),
            )}
          </ul>
        </nav>

        <div className="hidden shrink-0 items-center gap-2 xl:flex">
          <Link
            href="/compte"
            className="whitespace-nowrap rounded-full px-4 py-2 text-sm font-semibold text-white ring-1 ring-white/20 transition hover:bg-white/10"
          >
            Mon compte
          </Link>
          <Link
            href="/reserver"
            className="whitespace-nowrap rounded-full bg-tn-yellow px-5 py-2 text-sm font-semibold text-tn-navy transition hover:bg-[#ffc933]"
          >
            Réserver
          </Link>
        </div>

        <button
          type="button"
          className="grid size-11 place-items-center rounded-full text-white ring-1 ring-white/15 xl:hidden"
          aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "100dvh" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-y-auto bg-tn-navy xl:hidden"
          >
            <nav aria-label="Navigation mobile" className="container-tn pb-32 pt-4">
              {nav.map((item) =>
                "items" in item ? (
                  <div key={item.label} className="border-b border-white/10 py-4">
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-tn-yellow">{item.label}</p>
                    <ul className="mt-3 space-y-1">
                      {item.items.map((sub) => (
                        <li key={sub.href}>
                          <Link href={sub.href} className="block py-2 text-lg font-semibold text-white">
                            {sub.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="block border-b border-white/10 py-4 text-lg font-semibold text-white"
                  >
                    {item.label}
                  </Link>
                ),
              )}
              <div className="mt-8 grid gap-3">
                <Link href="/reserver" className="rounded-full bg-tn-yellow py-3.5 text-center font-semibold text-tn-navy">
                  Réserver une session
                </Link>
                <Link href="/compte" className="rounded-full py-3.5 text-center font-semibold text-white ring-1 ring-white/20">
                  Mon compte
                </Link>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
