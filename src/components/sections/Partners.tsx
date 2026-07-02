"use client";
import React from "react";
import { motion } from "framer-motion";
import { SlideUp } from "@/components/animations/motion";
import { siteConfig } from "@/data/site";

const RED = "#8B1E23";
const GOLD = "#D4AF37";

export default function Partners() {
  const partners = siteConfig.partners;

  return (
    <section className="py-16 overflow-hidden relative" style={{ background: "#FAF7F0" }}>
      <div className="container-custom mb-10">
        <SlideUp>
          <div className="text-center">
            <span className="text-sm font-semibold uppercase tracking-widest" style={{ color: "#9CA3AF" }}>
              Ils nous font confiance
            </span>
          </div>
        </SlideUp>
      </div>

      {/* Marquee track */}
      <div className="relative overflow-hidden">
        {/* Gradient fade edges */}
        <div
          className="absolute left-0 top-0 bottom-0 w-32 z-10 pointer-events-none"
          style={{ background: "linear-gradient(to right, #FAF7F0, transparent)" }}
        />
        <div
          className="absolute right-0 top-0 bottom-0 w-32 z-10 pointer-events-none"
          style={{ background: "linear-gradient(to left, #FAF7F0, transparent)" }}
        />

        <div className="flex animate-marquee whitespace-nowrap" style={{ width: "max-content" }}>
          {[...partners, ...partners, ...partners].map((partner, i) => (
            <div
              key={`${partner.name}-${i}`}
              className="flex items-center gap-3 mx-8 flex-shrink-0 px-8 py-4 rounded-2xl transition-all duration-300"
              style={{
                background: "white",
                border: "1px solid #F0EAD6",
                minWidth: "200px",
              }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={partner.logo}
                alt={partner.name}
                width={100}
                height={52}
                style={{ width: 100, height: 52, objectFit: "contain" }}
              />
            </div>
          ))}
        </div>
      </div>

      {/* Bottom trust badges */}
      <div className="container-custom mt-12">
        <motion.div
          initial={{ opacity: 1, y: 0 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-wrap justify-center gap-4"
        >
          {[
            { value: "500+", label: "Partenaires actifs" },
            { value: "12", label: "Régions couvertes" },
            { value: "30 ans", label: "De présence nationale" },
            { value: "98%", label: "Satisfaction client" },
          ].map(({ value, label }) => (
            <div
              key={label}
              className="flex items-center gap-3 px-5 py-3 rounded-full"
              style={{ background: "white", border: "1px solid #E8D5A3" }}
            >
              <span className="font-bold text-base" style={{ color: RED }}>{value}</span>
              <span className="text-sm" style={{ color: "#6B7280" }}>{label}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
