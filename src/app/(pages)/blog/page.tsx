import type { Metadata } from "next";
import Blog from "@/components/sections/Blog";
import CTA from "@/components/sections/CTA";

export const metadata: Metadata = {
  title: "Actualités & Recettes | Moulin Ain Atiq – Chellah",
  description: "Actualités, conseils de meuniers et recettes exclusives de Moulin Ain Atiq – Chellah.",
};

export default function BlogPage() {
  return (
    <>
      <div className="pt-28" style={{ background: "#FAF7F0" }}>
        <div className="container-custom py-12 text-center">
          <h1 className="font-serif text-5xl font-bold" style={{ color: "#111827" }}>
            Actualités &amp; Recettes
          </h1>
          <p className="mt-4 text-lg" style={{ color: "#6B7280" }}>
            Conseils de meuniers, recettes exclusives et innovations Chellah.
          </p>
        </div>
      </div>
      <Blog />
      <CTA />
    </>
  );
}
