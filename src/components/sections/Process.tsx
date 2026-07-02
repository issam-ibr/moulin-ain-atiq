"use client";
import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { siteConfig } from "@/data/site";
import { SlideUp } from "@/components/animations/motion";
import { CheckCircle } from "lucide-react";

const RED = "#8B1E23";
const GOLD = "#D4AF37";

const stepEmojis = ["🌾", "🔬", "⚙️", "🧪", "📦", "🚚", "⭐"];

export default function Process() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ["start 0.8", "end 0.2"] });
  const scaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section ref={containerRef} className="py-24 lg:py-32 overflow-hidden relative" style={{ background: "#FAF7F0" }}>
      <div className="container-custom">
        <div className="text-center mb-16">
          <SlideUp>
            <span
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold mb-6"
              style={{ background: "rgba(139,30,35,0.07)", color: RED }}
            >
              ⚙️ Notre Processus
            </span>
          </SlideUp>
          <SlideUp delay={0.1}>
            <h2 className="font-serif text-4xl lg:text-5xl font-bold mb-4" style={{ color: "#111827" }}>
              De la <span className="gradient-text">graine</span> à votre table
            </h2>
          </SlideUp>
          <SlideUp delay={0.2}>
            <p className="text-lg max-w-2xl mx-auto" style={{ color: "#6B7280" }}>
              Chaque sac porte l&apos;empreinte d&apos;un savoir-faire de 30 ans et de 7 étapes de contrôle qualité.
            </p>
          </SlideUp>
        </div>

        <div className="relative max-w-4xl mx-auto">
          {/* Animated vertical line — desktop: center, mobile: left */}
          <div
            className="absolute top-0 bottom-0 w-0.5 lg:hidden"
            style={{ background: "#E5E7EB", left: "28px" }}
          >
            <motion.div
              className="w-full origin-top"
              style={{ scaleY, height: "100%", background: `linear-gradient(to bottom, ${RED}, ${GOLD})` }}
            />
          </div>
          <div
            className="absolute top-0 bottom-0 w-0.5 hidden lg:block"
            style={{ background: "#E5E7EB", left: "50%", transform: "translateX(-50%)" }}
          >
            <motion.div
              className="w-full origin-top"
              style={{ scaleY, height: "100%", background: `linear-gradient(to bottom, ${RED}, ${GOLD})` }}
            />
          </div>

          <div className="space-y-8">
            {siteConfig.process.map((step, i) => {
              const isLeft = i % 2 === 0;
              return (
                <motion.div
                  key={step.step}
                  initial={{ opacity: 1, y: 0 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.05 }}
                  transition={{ duration: 0.5, delay: 0.05, ease: [0.19, 1, 0.22, 1] }}
                  // Mobile: icon left + card right | Desktop: alternating
                  className={`flex items-center gap-4 lg:gap-8 ${isLeft ? "lg:flex-row" : "lg:flex-row-reverse"}`}
                >
                  {/* Mobile: icon always left */}
                  <div className="relative z-10 flex-shrink-0 lg:hidden">
                    <div
                      className="w-14 h-14 rounded-full flex items-center justify-center text-2xl"
                      style={{
                        background: i === siteConfig.process.length - 1
                          ? `linear-gradient(135deg, ${GOLD}, #B8960C)`
                          : `linear-gradient(135deg, ${RED}, #6B1519)`,
                        boxShadow: `0 0 0 4px #FAF7F0, 0 0 0 6px ${i === siteConfig.process.length - 1 ? GOLD : RED}55`,
                      }}
                    >
                      {stepEmojis[i] || "✦"}
                    </div>
                  </div>

                  {/* Content */}
                  <div className={`flex-1 lg:${isLeft ? "text-right" : "text-left"} text-left`}>
                    <div
                      className="rounded-2xl p-5 lg:p-6 inline-block w-full lg:w-auto"
                      style={{
                        background: "white",
                        border: "1px solid #F0EAD6",
                        boxShadow: "0 4px 20px rgba(0,0,0,0.05)",
                      }}
                    >
                      <span className="text-xs font-bold uppercase tracking-wider mb-2 block" style={{ color: GOLD }}>
                        Étape {step.step}
                      </span>
                      <h3 className="font-serif text-lg lg:text-xl font-bold mb-2" style={{ color: "#111827" }}>{step.title}</h3>
                      <p className="text-sm leading-relaxed" style={{ color: "#6B7280" }}>{step.description}</p>
                    </div>
                  </div>

                  {/* Desktop center icon */}
                  <div className="relative z-10 flex-shrink-0 hidden lg:block">
                    <div
                      className="w-14 h-14 rounded-full flex items-center justify-center text-2xl"
                      style={{
                        background: i === siteConfig.process.length - 1
                          ? `linear-gradient(135deg, ${GOLD}, #B8960C)`
                          : `linear-gradient(135deg, ${RED}, #6B1519)`,
                        boxShadow: `0 0 0 4px #FAF7F0, 0 0 0 6px ${i === siteConfig.process.length - 1 ? GOLD : RED}55`,
                      }}
                    >
                      {stepEmojis[i] || "✦"}
                    </div>
                  </div>

                  {/* Desktop spacer */}
                  <div className="flex-1 hidden lg:block" />
                </motion.div>
              );
            })}
          </div>

          <motion.div
            initial={{ opacity: 1, scale: 1 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mt-12"
          >
            <div
              className="inline-flex items-center gap-3 px-6 py-3 rounded-full relative"
              style={{ background: `linear-gradient(135deg, ${RED}, #6B1519)`, color: "white", zIndex: 10 }}
            >
              <CheckCircle className="h-5 w-5" />
              <span className="font-semibold">Produit certifié — Prêt pour votre table</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
