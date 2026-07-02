"use client";
import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Star, Package, ArrowRight, Search, ChevronRight, Grid3X3, List
} from "lucide-react";
import { products, productCategories } from "@/data/products";
import { SlideUp } from "@/components/animations/motion";

const RED = "#8B1E23";
const GOLD = "#D4AF37";

export default function ProductsPage() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [view, setView] = useState<"grid" | "list">("grid");
  const [searchQuery, setSearchQuery] = useState("");

  const filtered = products.filter((p) => {
    const matchCat = activeCategory === "all" || p.category === activeCategory;
    const matchSearch =
      !searchQuery ||
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchCat && matchSearch;
  });

  return (
    <div className="min-h-screen" style={{ background: "#FAF7F0" }}>
      {/* Hero */}
      <section
        className="relative pt-40 pb-20 overflow-hidden"
        style={{ background: `linear-gradient(135deg, ${RED} 0%, #6B1519 60%, #3d0f12 100%)` }}
      >
        <div
          className="absolute inset-0 opacity-10 pointer-events-none"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none'%3E%3Cg fill='%23FFFFFF' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        />
        <div className="container-custom relative text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <nav className="flex justify-center items-center gap-2 text-sm mb-6" style={{ color: "rgba(255,255,255,0.6)" }}>
              <Link href="/" className="hover:text-white transition-colors">Accueil</Link>
              <ChevronRight className="h-3 w-3" />
              <span className="text-white">Nos Produits</span>
            </nav>
            <h1 className="font-serif text-5xl lg:text-6xl font-bold text-white mb-4">
              Gamme <span style={{ color: GOLD }}>Chellah</span>
            </h1>
            <p className="text-xl max-w-2xl mx-auto" style={{ color: "rgba(255,255,255,0.7)" }}>
              Farines, semoules et produits spéciaux — qualité certifiée ISO 22000 depuis 1995.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filters & Products */}
      <section className="py-16">
        <div className="container-custom">
          {/* Toolbar */}
          <div className="flex flex-col lg:flex-row gap-4 items-start lg:items-center justify-between mb-8">
            {/* Search */}
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4" style={{ color: "#9CA3AF" }} />
              <input
                type="text"
                placeholder="Rechercher un produit..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-11 pr-4 py-3 rounded-full text-sm outline-none transition-colors"
                style={{ background: "white", border: "1px solid #E5E7EB" }}
                onFocus={(e) => { (e.currentTarget as HTMLElement).style.borderColor = RED; }}
                onBlur={(e) => { (e.currentTarget as HTMLElement).style.borderColor = "#E5E7EB"; }}
              />
            </div>

            {/* Category filters */}
            <div className="flex flex-wrap gap-2 items-center">
              {productCategories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className="flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all"
                  style={{
                    background: activeCategory === cat.id ? RED : "white",
                    color: activeCategory === cat.id ? "white" : "#6B7280",
                    border: activeCategory === cat.id ? "none" : "1px solid #E5E7EB",
                    boxShadow: activeCategory === cat.id ? "0 4px 12px rgba(139,30,35,0.25)" : "none",
                  }}
                >
                  {cat.label}
                  <span
                    className="text-xs px-1.5 py-0.5 rounded-full"
                    style={{
                      background: activeCategory === cat.id ? "rgba(255,255,255,0.2)" : "#F3F4F6",
                      color: activeCategory === cat.id ? "white" : "#9CA3AF",
                    }}
                  >
                    {cat.count}
                  </span>
                </button>
              ))}
              <div
                className="flex gap-1 ml-2 p-1 rounded-full"
                style={{ background: "white", border: "1px solid #E5E7EB" }}
              >
                <button
                  onClick={() => setView("grid")}
                  className="p-2 rounded-full transition-colors"
                  style={{ background: view === "grid" ? RED : "transparent", color: view === "grid" ? "white" : "#9CA3AF" }}
                >
                  <Grid3X3 className="h-4 w-4" />
                </button>
                <button
                  onClick={() => setView("list")}
                  className="p-2 rounded-full transition-colors"
                  style={{ background: view === "list" ? RED : "transparent", color: view === "list" ? "white" : "#9CA3AF" }}
                >
                  <List className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>

          <p className="text-sm mb-8" style={{ color: "#9CA3AF" }}>
            {filtered.length} produit{filtered.length > 1 ? "s" : ""} trouvé{filtered.length > 1 ? "s" : ""}
          </p>

          {/* Products Grid */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCategory + view}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.3 }}
              className={
                view === "grid"
                  ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
                  : "flex flex-col gap-4"
              }
            >
              {filtered.map((product, i) => (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                >
                  {view === "grid" ? (
                    <Link href={`/products/${product.slug}`}>
                      <div
                        className="group rounded-3xl overflow-hidden transition-all duration-300 card-hover"
                        style={{
                          background: "white",
                          border: "1px solid #F0EAD6",
                          boxShadow: "0 2px 12px rgba(0,0,0,0.04)",
                        }}
                        onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.borderColor = "rgba(139,30,35,0.2)"; }}
                        onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.borderColor = "#F0EAD6"; }}
                      >
                        <div
                          className="h-48 flex items-center justify-center text-6xl relative overflow-hidden"
                          style={{ background: "linear-gradient(135deg, #FEF3C7, #FDE68A)" }}
                        >
                          <span className="transition-transform duration-500 group-hover:scale-110">
                            {product.category === "farine" ? "🌾" : product.category === "semoule" ? "🌽" : "⭐"}
                          </span>
                          {product.badge && (
                            <span className="absolute top-3 left-3 px-2 py-1 text-white text-xs font-bold rounded-full" style={{ background: RED }}>
                              {product.badge}
                            </span>
                          )}
                          {product.isNew && (
                            <span className="absolute top-3 right-3 px-2 py-1 text-white text-xs font-bold rounded-full" style={{ background: "#059669" }}>
                              Nouveau
                            </span>
                          )}
                        </div>
                        <div className="p-5">
                          <div className="text-xs font-semibold uppercase tracking-wider mb-1" style={{ color: RED }}>{product.categoryLabel}</div>
                          <h3 className="font-serif text-lg font-bold mb-2 line-clamp-1 transition-colors" style={{ color: "#111827" }}>
                            {product.name}
                          </h3>
                          <p className="text-sm mb-4 line-clamp-2" style={{ color: "#6B7280" }}>{product.description}</p>
                          <div className="flex flex-wrap gap-1 mb-4">
                            {product.packaging.slice(0, 3).map((pkg) => (
                              <span key={pkg} className="px-2 py-0.5 rounded-full text-xs" style={{ background: "#FAF7F0", color: "#6B7280" }}>
                                {pkg}
                              </span>
                            ))}
                          </div>
                          <div className="flex items-center justify-between text-sm font-medium" style={{ color: RED }}>
                            <span>Voir détails</span>
                            <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                          </div>
                        </div>
                      </div>
                    </Link>
                  ) : (
                    <Link href={`/products/${product.slug}`}>
                      <div
                        className="group flex gap-6 rounded-2xl p-6 transition-all duration-300"
                        style={{
                          background: "white",
                          border: "1px solid #F0EAD6",
                          boxShadow: "0 2px 8px rgba(0,0,0,0.04)",
                        }}
                        onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.borderColor = "rgba(139,30,35,0.2)"; }}
                        onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.borderColor = "#F0EAD6"; }}
                      >
                        <div
                          className="w-24 h-24 rounded-xl flex items-center justify-center text-4xl flex-shrink-0"
                          style={{ background: "linear-gradient(135deg, #FEF3C7, #FDE68A)" }}
                        >
                          {product.category === "farine" ? "🌾" : product.category === "semoule" ? "🌽" : "⭐"}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between gap-2 mb-1">
                            <div>
                              <span className="text-xs font-semibold uppercase tracking-wider" style={{ color: RED }}>{product.categoryLabel}</span>
                              <h3 className="font-serif text-xl font-bold transition-colors" style={{ color: "#111827" }}>{product.name}</h3>
                            </div>
                            <div className="flex gap-1 flex-shrink-0">
                              {product.badge && <span className="px-2 py-0.5 text-white text-xs font-bold rounded-full" style={{ background: RED }}>{product.badge}</span>}
                              {product.isNew && <span className="px-2 py-0.5 text-white text-xs font-bold rounded-full" style={{ background: "#059669" }}>Nouveau</span>}
                            </div>
                          </div>
                          <p className="text-sm mb-2" style={{ color: "#6B7280" }}>{product.description}</p>
                          <div className="flex flex-wrap gap-1">
                            {product.packaging.map((pkg) => (
                              <span key={pkg} className="px-2 py-0.5 rounded-full text-xs" style={{ background: "#FAF7F0", color: "#6B7280" }}>{pkg}</span>
                            ))}
                          </div>
                        </div>
                        <div className="flex items-center" style={{ color: RED }}>
                          <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
                        </div>
                      </div>
                    </Link>
                  )}
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>

          {filtered.length === 0 && (
            <div className="text-center py-20">
              <div className="text-6xl mb-4">🔍</div>
              <h3 className="font-serif text-xl mb-2" style={{ color: "#374151" }}>Aucun produit trouvé</h3>
              <p style={{ color: "#9CA3AF" }}>Essayez une autre recherche ou catégorie.</p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
