"use client";
import React from "react";
import Link from "next/link";
import { Shield, FlaskConical, Award, Truck, Leaf, Zap, Users, CheckCircle, Star } from "lucide-react";
import { SlideUp, StaggerContainer, StaggerItem } from "@/components/animations/motion";
import { Button } from "@/components/ui/button";

const RED = "#8B1E23";
const GOLD = "#D4AF37";

const reasons = [
  { icon: Shield, title: "Qualité certifiée", desc: "ISO 22000:2018, HACCP, BRC Food Grade A. Chaque lot analysé.", color: RED, bg: "rgba(139,30,35,0.06)" },
  { icon: FlaskConical, title: "Laboratoire R&D", desc: "Analyses en temps réel : protéines, alvéogramme, granulométrie.", color: GOLD, bg: "rgba(212,175,55,0.08)" },
  { icon: Award, title: "30 ans d'expertise", desc: "Des meuniers passionnés qui maîtrisent chaque nuance du grain.", color: RED, bg: "rgba(139,30,35,0.06)" },
  { icon: Truck, title: "Livraison nationale", desc: "Flotte propre, 12 régions couvertes. 24-48h dans les grandes villes.", color: GOLD, bg: "rgba(212,175,55,0.08)" },
  { icon: Leaf, title: "Éco-responsable", desc: "Blé sélectionné auprès d'agriculteurs certifiés agriculture durable.", color: RED, bg: "rgba(139,30,35,0.06)" },
  { icon: Zap, title: "Innovation continue", desc: "Nouvelles farines spéciales, formulations sur mesure sur demande.", color: GOLD, bg: "rgba(212,175,55,0.08)" },
  { icon: Users, title: "Support expert", desc: "Conseils techniques gratuits de nos meuniers pour vos recettes.", color: RED, bg: "rgba(139,30,35,0.06)" },
  { icon: CheckCircle, title: "Traçabilité totale", desc: "Du champ à l'emballage : traçabilité lot par lot complète.", color: GOLD, bg: "rgba(212,175,55,0.08)" },
];

export default function WhyChoose() {
  return (
    <section className="py-24 lg:py-32 overflow-hidden relative" style={{ background: "white" }}>
      <div
        className="absolute top-0 right-0 w-1/3 h-full pointer-events-none"
        style={{ background: "linear-gradient(to left, rgba(250,247,240,0.6), transparent)" }}
      />

      <div className="container-custom relative">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left */}
          <div>
            <SlideUp>
              <span
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold mb-6"
                style={{ background: "rgba(212,175,55,0.1)", color: "#8B6914" }}
              >
                <Star className="h-4 w-4" /> Pourquoi Chellah ?
              </span>
            </SlideUp>
            <SlideUp delay={0.1}>
              <h2 className="font-serif text-4xl lg:text-5xl font-bold mb-6 leading-tight" style={{ color: "#111827" }}>
                L&apos;excellence que votre{" "}
                <span className="gradient-text">métier</span>{" "}
                mérite
              </h2>
            </SlideUp>
            <SlideUp delay={0.2}>
              <p className="text-lg leading-relaxed mb-8" style={{ color: "#6B7280" }}>
                Qu&apos;il s&apos;agisse d&apos;une boulangerie artisanale, d&apos;une grande industrie
                ou d&apos;une chaîne hôtelière, Chellah s&apos;adapte à vos exigences.
              </p>
            </SlideUp>
            <SlideUp delay={0.3}>
              <div className="space-y-4 mb-8">
                {[
                  "Farine à protéines constantes lot à lot",
                  "Livraison ponctuelle garantie contractuellement",
                  "Formulations personnalisées sur demande",
                  "Accompagnement technique de nos experts",
                ].map((promise, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div
                      className="w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0"
                      style={{ background: RED }}
                    >
                      <CheckCircle className="h-3.5 w-3.5 text-white" />
                    </div>
                    <span className="font-medium" style={{ color: "#374151" }}>{promise}</span>
                  </div>
                ))}
              </div>
            </SlideUp>
            <SlideUp delay={0.4}>
              <div className="flex gap-4">
                <Button size="lg" asChild>
                  <Link href="/contact">Demander un devis</Link>
                </Button>
                <Button size="lg" variant="outline" asChild>
                  <Link href="/quality">Nos certifications</Link>
                </Button>
              </div>
            </SlideUp>
          </div>

          {/* Right grid */}
          <StaggerContainer className="grid grid-cols-2 gap-4" staggerDelay={0.06}>
            {reasons.map((reason) => {
              const Icon = reason.icon;
              return (
                <StaggerItem key={reason.title}>
                  <div
                    className="rounded-2xl p-5 transition-all duration-300 card-hover"
                    style={{ background: reason.bg, border: "1px solid transparent" }}
                    onMouseEnter={(e) => {
                      (e.currentTarget as HTMLElement).style.borderColor = "rgba(139,30,35,0.15)";
                    }}
                    onMouseLeave={(e) => {
                      (e.currentTarget as HTMLElement).style.borderColor = "transparent";
                    }}
                  >
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center mb-3"
                      style={{ background: reason.color + "18" }}
                    >
                      <Icon className="h-5 w-5" style={{ color: reason.color }} />
                    </div>
                    <h4 className="font-semibold text-sm mb-1.5" style={{ color: "#111827" }}>{reason.title}</h4>
                    <p className="text-xs leading-relaxed" style={{ color: "#6B7280" }}>{reason.desc}</p>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerContainer>
        </div>
      </div>
    </section>
  );
}
