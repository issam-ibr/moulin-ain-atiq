"use client";
import React from "react";
import { motion } from "framer-motion";
import { Award, Zap, Leaf, Shield, Star, Users, CheckCircle, ChevronRight } from "lucide-react";
import Link from "next/link";
import { SlideRight, SlideLeft, SlideUp, StaggerContainer, StaggerItem } from "@/components/animations/motion";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/data/site";

const RED = "#8B1E23";
const GOLD = "#D4AF37";

const iconMap: Record<string, React.ElementType> = {
  Star, Lightbulb: Zap, Leaf, Shield, Award, Zap, Users,
};

const timeline = [
  { year: "1995", title: "Fondation", desc: "Création du Moulin Ain Atiq à Témara par la famille fondatrice. La marque Chellah est lancée." },
  { year: "2002", title: "Expansion", desc: "Doublement de la capacité et premières lignes d'ensachage automatique." },
  { year: "2008", title: "Certification ISO", desc: "Première meunerie marocaine à obtenir la certification ISO 22000." },
  { year: "2015", title: "Innovation R&D", desc: "Création du laboratoire de recherche. Lancement des Farines Spéciales." },
  { year: "2020", title: "Modernisation", desc: "50M MAD investis dans la modernisation industrielle haute précision." },
  { year: "2024", title: "Leadership", desc: "Référence du secteur meunerie premium au Maroc." },
];

export default function About() {
  return (
    <section className="py-24 lg:py-32 overflow-hidden" style={{ background: "white" }}>
      <div className="container-custom">
        {/* Header */}
        <div className="text-center mb-20">
          <SlideUp>
            <span
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold mb-4"
              style={{ background: "rgba(139,30,35,0.07)", color: RED }}
            >
              <Award className="h-4 w-4" /> Notre Histoire
            </span>
          </SlideUp>
          <SlideUp delay={0.1}>
            <h2 className="font-serif text-4xl lg:text-5xl font-bold mb-4" style={{ color: "#111827" }}>
              Trois décennies de{" "}
              <span className="gradient-text">passion céréalière</span>
            </h2>
          </SlideUp>
          <SlideUp delay={0.2}>
            <p className="max-w-2xl mx-auto text-lg" style={{ color: "#6B7280" }}>
              Depuis 1995, Moulin Ain Atiq forge son excellence à travers un engagement
              total envers la qualité, la tradition marocaine et l&apos;innovation continue.
            </p>
          </SlideUp>
        </div>

        {/* Story */}
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-28">
          <SlideRight>
            <div className="relative">
              <div
                className="relative h-[500px] rounded-3xl overflow-hidden flex items-center justify-center"
                style={{ background: "linear-gradient(135deg, #FEF3C7, #FED7AA)" }}
              >
                <div className="text-center flex flex-col items-center justify-center">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/logo-chellah.svg"
                    alt="Chellah – Moulin Ain Atiq"
                    width={200}
                    height={220}
                    className="w-48 h-48 object-contain mb-4 drop-shadow-xl"
                  />
                  <div className="font-serif text-2xl font-bold" style={{ color: "#78350f" }}>Moulin Ain Atiq</div>
                  <div style={{ color: "#92400e" }}>Chellah · Témara · Maroc</div>
                </div>
                <div className="absolute top-6 left-6">
                  <span className="px-3 py-1.5 rounded-full text-xs font-semibold text-white" style={{ background: RED }}>
                    Certifié ISO 22000
                  </span>
                </div>
              </div>
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute bottom-4 right-4 rounded-2xl p-5 text-white lg:-bottom-8 lg:-right-8 lg:p-6"
                style={{ background: `linear-gradient(135deg, ${RED}, #6B1519)`, boxShadow: "0 8px 30px rgba(139,30,35,0.3)" }}
              >
                <div className="text-3xl lg:text-4xl font-serif font-bold" style={{ color: GOLD }}>30+</div>
                <div className="text-xs lg:text-sm mt-1 opacity-80">Années d&apos;expertise</div>
              </motion.div>
              <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                className="absolute top-4 left-4 rounded-2xl p-4 bg-white lg:-top-8 lg:-left-8 lg:p-5"
                style={{ boxShadow: "0 8px 30px rgba(0,0,0,0.1)", border: "1px solid #F0EAD6" }}
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full flex items-center justify-center" style={{ background: "rgba(212,175,55,0.15)" }}>
                    <Star className="h-5 w-5 fill-current" style={{ color: GOLD }} />
                  </div>
                  <div>
                    <div className="font-bold text-lg" style={{ color: "#111827" }}>98%</div>
                    <div className="text-xs" style={{ color: "#9CA3AF" }}>Satisfaction client</div>
                  </div>
                </div>
              </motion.div>
            </div>
          </SlideRight>

          <SlideLeft>
            <div className="space-y-6">
              <div className="flex items-center gap-3">
                <div className="divider-gold" />
                <span className="text-sm font-semibold uppercase tracking-wider" style={{ color: GOLD }}>Fondé en 1995</span>
              </div>
              <h3 className="font-serif text-3xl lg:text-4xl font-bold leading-tight" style={{ color: "#111827" }}>
                De la passion à l&apos;excellence — une histoire marocaine
              </h3>
              <p className="leading-relaxed" style={{ color: "#6B7280" }}>
                Moulin à Témara. Nous consacrons notre temps, notre énergie et nos cœurs
                à fournir à nos clients des produits céréaliers nutritifs, de la plus haute
                qualité. Fondée en 1995, nous sommes experts dans la production de farine.
              </p>
              <p className="leading-relaxed" style={{ color: "#6B7280" }}>
                Nous transformons le blé et créons une gamme de produits à partir de
                matières premières de la plus haute qualité — pour les artisans boulangers,
                pâtissiers et les familles marocaines.
              </p>
              <div className="grid grid-cols-2 gap-4 pt-4">
                {[
                  { value: "120 000 T", label: "Production annuelle" },
                  { value: "500+", label: "Clients partenaires" },
                  { value: "12", label: "Régions couvertes" },
                  { value: "5", label: "Certifications" },
                ].map(({ value, label }) => (
                  <div key={label} className="rounded-2xl p-4" style={{ background: "#FAF7F0" }}>
                    <div className="font-serif text-2xl font-bold" style={{ color: RED }}>{value}</div>
                    <div className="text-sm mt-1" style={{ color: "#9CA3AF" }}>{label}</div>
                  </div>
                ))}
              </div>
              <Button size="lg" asChild>
                <Link href="/about">
                  En savoir plus <ChevronRight className="h-4 w-4" />
                </Link>
              </Button>
            </div>
          </SlideLeft>
        </div>

        {/* Values */}
        <div className="mb-28">
          <div className="text-center mb-12">
            <SlideUp>
              <h3 className="font-serif text-3xl lg:text-4xl font-bold" style={{ color: "#111827" }}>
                Nos valeurs fondatrices
              </h3>
            </SlideUp>
          </div>
          <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" staggerDelay={0.08}>
            {siteConfig.values.map((value) => {
              const Icon = iconMap[value.icon] || Star;
              return (
                <StaggerItem key={value.title}>
                  <div
                    className="group rounded-2xl p-6 transition-all duration-300 card-hover"
                    style={{ background: "white", border: "1px solid #F0EAD6" }}
                    onMouseEnter={(e) => {
                      const icon = e.currentTarget.querySelector(".val-icon") as HTMLElement;
                      if (icon) { icon.style.background = RED; }
                    }}
                    onMouseLeave={(e) => {
                      const icon = e.currentTarget.querySelector(".val-icon") as HTMLElement;
                      if (icon) { icon.style.background = "rgba(139,30,35,0.07)"; }
                    }}
                  >
                    <div
                      className="val-icon w-12 h-12 rounded-xl flex items-center justify-center mb-4 transition-all duration-300"
                      style={{ background: "rgba(139,30,35,0.07)" }}
                    >
                      <Icon className="h-6 w-6" style={{ color: RED }} />
                    </div>
                    <h4 className="font-serif text-lg font-bold mb-2" style={{ color: "#111827" }}>{value.title}</h4>
                    <p className="text-sm leading-relaxed" style={{ color: "#6B7280" }}>{value.description}</p>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerContainer>
        </div>

        {/* Timeline */}
        <div>
          <div className="text-center mb-12">
            <SlideUp>
              <h3 className="font-serif text-3xl lg:text-4xl font-bold mb-4" style={{ color: "#111827" }}>
                Notre parcours d&apos;excellence
              </h3>
            </SlideUp>
          </div>
          <div className="relative">
            <div
              className="absolute left-1/2 -translate-x-px top-0 bottom-0 w-0.5 hidden lg:block"
              style={{ background: `linear-gradient(to bottom, ${GOLD}, ${RED}, ${GOLD})` }}
            />
            <div className="space-y-8 lg:space-y-0">
              {timeline.map((item, i) => (
                <SlideUp key={item.year} delay={i * 0.1}>
                  <div className={`relative lg:grid lg:grid-cols-2 lg:gap-12`}>
                    <div className={`${i % 2 === 0 ? "lg:text-right lg:pr-12" : "lg:col-start-2 lg:pl-12"}`}>
                      <div
                        className="rounded-2xl p-6 transition-shadow hover:shadow-lg"
                        style={{ background: "white", border: "1px solid #F0EAD6" }}
                      >
                        <div className={`flex items-center gap-3 mb-3 ${i % 2 === 0 ? "lg:flex-row-reverse" : ""}`}>
                          <span
                            className="px-3 py-1 rounded-full text-xs font-bold text-white"
                            style={{ background: i % 2 === 0 ? RED : GOLD, color: i % 2 === 0 ? "white" : "#3d2200" }}
                          >
                            {item.year}
                          </span>
                          <h4 className="font-serif text-lg font-bold" style={{ color: "#111827" }}>{item.title}</h4>
                        </div>
                        <p className="text-sm" style={{ color: "#6B7280" }}>{item.desc}</p>
                      </div>
                    </div>
                    <div
                      className="absolute left-1/2 -translate-x-1/2 top-6 w-4 h-4 rounded-full border-4 border-white hidden lg:block"
                      style={{ background: GOLD, boxShadow: "0 2px 8px rgba(212,175,55,0.4)" }}
                    />
                  </div>
                </SlideUp>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
