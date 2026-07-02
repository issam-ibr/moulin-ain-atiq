"use client";
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus, HelpCircle, ArrowRight } from "lucide-react";
import { siteConfig } from "@/data/site";
import { SlideUp } from "@/components/animations/motion";
import Link from "next/link";

const RED = "#8B1E23";
const GOLD = "#D4AF37";

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-24 lg:py-32 overflow-hidden" style={{ background: "white" }}>
      <div className="container-custom">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left: heading */}
          <div className="lg:sticky lg:top-24">
            <SlideUp>
              <span
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold mb-6"
                style={{ background: "rgba(212,175,55,0.1)", color: "#8B6914" }}
              >
                <HelpCircle className="h-4 w-4" /> FAQ
              </span>
            </SlideUp>
            <SlideUp delay={0.1}>
              <h2 className="font-serif text-4xl lg:text-5xl font-bold mb-6 leading-tight" style={{ color: "#111827" }}>
                Questions{" "}
                <span className="gradient-text">fréquentes</span>
              </h2>
            </SlideUp>
            <SlideUp delay={0.2}>
              <p className="text-lg leading-relaxed mb-8" style={{ color: "#6B7280" }}>
                Vous avez une question sur nos produits, notre process ou nos livraisons ?
                Trouvez la réponse ici, ou contactez notre équipe.
              </p>
            </SlideUp>
            <SlideUp delay={0.3}>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 font-semibold transition-colors group"
                style={{ color: RED }}
              >
                Poser une question
                <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </SlideUp>

            {/* Decorative card */}
            <SlideUp delay={0.4}>
              <div
                className="mt-10 p-6 rounded-2xl"
                style={{ background: "#FAF7F0", border: "1px solid #F0EAD6" }}
              >
                <div className="text-3xl mb-3">📞</div>
                <h4 className="font-semibold mb-1" style={{ color: "#111827" }}>Besoin d&apos;un conseil ?</h4>
                <p className="text-sm mb-3" style={{ color: "#6B7280" }}>
                  Notre équipe technique répond du lundi au vendredi 8h–18h.
                </p>
                <a href="tel:+212537000000" className="text-sm font-semibold" style={{ color: RED }}>
                  +212 537 XX XX XX
                </a>
              </div>
            </SlideUp>
          </div>

          {/* Right: accordion */}
          <div className="space-y-3">
            {siteConfig.faqs.map((faq, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 1, x: 0 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.07 }}
                className="rounded-2xl overflow-hidden"
                style={{
                  border: openIndex === i ? `1px solid ${RED}33` : "1px solid #F0EAD6",
                  background: openIndex === i ? "#FEF9F9" : "white",
                  transition: "all 0.3s",
                }}
              >
                <button
                  className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left"
                  onClick={() => setOpenIndex(openIndex === i ? null : i)}
                  aria-expanded={openIndex === i}
                >
                  <span className="font-semibold text-sm" style={{ color: "#111827" }}>{faq.question}</span>
                  <div
                    className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 transition-colors"
                    style={{ background: openIndex === i ? RED : "#F3F4F6" }}
                  >
                    {openIndex === i ? (
                      <Minus className="h-4 w-4 text-white" />
                    ) : (
                      <Plus className="h-4 w-4" style={{ color: "#6B7280" }} />
                    )}
                  </div>
                </button>

                <AnimatePresence>
                  {openIndex === i && (
                    <motion.div
                      initial={{ height: 0, opacity: 1 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: [0.04, 0.62, 0.23, 0.98] }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 pb-5">
                        <div
                          className="h-px mb-4"
                          style={{ background: "rgba(139,30,35,0.1)" }}
                        />
                        <p className="text-sm leading-relaxed" style={{ color: "#374151" }}>
                          {faq.answer}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
