"use client";
import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ChevronDown, Search, Sun, Moon, Phone, Mail, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { useTheme } from "next-themes";

const RED = "#8B1E23";
const GOLD = "#D4AF37";

const navLinks = [
  { href: "/", label: "Accueil" },
  {
    href: "/products",
    label: "Nos Produits",
    mega: true,
    submenu: [
      {
        category: "Farines",
        items: [
          { href: "/products/farine-patisserie-t45", label: "Farine T45 Pâtisserie" },
          { href: "/products/farine-boulangerie-t55", label: "Farine T55 Boulangerie" },
          { href: "/products/farine-complete-t110", label: "Farine Complète T110" },
          { href: "/products/farine-khobz", label: "Farine Khobz Traditionnel" },
        ],
      },
      {
        category: "Semoules",
        items: [
          { href: "/products/semoule-fine-extra", label: "Semoule Fine Extra" },
          { href: "/products/semoule-moyenne", label: "Semoule Moyenne" },
          { href: "/products/semoule-grosse", label: "Semoule Grosse" },
        ],
      },
      {
        category: "Spéciaux",
        items: [
          { href: "/products/farine-patisserie-orientale", label: "Pâtisserie Orientale" },
        ],
      },
    ],
  },
  {
    href: "/about",
    label: "Notre Histoire",
    submenu: [
      { href: "/about", label: "Qui sommes-nous" },
      { href: "/quality", label: "Notre Qualité" },
    ],
  },
  { href: "/blog", label: "Actualités" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const { theme, setTheme } = useTheme();
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileOpen(false);
    setActiveDropdown(null);
  }, [pathname]);

  const isHome = pathname === "/";
  const isTransparent = isHome && !isScrolled;

  return (
    <>
      {/* Main Navbar */}
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5, ease: [0.19, 1, 0.22, 1] }}
        className="fixed left-0 right-0 z-50 transition-all duration-500"
        style={{
          top: 0,
          background: isTransparent ? "linear-gradient(to bottom, rgba(0,0,0,0.55) 0%, transparent 100%)" : "rgba(255,255,255,0.96)",
          backdropFilter: isTransparent ? "none" : "blur(16px)",
          borderBottom: isTransparent ? "none" : "1px solid rgba(240,234,214,0.6)",
          boxShadow: isTransparent ? "none" : "0 2px 20px rgba(0,0,0,0.06)",
        }}
      >
        <div className="container-custom">
          <div className="flex items-center justify-between h-20 lg:h-24">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-3 flex-shrink-0">
              <div className="relative w-12 h-12 flex-shrink-0">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/logo-chellah.svg"
                  alt="Chellah – Moulin Ain Atiq"
                  width={48}
                  height={48}
                  className="w-12 h-12 object-contain drop-shadow-md"
                />
              </div>
              <div>
                <div
                  className="font-serif font-bold text-lg leading-tight transition-colors"
                  style={{ color: isTransparent ? "white" : RED }}
                >
                  Moulin Ain Atiq
                </div>
                <div
                  className="text-xs font-semibold tracking-widest uppercase"
                  style={{ color: GOLD }}
                >
                  Chellah ✦ Since 1995
                </div>
              </div>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden lg:flex items-center gap-1">
              {navLinks.map((link) => (
                <div
                  key={link.href}
                  className="relative"
                  onMouseEnter={() => link.submenu && setActiveDropdown(link.href)}
                  onMouseLeave={() => setActiveDropdown(null)}
                >
                  <Link
                    href={link.href}
                    className="flex items-center gap-1 px-4 py-2 text-sm font-medium rounded-full transition-all duration-200"
                    style={{
                      color: pathname === link.href
                        ? RED
                        : isTransparent
                        ? "rgba(255,255,255,0.9)"
                        : "#374151",
                      background: pathname === link.href
                        ? "rgba(139,30,35,0.08)"
                        : "transparent",
                    }}
                  >
                    {link.label}
                    {link.submenu && (
                      <ChevronDown
                        className={cn("h-3.5 w-3.5 transition-transform duration-200", activeDropdown === link.href && "rotate-180")}
                      />
                    )}
                  </Link>

                  {/* Dropdown */}
                  <AnimatePresence>
                    {link.submenu && activeDropdown === link.href && (
                      <motion.div
                        initial={{ opacity: 0, y: 8, scale: 0.97 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 8, scale: 0.97 }}
                        transition={{ duration: 0.18 }}
                        className="absolute top-full left-0 mt-1 bg-white rounded-2xl overflow-hidden z-50"
                        style={{
                          minWidth: link.mega ? "560px" : "210px",
                          boxShadow: "0 20px 60px rgba(0,0,0,0.12)",
                          border: "1px solid rgba(240,234,214,0.8)",
                        }}
                      >
                        {link.mega && Array.isArray(link.submenu) && "category" in link.submenu[0] ? (
                          <div className="p-6 grid grid-cols-3 gap-6">
                            {(link.submenu as { category: string; items: { href: string; label: string }[] }[]).map((group) => (
                              <div key={group.category}>
                                <div
                                  className="text-xs font-bold uppercase tracking-wider mb-3 pb-2"
                                  style={{ color: RED, borderBottom: "1px solid #F0EAD6" }}
                                >
                                  {group.category}
                                </div>
                                <div className="space-y-1">
                                  {group.items.map((item) => (
                                    <Link
                                      key={item.href}
                                      href={item.href}
                                      className="flex items-center gap-2 px-2 py-1.5 text-sm rounded-lg transition-colors group"
                                      style={{ color: "#4B5563" }}
                                    >
                                      <ArrowRight className="h-3 w-3 opacity-0 group-hover:opacity-100 transition-opacity" style={{ color: RED }} />
                                      {item.label}
                                    </Link>
                                  ))}
                                </div>
                              </div>
                            ))}
                            <div className="col-span-3 pt-4" style={{ borderTop: "1px solid #F0EAD6" }}>
                              <Link
                                href="/products"
                                className="flex items-center gap-2 text-sm font-semibold"
                                style={{ color: RED }}
                              >
                                Voir tous nos produits <ArrowRight className="h-4 w-4" />
                              </Link>
                            </div>
                          </div>
                        ) : (
                          <div className="py-2">
                            {(link.submenu as { href: string; label: string }[]).map((item) => (
                              <Link
                                key={item.href}
                                href={item.href}
                                className="flex items-center gap-2 px-4 py-2.5 text-sm transition-colors hover:bg-amber-50"
                                style={{ color: "#4B5563" }}
                              >
                                {item.label}
                              </Link>
                            ))}
                          </div>
                        )}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </nav>

            {/* Actions */}
            <div className="flex items-center gap-2">
              <button
                onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                className="p-2 rounded-full transition-colors"
                style={{ color: isTransparent ? "rgba(255,255,255,0.8)" : "#6B7280" }}
                aria-label="Changer le thème"
              >
                <Sun className="h-5 w-5 dark:hidden" />
                <Moon className="h-5 w-5 hidden dark:block" />
              </button>
              <Link
                href="/contact"
                className="hidden lg:flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold text-white transition-all duration-200 hover:opacity-90 hover:-translate-y-0.5"
                style={{ background: `linear-gradient(135deg, ${RED}, #6B1519)`, boxShadow: "0 4px 12px rgba(139,30,35,0.25)" }}
              >
                Nous contacter
              </Link>
              <button
                onClick={() => setIsMobileOpen(!isMobileOpen)}
                className="lg:hidden p-2 rounded-full"
                style={{ color: isTransparent ? "white" : "#374151" }}
              >
                {isMobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>
        </div>
      </motion.header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileOpen && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 300 }}
            className="fixed inset-0 z-40 bg-white lg:hidden"
            style={{ top: 0 }}
          >
            <div className="flex flex-col h-full pt-28 pb-10 px-6 overflow-y-auto">
              <div className="space-y-1">
                {navLinks.map((link, i) => (
                  <motion.div
                    key={link.href}
                    initial={{ opacity: 0, x: 30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                  >
                    <Link
                      href={link.href}
                      className="flex items-center justify-between py-4 text-lg font-semibold border-b"
                      style={{
                        color: pathname === link.href ? RED : "#1F2937",
                        borderColor: "#F0EAD6",
                      }}
                    >
                      {link.label}
                      <ChevronDown className="h-4 w-4 opacity-30" />
                    </Link>
                  </motion.div>
                ))}
              </div>
              <div className="mt-8 space-y-3">
                <Link
                  href="/contact"
                  className="flex justify-center items-center w-full py-3 rounded-full text-white font-semibold"
                  style={{ background: RED }}
                >
                  Nous contacter
                </Link>
                <Link
                  href="/products"
                  className="flex justify-center items-center w-full py-3 rounded-full font-semibold border-2"
                  style={{ borderColor: RED, color: RED }}
                >
                  Nos produits
                </Link>
              </div>
              <div className="mt-8 flex gap-4 text-sm" style={{ color: "#9CA3AF" }}>
                <a href="tel:+212537XXXXXX" className="flex items-center gap-2 hover:opacity-80">
                  <Phone className="h-4 w-4" /> +212 537 XX XX XX
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Search Overlay */}
      <AnimatePresence>
        {searchOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-start justify-center pt-32 px-4"
            style={{ background: "rgba(0,0,0,0.6)", backdropFilter: "blur(8px)" }}
            onClick={() => setSearchOpen(false)}
          >
            <motion.div
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -20, opacity: 0 }}
              className="w-full max-w-2xl bg-white rounded-2xl overflow-hidden"
              style={{ boxShadow: "0 25px 80px rgba(0,0,0,0.2)" }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center gap-3 p-4 border-b" style={{ borderColor: "#F0EAD6" }}>
                <Search className="h-5 w-5" style={{ color: "#9CA3AF" }} />
                <input
                  autoFocus
                  type="text"
                  placeholder="Rechercher un produit, une recette..."
                  className="flex-1 text-lg bg-transparent outline-none text-gray-800 placeholder-gray-400"
                />
                <button onClick={() => setSearchOpen(false)}>
                  <X className="h-5 w-5 text-gray-400 hover:text-gray-600" />
                </button>
              </div>
              <div className="p-4">
                <div className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">Recherches populaires</div>
                <div className="flex flex-wrap gap-2">
                  {["Farine T45", "Semoule fine", "Couscous", "Khobz", "Pâtisserie"].map((term) => (
                    <button
                      key={term}
                      className="px-3 py-1.5 text-sm rounded-full transition-colors"
                      style={{ background: "#FAF7F0", color: "#5C3D1E", border: "1px solid #E8D5A3" }}
                    >
                      {term}
                    </button>
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
