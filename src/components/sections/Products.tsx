"use client";
import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Star, Package, ChevronRight, ShoppingBag } from "lucide-react";
import { products, productCategories } from "@/data/products";
import { Button } from "@/components/ui/button";
import { SlideUp, StaggerContainer, StaggerItem } from "@/components/animations/motion";
import { cn } from "@/lib/utils";

const RED = "#8B1E23";
const GOLD = "#D4AF37";

export default function Products({ limit = 6 }: { limit?: number }) {
  const [activeCategory, setActiveCategory] = useState("all");

  const filtered = (activeCategory === "all"
    ? products
    : products.filter((p) => p.category === activeCategory)
  ).slice(0, limit);

  return (
    <section className="py-24 lg:py-32 overflow-hidden" style={{ background: "#FAF7F0" }}>
      <div className="container-custom">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between mb-12 gap-6">
          <div>
            <SlideUp>
              <span
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold mb-4"
                style={{ background: "rgba(139,30,35,0.07)", color: RED }}
              >
                <ShoppingBag className="h-4 w-4" /> Nos Produits
              </span>
            </SlideUp>
            <SlideUp delay={0.1}>
              <h2 className="font-serif text-4xl lg:text-5xl font-bold" style={{ color: "#111827" }}>
                Gamme <span className="gradient-text">Premium</span> Chellah
              </h2>
            </SlideUp>
            <SlideUp delay={0.2}>
              <p className="mt-4 max-w-xl text-lg" style={{ color: "#6B7280" }}>
                Chaque produit est le fruit d&apos;une sélection rigoureuse du grain et d&apos;une
                maîtrise parfaite du processus de mouture.
              </p>
            </SlideUp>
          </div>
          <SlideUp delay={0.2}>
            <Button variant="outline" asChild>
              <Link href="/products">
                Voir tous les produits <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </SlideUp>
        </div>

        {/* Category Filter */}
        <SlideUp delay={0.1}>
          <div className="flex flex-wrap gap-2 mb-10">
            {productCategories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className="flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-200"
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
          </div>
        </SlideUp>

        {/* Products Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 1, y: 0 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.4 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {filtered.map((product, i) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 1, y: 0 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
              >
                <ProductCard product={product} />
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        {products.length > limit && (
          <div className="text-center mt-12">
            <Button size="lg" variant="outline" asChild>
              <Link href="/products">
                Découvrir toute notre gamme <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        )}
      </div>
    </section>
  );
}

function ProductCard({ product }: { product: (typeof products)[0] }) {
  const bgMap = {
    farine: "linear-gradient(135deg, #FEF3C7, #FED7AA)",
    semoule: "linear-gradient(135deg, #FEF9C3, #FDE68A)",
    special: "linear-gradient(135deg, #FCE7F3, #FED7AA)",
  };

  return (
    <Link href={`/products/${product.slug}`}>
      <div
        className="group rounded-3xl overflow-hidden transition-all duration-300 card-hover"
        style={{
          background: "white",
          border: "1px solid #F0EAD6",
          boxShadow: "0 2px 12px rgba(0,0,0,0.04)",
        }}
      >
        {/* Image */}
        <div
          className="relative h-52 flex items-center justify-center text-7xl overflow-hidden"
          style={{ background: bgMap[product.category] }}
        >
          <span className="transition-transform duration-500 group-hover:scale-110">
            {product.category === "farine" ? "🌾" : product.category === "semoule" ? "🌽" : "⭐"}
          </span>

          {/* Badges */}
          <div className="absolute top-4 left-4 flex flex-col gap-2">
            {product.badge && (
              <span className="px-3 py-1 rounded-full text-xs font-bold text-white" style={{ background: RED }}>
                {product.badge}
              </span>
            )}
            {product.isNew && (
              <span className="px-3 py-1 rounded-full text-xs font-bold text-white" style={{ background: "#059669" }}>
                Nouveau
              </span>
            )}
          </div>

          {/* Hover overlay */}
          <div
            className="absolute inset-0 flex items-end p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
            style={{ background: "linear-gradient(to top, rgba(0,0,0,0.3), transparent)" }}
          >
            <div
              className="w-full flex items-center justify-between px-4 py-2 rounded-xl"
              style={{ background: "rgba(255,255,255,0.92)", backdropFilter: "blur(8px)" }}
            >
              <span className="text-sm font-semibold" style={{ color: RED }}>Voir les détails</span>
              <ArrowRight className="h-4 w-4" style={{ color: RED }} />
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="p-6">
          <div className="flex items-start justify-between gap-2 mb-2">
            <span
              className="text-xs font-bold px-2.5 py-1 rounded-full"
              style={{ background: "rgba(139,30,35,0.07)", color: RED }}
            >
              {product.categoryLabel}
            </span>
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-3.5 w-3.5 fill-current" style={{ color: GOLD }} />
              ))}
            </div>
          </div>
          <h3
            className="font-serif text-xl font-bold mb-1 transition-colors group-hover:text-brand-red"
            style={{ color: "#111827" }}
          >
            {product.name}
          </h3>
          <p className="text-xs font-medium mb-3" style={{ color: GOLD }}>{product.tagline}</p>
          <p className="text-sm leading-relaxed mb-4 line-clamp-2" style={{ color: "#6B7280" }}>
            {product.description}
          </p>
          <div className="flex flex-wrap gap-1.5 mb-4">
            {product.packaging.slice(0, 4).map((pkg) => (
              <span
                key={pkg}
                className="px-2 py-0.5 rounded-full text-xs"
                style={{ background: "#FAF7F0", color: "#6B7280", border: "1px solid #E8D5A3" }}
              >
                {pkg}
              </span>
            ))}
          </div>
          <div
            className="flex items-center justify-between pt-4"
            style={{ borderTop: "1px solid #F0EAD6" }}
          >
            <span className="text-sm font-semibold flex items-center gap-1.5" style={{ color: RED }}>
              En savoir plus <ChevronRight className="h-4 w-4" />
            </span>
            <div
              className="w-9 h-9 rounded-full flex items-center justify-center transition-all duration-200 group-hover:scale-110"
              style={{ background: "#FAF7F0" }}
            >
              <Package className="h-4 w-4" style={{ color: RED }} />
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}
