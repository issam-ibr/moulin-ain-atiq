import type { Metadata } from "next";
import { CheckCircle, Award, FlaskConical, Shield, Star, Leaf } from "lucide-react";
import { siteConfig } from "@/data/site";
import { SlideUp, StaggerContainer, StaggerItem } from "@/components/animations/motion";
import CTA from "@/components/sections/CTA";

const RED = "#8B1E23";
const GOLD = "#D4AF37";

export const metadata: Metadata = {
  title: "Qualité & Certifications | Moulin Ain Atiq – Chellah",
  description: "ISO 22000:2018, HACCP, BRC Food Grade A – découvrez les certifications et engagements qualité de Moulin Ain Atiq.",
};

const iconMap: Record<string, React.ElementType> = { Shield, CheckCircle, Star, Award, Leaf };

export default function QualityPage() {
  return (
    <div className="min-h-screen" style={{ background: "white" }}>
      {/* Hero */}
      <section
        className="pt-40 pb-20 text-white relative overflow-hidden"
        style={{ background: `linear-gradient(135deg, ${RED} 0%, #3d0f12 100%)` }}
      >
        <div className="container-custom relative text-center">
          <h1 className="font-serif text-5xl lg:text-6xl font-bold mb-4">
            Notre engagement <span style={{ color: GOLD }}>Qualité</span>
          </h1>
          <p className="text-xl max-w-2xl mx-auto" style={{ color: "rgba(255,255,255,0.7)" }}>
            ISO 22000, HACCP, BRC Food Grade A — chaque produit Chellah répond aux normes
            internationales les plus exigeantes.
          </p>
        </div>
      </section>

      {/* Certifications */}
      <section className="py-20">
        <div className="container-custom">
          <SlideUp>
            <div className="text-center mb-16">
              <span
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold mb-4"
                style={{ background: "rgba(212,175,55,0.1)", color: "#8B6914" }}
              >
                <Award className="h-4 w-4" /> Nos Certifications
              </span>
              <h2 className="font-serif text-4xl font-bold" style={{ color: "#111827" }}>
                Reconnus par les organismes les plus exigeants
              </h2>
            </div>
          </SlideUp>

          <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" staggerDelay={0.1}>
            {siteConfig.certifications.map((cert) => {
              const Icon = iconMap[cert.icon] || Shield;
              return (
                <StaggerItem key={cert.name}>
                  <div
                    className="rounded-3xl p-8 card-hover text-center transition-all duration-300"
                    style={{
                      background: "white",
                      border: "1px solid #F0EAD6",
                      boxShadow: "0 2px 12px rgba(0,0,0,0.04)",
                    }}
                  >
                    <div
                      className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6"
                      style={{ background: "rgba(212,175,55,0.1)" }}
                    >
                      <Icon className="h-8 w-8" style={{ color: GOLD }} />
                    </div>
                    <h3 className="font-serif text-xl font-bold mb-2" style={{ color: "#111827" }}>{cert.name}</h3>
                    <p className="text-sm" style={{ color: "#6B7280" }}>{cert.description}</p>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerContainer>
        </div>
      </section>

      {/* Lab section */}
      <section className="py-20" style={{ background: "#FAF7F0" }}>
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <SlideUp>
              <div
                className="h-80 rounded-3xl flex items-center justify-center text-8xl"
                style={{ background: "linear-gradient(135deg, #DBEAFE, #CCFBF1)" }}
              >
                🔬
              </div>
            </SlideUp>
            <SlideUp delay={0.1}>
              <div>
                <span
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold mb-4"
                  style={{ background: "rgba(139,30,35,0.07)", color: RED }}
                >
                  <FlaskConical className="h-4 w-4" /> Notre Laboratoire
                </span>
                <h2 className="font-serif text-3xl font-bold mb-4" style={{ color: "#111827" }}>
                  Analyses en temps réel à chaque lot
                </h2>
                <p className="leading-relaxed mb-6" style={{ color: "#6B7280" }}>
                  Notre laboratoire interne équipé d&apos;alvéographes Chopin, analyseurs
                  NIR et rhéomètres procède à des contrôles systématiques sur chaque
                  lot produit avant mise en circulation.
                </p>
                <div className="space-y-3">
                  {[
                    "Teneur en protéines (NIR)",
                    "Force boulangère (W alvéogramme)",
                    "Humidité et cendres",
                    "Gluten humide et index de gluten",
                    "Granulométrie laser",
                    "Falling number (chute de Hagberg)",
                  ].map((item) => (
                    <div key={item} className="flex items-center gap-3 text-sm" style={{ color: "#374151" }}>
                      <CheckCircle className="h-4 w-4 flex-shrink-0" style={{ color: RED }} />
                      {item}
                    </div>
                  ))}
                </div>
              </div>
            </SlideUp>
          </div>
        </div>
      </section>

      <CTA />
    </div>
  );
}
