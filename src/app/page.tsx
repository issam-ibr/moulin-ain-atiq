import type { Metadata } from "next";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Products from "@/components/sections/Products";
import Stats from "@/components/sections/Stats";
import Process from "@/components/sections/Process";
import WhyChoose from "@/components/sections/WhyChoose";
import Testimonials from "@/components/sections/Testimonials";
import Partners from "@/components/sections/Partners";
import Blog from "@/components/sections/Blog";
import FAQ from "@/components/sections/FAQ";
import CTA from "@/components/sections/CTA";

export const metadata: Metadata = {
  title: "Moulin Ain Atiq – Chellah | Farines & Semoules Premium depuis 1995",
  description:
    "Moulin Ain Atiq – Chellah, leader marocain dans la production de farines et semoules premium. ISO 22000 certifié. Farine T45, T55, Semoule Fine Extra – excellence depuis 1995.",
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <About />
      <Products limit={6} />
      <Stats />
      <Process />
      <WhyChoose />
      <Testimonials />
      <Partners />
      <Blog />
      <FAQ />
      <CTA />
    </>
  );
}
