"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ChevronDown, Menu, X } from "@/components/icons";
import { Logo } from "./Logo";
import { SiteSearch } from "./SiteSearch";
import { nav } from "@/content/site";
import { cx } from "@/lib/cx";
import layout from "@/styles/layout.module.css";
import styles from "./Header.module.css";

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [menu, setMenu] = useState<string | null>(null);
  // Kept here, not in the field, so that it survives the mobile menu closing.
  const [searchQuery, setSearchQuery] = useState("");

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
    <header className={cx(styles.header, scrolled && styles.headerScrolled)}>
      <div className={cx(layout.container, styles.bar)}>
        <Logo variant="dark" className={styles.logo} />

        <nav aria-label="Navigation principale" className={styles.desktopNav}>
          <ul className={styles.navList}>
            {nav.map((item) =>
              "items" in item ? (
                <li
                  key={item.label}
                  className={styles.menuItem}
                  onMouseEnter={() => setMenu(item.label)}
                  onMouseLeave={() => setMenu(null)}
                >
                  <button
                    type="button"
                    aria-expanded={menu === item.label}
                    onClick={() => setMenu(menu === item.label ? null : item.label)}
                    className={styles.trigger}
                  >
                    {item.label}
                    <ChevronDown className={cx(styles.chevron, menu === item.label && styles.chevronOpen)} aria-hidden />
                  </button>
                  <AnimatePresence>
                    {menu === item.label && (
                      <motion.div
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 8 }}
                        transition={{ duration: 0.18 }}
                        className={styles.dropdown}
                      >
                        <ul className={styles.dropdownList}>
                          {item.items.map((sub) => {
                            const content = (
                              <>
                                <span className={styles.subLabel}>
                                  <span className={styles.subDot} aria-hidden />
                                  {sub.label}
                                </span>
                                <span className={styles.subDesc}>{sub.desc}</span>
                              </>
                            );
                            return (
                              <li key={sub.label}>
                                {sub.href ? (
                                  <Link href={sub.href} className={styles.subLink}>
                                    {content}
                                  </Link>
                                ) : (
                                  <span className={cx(styles.subLink, styles.inactive)}>{content}</span>
                                )}
                              </li>
                            );
                          })}
                        </ul>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </li>
              ) : (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={cx(styles.topLink, pathname === item.href && styles.topLinkActive)}
                  >
                    {item.label}
                  </Link>
                </li>
              ),
            )}
          </ul>
        </nav>

        <div className={styles.search}>
          <SiteSearch query={searchQuery} onQueryChange={setSearchQuery} shortcut />
        </div>

        <button
          type="button"
          className={styles.burger}
          aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open ? <X className={styles.burgerIcon} /> : <Menu className={styles.burgerIcon} />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "100dvh" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className={styles.mobilePanel}
          >
            <nav aria-label="Navigation mobile" className={cx(layout.container, styles.mobileNav)}>
              <SiteSearch query={searchQuery} onQueryChange={setSearchQuery} inline />
              {nav.map((item) =>
                "items" in item ? (
                  <div key={item.label} className={styles.group}>
                    <p className={styles.groupTitle}>{item.label}</p>
                    <ul className={styles.groupList}>
                      {item.items.map((sub) => (
                        <li key={sub.label}>
                          {sub.href ? (
                            <Link href={sub.href} className={styles.mobileLink}>
                              {sub.label}
                            </Link>
                          ) : (
                            <span className={cx(styles.mobileLink, styles.inactive)}>
                              {sub.label}
                              <span className={styles.mobileNote}>{sub.desc}</span>
                            </span>
                          )}
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={styles.mobileTopLink}
                  >
                    {item.label}
                  </Link>
                ),
              )}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
