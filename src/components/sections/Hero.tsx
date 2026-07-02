"use client";
import React, { useRef } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { ArrowDown, Star, Award, Leaf, ChevronRight, Play } from "lucide-react";

const RED = "#8B1E23";
const GOLD = "#D4AF37";

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 600], [0, 150]);
  const opacity = useTransform(scrollY, [0, 400], [1, 0]);
  const ySpring = useSpring(y, { stiffness: 100, damping: 30 });


  return (
    <section
      ref={containerRef}
      className="relative flex items-center overflow-hidden"
      style={{ minHeight: "100vh" }}
    >
      {/* ── BACKGROUND ── */}
      <motion.div className="absolute inset-0 z-0" style={{ y: ySpring }}>
        {/* Base gradient */}
        <div
          className="absolute inset-0"
          style={{
            background: "linear-gradient(135deg, #1a0a05 0%, #2c1010 25%, #1c1c2e 65%, #0f0f1a 100%)",
          }}
        />
        {/* Gold orb top-left */}
        <div
          className="absolute"
          style={{
            top: "-20%", left: "-10%",
            width: "70%", height: "70%",
            borderRadius: "50%",
            background: "radial-gradient(circle, rgba(212,175,55,0.22) 0%, transparent 70%)",
            filter: "blur(80px)",
            pointerEvents: "none",
          }}
        />
        {/* Red orb bottom-right */}
        <div
          className="absolute"
          style={{
            bottom: "-20%", right: "-10%",
            width: "60%", height: "60%",
            borderRadius: "50%",
            background: "radial-gradient(circle, rgba(139,30,35,0.35) 0%, transparent 70%)",
            filter: "blur(100px)",
            pointerEvents: "none",
          }}
        />
        {/* Wheat orb center */}
        <div
          className="absolute"
          style={{
            top: "40%", right: "20%",
            width: "40%", height: "40%",
            borderRadius: "50%",
            background: "radial-gradient(circle, rgba(200,169,106,0.12) 0%, transparent 70%)",
            filter: "blur(60px)",
            pointerEvents: "none",
          }}
        />
        {/* Subtle dot pattern */}
        <div
          className="absolute inset-0"
          style={{
            opacity: 0.04,
            backgroundImage: `radial-gradient(circle, #D4AF37 1px, transparent 1px)`,
            backgroundSize: "32px 32px",
          }}
        />
        {/* Grain texture */}
        <div
          className="absolute inset-0 opacity-5 mix-blend-overlay"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
          }}
        />
      </motion.div>

      {/* ── CONTENT ── */}
      <motion.div
        className="relative z-10 container-custom pt-36 pb-20 w-full"
        style={{ opacity }}
      >
        <div style={{ maxWidth: "56rem" }}>
          {/* Badges */}
          <div className="flex flex-wrap gap-3 mb-10">
            {[
              { icon: Star, text: "Premium Quality" },
              { icon: Award, text: "ISO 22000 Certifié" },
              { icon: Leaf, text: "Depuis 1995" },
            ].map(({ icon: Icon, text }, i) => (
              <motion.div
                key={text}
                initial={{ y: 20 }}
                animate={{ y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 + i * 0.1 }}
                className="flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold"
                style={{
                  background: "rgba(255,255,255,0.08)",
                  border: "1px solid rgba(255,255,255,0.15)",
                  backdropFilter: "blur(8px)",
                  color: "rgba(255,255,255,0.9)",
                }}
              >
                <Icon className="h-3.5 w-3.5" style={{ color: GOLD }} />
                {text}
              </motion.div>
            ))}
          </div>

          {/* Title */}
          <div ref={titleRef} className="mb-6">
            <h1 className="font-serif font-black leading-none mb-2">
              <motion.div initial={{ y: 60 }} animate={{ y: 0 }} transition={{ duration: 0.9, delay: 0.2, ease: [0.19,1,0.22,1] }}>
                <span
                  className="block"
                  style={{ fontSize: "clamp(3rem,7vw,6rem)", color: "white" }}
                >
                  L&apos;Excellence
                </span>
              </motion.div>
              <motion.div initial={{ y: 60 }} animate={{ y: 0 }} transition={{ duration: 0.9, delay: 0.35, ease: [0.19,1,0.22,1] }}>
                <span
                  className="block gradient-text-gold"
                  style={{ fontSize: "clamp(3rem,7vw,6rem)" }}
                >
                  Céréalière
                </span>
              </motion.div>
              <motion.div initial={{ y: 20 }} animate={{ y: 0 }} transition={{ duration: 0.7, delay: 0.5 }} className="mt-3">
                <span
                  className="block font-sans font-light tracking-widest uppercase"
                  style={{ fontSize: "clamp(0.75rem,1.5vw,1.1rem)", color: "rgba(255,255,255,0.5)", letterSpacing: "0.25em" }}
                >
                  Moulin Ain Atiq · Chellah · Depuis 1995
                </span>
              </motion.div>
            </h1>
          </div>

          {/* Subtitle */}
          <motion.p
            initial={{ y: 20 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.7, delay: 0.65 }}
            className="text-lg md:text-xl max-w-2xl leading-relaxed mb-10"
            style={{ color: "rgba(255,255,255,0.65)" }}
          >
            Du grain sélectionné à la farine parfaite — nous façonnons la tradition
            marocaine avec l&apos;exigence des grandes maisons agroalimentaires.{" "}
            <span style={{ color: GOLD, fontWeight: 600 }}>30 ans d&apos;expertise</span>{" "}
            au service de votre art culinaire.
          </motion.p>

          {/* CTAs */}
          <motion.div initial={{ y: 20 }} animate={{ y: 0 }} transition={{ duration: 0.7, delay: 0.8 }} className="flex flex-wrap gap-4 mb-20">
            <Link
              href="/products"
              className="group flex items-center gap-2 px-8 py-4 rounded-full font-semibold text-white text-base transition-all duration-300 hover:-translate-y-0.5"
              style={{
                background: `linear-gradient(135deg, ${RED}, #6B1519)`,
                boxShadow: "0 6px 24px rgba(139,30,35,0.4)",
              }}
            >
              Découvrir nos produits
              <ChevronRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </Link>

            <Link
              href="/about"
              className="flex items-center gap-2 px-8 py-4 rounded-full font-semibold text-white text-base transition-all duration-300"
              style={{
                border: "2px solid rgba(255,255,255,0.3)",
                background: "transparent",
              }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.1)"; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.background = "transparent"; }}
            >
              Notre histoire
            </Link>

            <a
              href="https://www.youtube.com/watch?v=LXb3EKWsInQ"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 px-6 py-3 rounded-full font-medium text-sm text-white transition-all duration-300 hover:bg-white/15"
              style={{
                border: "1px solid rgba(255,255,255,0.15)",
                background: "rgba(255,255,255,0.05)",
              }}
            >
              <div
                className="w-10 h-10 rounded-full flex items-center justify-center"
                style={{ background: GOLD }}
              >
                <Play className="h-4 w-4 fill-current" style={{ color: "#3d2200" }} />
              </div>
              Voir le film
            </a>
          </motion.div>

          {/* Stats */}
          <motion.div initial={{ y: 20 }} animate={{ y: 0 }} transition={{ duration: 0.7, delay: 1.0 }} className="grid grid-cols-2 lg:grid-cols-4 gap-6 max-w-3xl">
            {[
              { value: "1995", label: "Fondé en" },
              { value: "500+", label: "Clients actifs" },
              { value: "120K T", label: "Capacité annuelle" },
              { value: "12", label: "Régions desservies" },
            ].map(({ value, label }) => (
              <div key={label}>
                <div
                  className="font-serif font-bold text-3xl"
                  style={{ color: GOLD }}
                >
                  {value}
                </div>
                <div
                  className="text-xs uppercase tracking-widest mt-1"
                  style={{ color: "rgba(255,255,255,0.45)" }}
                >
                  {label}
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </motion.div>

      {/* Vertical text deco */}
      <div
        className="hidden xl:flex absolute right-8 top-1/2 -translate-y-1/2 z-10 flex-col items-center gap-4"
      >
        <span
          className="text-xs font-medium tracking-widest uppercase"
          style={{
            writingMode: "vertical-rl",
            transform: "rotate(180deg)",
            color: "rgba(255,255,255,0.15)",
          }}
        >
          Qualité · Tradition · Innovation
        </span>
        <div
          className="w-px h-16"
          style={{ background: "linear-gradient(to bottom, transparent, rgba(212,175,55,0.4), transparent)" }}
        />
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
      >
        <span
          className="text-xs tracking-widest uppercase"
          style={{ color: "rgba(255,255,255,0.3)" }}
        >
          Défiler
        </span>
        <ArrowDown className="h-5 w-5" style={{ color: GOLD }} />
      </motion.div>

      {/* Bottom fade to cream */}
      <div
        className="absolute bottom-0 left-0 right-0 h-32 z-5 pointer-events-none"
        style={{ background: "linear-gradient(to top, #FAF7F0, transparent)" }}
      />
    </section>
  );
}
