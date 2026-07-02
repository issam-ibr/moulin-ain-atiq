"use client";
import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Phone, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";

const GOLD = "#D4AF37";

export default function CTA() {
  return (
    <section
      className="py-24 relative overflow-hidden"
      style={{ background: "linear-gradient(135deg, #2c1810 0%, #1c1c2e 50%, #4a1520 100%)" }}
    >
      {/* Background glows */}
      <div
        className="absolute top-0 left-0 pointer-events-none"
        style={{
          width: "50%", height: "100%",
          background: "radial-gradient(ellipse at 20% 50%, rgba(212,175,55,0.08) 0%, transparent 60%)",
        }}
      />
      <div
        className="absolute bottom-0 right-0 pointer-events-none"
        style={{
          width: "50%", height: "100%",
          background: "radial-gradient(ellipse at 80% 80%, rgba(139,30,35,0.2) 0%, transparent 60%)",
        }}
      />
      {/* Dot pattern */}
      <div
        className="absolute inset-0 pointer-events-none opacity-5"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none'%3E%3Cg fill='%23FFFFFF' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}
      />

      <div className="relative container-custom">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 1, y: 0 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <span
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold mb-6"
              style={{ border: "1px solid rgba(212,175,55,0.3)", background: "rgba(212,175,55,0.08)", color: GOLD }}
            >
              ✦ Parlons de votre projet
            </span>
            <h2 className="font-serif text-4xl lg:text-6xl font-bold text-white mb-6 leading-tight">
              Prêt à travailler avec{" "}
              <span className="gradient-text-gold">l&apos;excellence</span> ?
            </h2>
            <p className="text-xl max-w-2xl mx-auto mb-10 leading-relaxed" style={{ color: "rgba(255,255,255,0.6)" }}>
              Que vous soyez artisan boulanger, pâtissier, distributeur ou industriel —
              notre équipe est là pour vous conseiller.{" "}
              <span style={{ color: GOLD, fontWeight: 600 }}>Réponse sous 24h garantie.</span>
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              <Button size="xl" variant="gold" asChild>
                <Link href="/contact">
                  Demander un devis gratuit <ArrowRight className="h-5 w-5" />
                </Link>
              </Button>
              <Link
                href="/products"
                className="flex items-center justify-center gap-2 px-10 py-4 rounded-full font-semibold text-white text-base transition-all duration-300"
                style={{ border: "2px solid rgba(255,255,255,0.25)", background: "transparent" }}
                onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.1)"; }}
                onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.background = "transparent"; }}
              >
                Voir nos produits
              </Link>
            </div>

            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
              <a
                href="tel:+212537XXXXXX"
                className="flex items-center gap-3 transition-colors"
                style={{ color: "rgba(255,255,255,0.5)" }}
                onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.color = "white"; }}
                onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.color = "rgba(255,255,255,0.5)"; }}
              >
                <div className="w-10 h-10 rounded-full flex items-center justify-center" style={{ background: "rgba(255,255,255,0.1)" }}>
                  <Phone className="h-5 w-5" />
                </div>
                +212 537 XX XX XX
              </a>
              <div className="hidden sm:block w-px h-6" style={{ background: "rgba(255,255,255,0.15)" }} />
              <a
                href="mailto:contact@moulin-ain-atiq.ma"
                className="flex items-center gap-3 transition-colors"
                style={{ color: "rgba(255,255,255,0.5)" }}
                onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.color = "white"; }}
                onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.color = "rgba(255,255,255,0.5)"; }}
              >
                <div className="w-10 h-10 rounded-full flex items-center justify-center" style={{ background: "rgba(255,255,255,0.1)" }}>
                  <Mail className="h-5 w-5" />
                </div>
                contact@moulin-ain-atiq.ma
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
