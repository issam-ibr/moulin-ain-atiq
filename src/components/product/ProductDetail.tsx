"use client";
import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowLeft, ArrowRight, Star, Package, CheckCircle, ChevronRight,
  Download, Share2, ShoppingBag, Wheat, FlaskConical
} from "lucide-react";
import type { Product } from "@/data/products";
import { Button } from "@/components/ui/button";
import { SlideRight, SlideLeft } from "@/components/animations/motion";

const RED = "#8B1E23";
const GOLD = "#D4AF37";

interface Props {
  product: Product;
  related: Product[];
}

export default function ProductDetail({ product, related }: Props) {
  const [activeTab, setActiveTab] = useState<"specs" | "uses" | "nutrition">("specs");

  return (
    <div className="min-h-screen" style={{ background: "white" }}>
      {/* Breadcrumb */}
      <div className="pt-32 pb-4" style={{ background: "#FAF7F0" }}>
        <div className="container-custom">
          <nav className="flex items-center gap-2 text-sm" style={{ color: "#9CA3AF" }}>
            <Link href="/" className="hover:text-current transition-colors" style={{ color: "#9CA3AF" }} onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.color = RED; }} onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.color = "#9CA3AF"; }}>Accueil</Link>
            <ChevronRight className="h-3 w-3" />
            <Link href="/products" className="transition-colors" style={{ color: "#9CA3AF" }} onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.color = RED; }} onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.color = "#9CA3AF"; }}>Produits</Link>
            <ChevronRight className="h-3 w-3" />
            <span style={{ color: "#374151" }}>{product.name}</span>
          </nav>
        </div>
      </div>

      {/* Product Hero */}
      <section className="py-12" style={{ background: "#FAF7F0" }}>
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Image */}
            <SlideRight>
              <div className="relative">
                <div
                  className="aspect-square max-w-lg mx-auto rounded-3xl overflow-hidden flex items-center justify-center"
                  style={{
                    background: "linear-gradient(135deg, #FEF3C7, #FED7AA)",
                    boxShadow: "0 25px 60px rgba(0,0,0,0.12)",
                  }}
                >
                  <span className="text-[12rem]">
                    {product.category === "farine" ? "🌾" : product.category === "semoule" ? "🌽" : "⭐"}
                  </span>
                </div>
                {product.badge && (
                  <div className="absolute top-6 left-6">
                    <span className="px-4 py-2 font-bold rounded-full text-white" style={{ background: RED }}>
                      {product.badge}
                    </span>
                  </div>
                )}
                {product.isNew && (
                  <div className="absolute top-6 right-6">
                    <span className="px-4 py-2 font-bold rounded-full text-white" style={{ background: "#059669" }}>
                      Nouveau
                    </span>
                  </div>
                )}
              </div>
            </SlideRight>

            {/* Info */}
            <SlideLeft>
              <div>
                <Link
                  href="/products"
                  className="inline-flex items-center gap-2 text-sm mb-6 group transition-colors"
                  style={{ color: "#9CA3AF" }}
                  onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.color = RED; }}
                  onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.color = "#9CA3AF"; }}
                >
                  <ArrowLeft className="h-4 w-4 group-hover:-translate-x-1 transition-transform" />
                  Retour aux produits
                </Link>

                <div className="flex flex-wrap gap-2 mb-4">
                  <span
                    className="px-3 py-1 text-sm font-semibold rounded-full"
                    style={{ background: "rgba(139,30,35,0.1)", color: RED }}
                  >
                    {product.categoryLabel}
                  </span>
                  {product.badge && (
                    <span
                      className="px-3 py-1 text-sm font-semibold rounded-full"
                      style={{ background: "rgba(212,175,55,0.15)", color: "#8B6914" }}
                    >
                      {product.badge}
                    </span>
                  )}
                </div>

                <h1 className="font-serif text-4xl lg:text-5xl font-bold mb-2" style={{ color: "#111827" }}>
                  {product.name}
                </h1>
                <p className="font-medium text-lg mb-4" style={{ color: GOLD }}>{product.tagline}</p>

                <div className="flex items-center gap-2 mb-6">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 fill-current" style={{ color: GOLD }} />
                  ))}
                  <span className="text-sm ml-1" style={{ color: "#9CA3AF" }}>(Qualité certifiée)</span>
                </div>

                <p className="text-lg leading-relaxed mb-8" style={{ color: "#6B7280" }}>
                  {product.longDescription}
                </p>

                {/* Packaging options */}
                <div className="mb-8">
                  <h3 className="text-sm font-semibold uppercase tracking-wider mb-3" style={{ color: "#111827" }}>
                    Conditionnements disponibles
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {product.packaging.map((pkg) => (
                      <span
                        key={pkg}
                        className="flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium transition-colors cursor-pointer"
                        style={{ border: "2px solid #E5E7EB", color: "#374151" }}
                        onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.borderColor = RED; (e.currentTarget as HTMLElement).style.color = RED; }}
                        onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.borderColor = "#E5E7EB"; (e.currentTarget as HTMLElement).style.color = "#374151"; }}
                      >
                        <Package className="h-3.5 w-3.5" />
                        {pkg}
                      </span>
                    ))}
                  </div>
                </div>

                {/* CTAs */}
                <div className="flex flex-wrap gap-3 mb-8">
                  <Button size="lg" asChild>
                    <Link href="/contact">
                      <ShoppingBag className="h-4 w-4" />
                      Demander un devis
                    </Link>
                  </Button>
                  <Button size="lg" variant="outline">
                    <Download className="h-4 w-4" />
                    Fiche technique
                  </Button>
                  <Button size="lg" variant="ghost">
                    <Share2 className="h-4 w-4" />
                  </Button>
                </div>

                {/* Trust badges */}
                <div className="grid grid-cols-3 gap-3">
                  {[
                    { icon: CheckCircle, label: "ISO 22000" },
                    { icon: Wheat, label: "100% Blé" },
                    { icon: FlaskConical, label: "Labo certifié" },
                  ].map(({ icon: Icon, label }) => (
                    <div
                      key={label}
                      className="flex items-center gap-2 p-3 rounded-xl"
                      style={{ background: "#FAF7F0" }}
                    >
                      <Icon className="h-4 w-4 flex-shrink-0" style={{ color: RED }} />
                      <span className="text-xs font-medium" style={{ color: "#374151" }}>{label}</span>
                    </div>
                  ))}
                </div>
              </div>
            </SlideLeft>
          </div>
        </div>
      </section>

      {/* Detailed Info */}
      <section className="py-16">
        <div className="container-custom">
          {/* Tabs */}
          <div className="flex gap-1 p-1 rounded-2xl mb-8 max-w-md" style={{ background: "#FAF7F0" }}>
            {[
              { id: "specs" as const, label: "Caractéristiques" },
              { id: "uses" as const, label: "Utilisations" },
              ...(product.nutritionPer100g ? [{ id: "nutrition" as const, label: "Nutrition" }] : []),
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className="flex-1 py-2.5 px-4 rounded-xl text-sm font-medium transition-all"
                style={{
                  background: activeTab === tab.id ? "white" : "transparent",
                  color: activeTab === tab.id ? RED : "#6B7280",
                  boxShadow: activeTab === tab.id ? "0 1px 4px rgba(0,0,0,0.08)" : "none",
                }}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            {activeTab === "specs" && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-3"
              >
                {product.characteristics.map(({ label, value }) => (
                  <div
                    key={label}
                    className="flex items-center justify-between py-4 px-6 rounded-xl"
                    style={{ background: "white", border: "1px solid #F0EAD6" }}
                  >
                    <span className="text-sm font-medium" style={{ color: "#6B7280" }}>{label}</span>
                    <span className="font-bold text-sm" style={{ color: "#111827" }}>{value}</span>
                  </div>
                ))}
              </motion.div>
            )}

            {activeTab === "uses" && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="grid grid-cols-2 gap-3"
              >
                {product.uses.map((use) => (
                  <div
                    key={use}
                    className="flex items-center gap-3 p-4 rounded-xl"
                    style={{ background: "white", border: "1px solid #F0EAD6" }}
                  >
                    <div
                      className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0"
                      style={{ background: "rgba(139,30,35,0.08)" }}
                    >
                      <CheckCircle className="h-4 w-4" style={{ color: RED }} />
                    </div>
                    <span className="text-sm font-medium" style={{ color: "#374151" }}>{use}</span>
                  </div>
                ))}
              </motion.div>
            )}

            {activeTab === "nutrition" && product.nutritionPer100g && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="rounded-2xl p-6"
                style={{ background: "white", border: "1px solid #F0EAD6" }}
              >
                <h4 className="font-semibold mb-4" style={{ color: "#111827" }}>
                  Valeurs nutritionnelles pour 100g
                </h4>
                <div className="space-y-3">
                  {Object.entries(product.nutritionPer100g).map(([key, value]) => {
                    const labels: Record<string, string> = {
                      energy: "Énergie", protein: "Protéines", carbs: "Glucides",
                      fat: "Lipides", fiber: "Fibres",
                    };
                    return (
                      <div
                        key={key}
                        className="flex justify-between py-2"
                        style={{ borderBottom: "1px solid #F0EAD6" }}
                      >
                        <span className="text-sm" style={{ color: "#6B7280" }}>{labels[key] || key}</span>
                        <span className="font-semibold text-sm" style={{ color: "#111827" }}>{value}</span>
                      </div>
                    );
                  })}
                </div>
              </motion.div>
            )}

            {/* CTA card */}
            <div
              className="rounded-2xl p-8 text-white"
              style={{ background: `linear-gradient(135deg, ${RED}, #6B1519)` }}
            >
              <h3 className="font-serif text-2xl font-bold mb-3">Intéressé par ce produit ?</h3>
              <p className="mb-6 text-sm" style={{ color: "rgba(255,255,255,0.7)" }}>
                Contactez notre équipe commerciale pour un devis personnalisé,
                des échantillons gratuits ou des informations techniques complémentaires.
              </p>
              <div className="space-y-3">
                <Button variant="gold" size="lg" className="w-full" asChild>
                  <Link href="/contact">Demander des échantillons</Link>
                </Button>
                <Link
                  href="/contact"
                  className="w-full flex items-center justify-center py-3 px-6 rounded-full font-semibold text-white text-sm transition-all"
                  style={{ border: "2px solid rgba(255,255,255,0.3)" }}
                  onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.1)"; }}
                  onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.background = "transparent"; }}
                >
                  Parler à un expert
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related products */}
      {related.length > 0 && (
        <section className="py-16" style={{ background: "#FAF7F0" }}>
          <div className="container-custom">
            <h2 className="font-serif text-3xl font-bold mb-8" style={{ color: "#111827" }}>
              Produits similaires
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {related.map((p) => (
                <Link key={p.id} href={`/products/${p.slug}`}>
                  <div
                    className="group rounded-2xl p-6 flex gap-4 items-center transition-all duration-300"
                    style={{
                      background: "white",
                      border: "1px solid #F0EAD6",
                      boxShadow: "0 2px 8px rgba(0,0,0,0.04)",
                    }}
                    onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.borderColor = "rgba(139,30,35,0.2)"; }}
                    onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.borderColor = "#F0EAD6"; }}
                  >
                    <div
                      className="w-16 h-16 rounded-xl flex items-center justify-center text-3xl flex-shrink-0"
                      style={{ background: "#FEF3C7" }}
                    >
                      {p.category === "farine" ? "🌾" : "🌽"}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-xs font-semibold uppercase mb-0.5" style={{ color: RED }}>{p.categoryLabel}</div>
                      <h4 className="font-serif font-bold truncate transition-colors" style={{ color: "#111827" }}>
                        {p.name}
                      </h4>
                      <p className="text-xs mt-1 truncate" style={{ color: "#9CA3AF" }}>{p.tagline}</p>
                    </div>
                    <ArrowRight className="h-5 w-5 flex-shrink-0 transition-all group-hover:translate-x-1" style={{ color: "#D1D5DB" }} />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
