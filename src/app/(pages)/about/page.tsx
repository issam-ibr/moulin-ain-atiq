import type { Metadata } from "next";
import About from "@/components/sections/About";
import Stats from "@/components/sections/Stats";
import Process from "@/components/sections/Process";
import CTA from "@/components/sections/CTA";

export const metadata: Metadata = {
  title: "Notre Histoire – Moulin Ain Atiq depuis 1995",
  description: "Découvrez l'histoire de Moulin Ain Atiq – Chellah, leader marocain de la meunerie premium depuis 1995. Nos valeurs, notre équipe, notre processus.",
};

export default function AboutPage() {
  return (
    <>
      <div className="pt-24" style={{ background: "#FAF7F0" }} />
      <About />
      <Stats />
      <Process />
      <CTA />
    </>
  );
}
