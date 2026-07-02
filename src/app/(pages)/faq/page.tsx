import type { Metadata } from "next";
import FAQ from "@/components/sections/FAQ";
import CTA from "@/components/sections/CTA";

export const metadata: Metadata = {
  title: "FAQ – Questions Fréquentes | Moulin Ain Atiq",
  description: "Trouvez les réponses à toutes vos questions sur nos farines, semoules, processus de production et nos services.",
};

export default function FAQPage() {
  return (
    <>
      <div className="pt-28" style={{ background: "#FAF7F0" }}>
        <div className="container-custom py-12 text-center">
          <h1 className="font-serif text-5xl font-bold" style={{ color: "#111827" }}>
            Questions fréquentes
          </h1>
          <p className="mt-4 text-lg max-w-xl mx-auto" style={{ color: "#6B7280" }}>
            Tout ce que vous voulez savoir sur nos produits et services.
          </p>
        </div>
      </div>
      <FAQ />
      <CTA />
    </>
  );
}
