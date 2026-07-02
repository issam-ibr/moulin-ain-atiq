"use client";
import React from "react";
import Link from "next/link";
import { Phone, Mail, MapPin, ArrowRight, ArrowUp, Send } from "lucide-react";
import { siteConfig } from "@/data/site";
import { Button } from "@/components/ui/button";

const RED = "#8B1E23";
const GOLD = "#D4AF37";

const footerLinks = {
  products: [
    { href: "/products/farine-patisserie-t45", label: "Farine T45 Pâtisserie" },
    { href: "/products/farine-boulangerie-t55", label: "Farine T55 Boulangerie" },
    { href: "/products/semoule-fine-extra", label: "Semoule Fine Extra" },
    { href: "/products/farine-khobz", label: "Farine Khobz" },
    { href: "/products", label: "Tous nos produits" },
  ],
  company: [
    { href: "/about", label: "Notre histoire" },
    { href: "/quality", label: "Qualité & Certifications" },
    { href: "/about#process", label: "Notre processus" },
    { href: "/contact", label: "Carrières" },
  ],
  resources: [
    { href: "/blog", label: "Actualités" },
    { href: "/faq", label: "FAQ" },
    { href: "/contact", label: "Nous contacter" },
  ],
};

export default function Footer() {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <footer className="relative overflow-hidden" style={{ background: "#0d0d0d", color: "#9CA3AF" }}>
      {/* Background pattern */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none'%3E%3Cg fill='%23D4AF37' fill-opacity='0.02'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}
      />

      {/* Newsletter Band */}
      <div className="relative" style={{ borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
        <div className="container-custom py-12">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
            <div className="text-center lg:text-left">
              <h3 className="font-serif text-2xl font-bold text-white mb-2">
                Restez informé de nos actualités
              </h3>
              <p className="text-sm" style={{ color: "#6B7280" }}>
                Recettes, nouveaux produits, promotions — dans votre boîte mail.
              </p>
            </div>
            <form className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto" onSubmit={(e) => e.preventDefault()}>
              <input
                type="email"
                placeholder="votre@email.com"
                className="w-full sm:flex-1 lg:w-72 px-4 py-3 rounded-full text-white text-sm placeholder:text-gray-500 outline-none"
                style={{
                  background: "rgba(255,255,255,0.06)",
                  border: "1px solid rgba(255,255,255,0.1)",
                }}
                onFocus={(e) => { (e.currentTarget as HTMLElement).style.borderColor = GOLD; }}
                onBlur={(e) => { (e.currentTarget as HTMLElement).style.borderColor = "rgba(255,255,255,0.1)"; }}
              />
              <Button size="default" className="w-full sm:w-auto flex-shrink-0">
                <Send className="h-4 w-4" />
                S&apos;abonner
              </Button>
            </form>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="relative container-custom py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-10">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-3 mb-6">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/logo-chellah.svg" alt="Chellah" width={52} height={52} className="w-13 h-13 object-contain" />
              <div>
                <div className="font-serif font-bold text-lg text-white leading-tight">Moulin Ain Atiq</div>
                <div className="text-xs tracking-widest uppercase" style={{ color: GOLD }}>Chellah ✦ Since 1995</div>
              </div>
            </Link>
            <p className="text-sm leading-relaxed mb-6" style={{ color: "#6B7280" }}>
              Minoterie familiale marocaine fondée en 1995, leader en production
              de farines et semoules. Basée à Témara.
            </p>
            <div className="space-y-3 text-sm">
              {[
                { icon: Phone, text: siteConfig.contact.phone, href: `tel:${siteConfig.contact.phone}` },
                { icon: Mail, text: siteConfig.contact.email, href: `mailto:${siteConfig.contact.email}` },
                { icon: MapPin, text: "Moulin Ain Atiq, Témara, Maroc", href: "https://www.google.com/maps/place/Moulin+Ain+Atiq/@33.8980945,-6.9387091,17z" },
              ].map(({ icon: Icon, text, href }) => (
                <div key={text} className="flex items-start gap-3" style={{ color: "#6B7280" }}>
                  <Icon className="h-4 w-4 mt-0.5 flex-shrink-0" style={{ color: GOLD }} />
                  {href ? (
                    <a href={href} className="hover:text-white transition-colors text-sm">{text}</a>
                  ) : (
                    <span className="text-sm">{text}</span>
                  )}
                </div>
              ))}
            </div>
            <div className="flex gap-3 mt-6">
              {[
                { label: "f", name: "Facebook", href: "https://www.facebook.com/moulin.ain.atiq" },
                { label: "in", name: "Instagram", href: "https://instagram.com/moulin-ain-atiq" },
                { label: "li", name: "LinkedIn", href: "https://www.linkedin.com/company/moulin-ain-atiq" },
                { label: "▶", name: "YouTube", href: "https://youtube.com/@moulin-ain-atiq" },
              ].map(({ label, name, href }) => (
                <a
                  key={name}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={name}
                  className="w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold transition-all duration-200"
                  style={{ background: "rgba(255,255,255,0.07)", color: "#9CA3AF" }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLElement).style.background = RED;
                    (e.currentTarget as HTMLElement).style.color = "white";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.07)";
                    (e.currentTarget as HTMLElement).style.color = "#9CA3AF";
                  }}
                >
                  {label}
                </a>
              ))}
            </div>
          </div>

          {/* Link Columns */}
          {[
            { title: "Nos Produits", links: footerLinks.products },
            { title: "La Société", links: footerLinks.company },
            { title: "Ressources", links: footerLinks.resources },
          ].map(({ title, links }) => (
            <div key={title}>
              <h4
                className="text-white font-semibold text-sm uppercase tracking-wider mb-4 pb-2"
                style={{ borderBottom: "1px solid rgba(255,255,255,0.08)" }}
              >
                {title}
              </h4>
              <ul className="space-y-2.5">
                {links.map(({ href, label }) => (
                  <li key={label}>
                    <Link
                      href={href}
                      className="text-sm flex items-center gap-1 group transition-colors"
                      style={{ color: "#6B7280" }}
                    >
                      <ArrowRight
                        className="h-3 w-3 opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all"
                        style={{ color: GOLD }}
                      />
                      <span className="group-hover:text-white transition-colors">{label}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Bar */}
      <div
        className="relative"
        style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}
      >
        <div className="container-custom py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm" style={{ color: "#4B5563" }}>
            © {new Date().getFullYear()} Moulin Ain Atiq – Chellah. Tous droits réservés.
          </p>
          <div className="flex items-center gap-4 text-xs" style={{ color: "#374151" }}>
            {[
              { href: "/legal/mentions", label: "Mentions légales" },
              { href: "/legal/privacy", label: "Confidentialité" },
              { href: "/legal/cookies", label: "Cookies" },
            ].map(({ href, label }) => (
              <Link key={href} href={href} className="hover:text-gray-400 transition-colors">{label}</Link>
            ))}
          </div>
          <button
            onClick={scrollToTop}
            className="w-9 h-9 rounded-full flex items-center justify-center transition-all duration-200 group"
            style={{ background: "rgba(139,30,35,0.25)", color: GOLD }}
            onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.background = RED; (e.currentTarget as HTMLElement).style.color = "white"; }}
            onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.background = "rgba(139,30,35,0.25)"; (e.currentTarget as HTMLElement).style.color = GOLD; }}
            aria-label="Retour en haut"
          >
            <ArrowUp className="h-4 w-4" />
          </button>
        </div>
      </div>
    </footer>
  );
}
