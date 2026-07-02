"use client";
import React, { useState } from "react";
import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Phone, Mail, MapPin, Clock, Send, CheckCircle2, ChevronRight } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/data/site";
import { SlideRight, SlideLeft } from "@/components/animations/motion";

const RED = "#8B1E23";
const GOLD = "#D4AF37";

const schema = z.object({
  name: z.string().min(2, "Nom requis (minimum 2 caractères)"),
  company: z.string().optional(),
  email: z.string().email("Email invalide"),
  phone: z.string().min(8, "Téléphone requis"),
  subject: z.string().min(2, "Sujet requis"),
  productInterest: z.string().optional(),
  message: z.string().min(20, "Message trop court (minimum 20 caractères)"),
});

type FormData = z.infer<typeof schema>;

const inputStyle: React.CSSProperties = {
  width: "100%",
  padding: "12px 16px",
  borderRadius: "12px",
  border: "1px solid #E5E7EB",
  fontSize: "14px",
  outline: "none",
  transition: "border-color 0.2s",
  background: "white",
  color: "#111827",
};

const inputErrorStyle: React.CSSProperties = { ...inputStyle, borderColor: "#F87171" };

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<FormData>({ resolver: zodResolver(schema) });

  const onSubmit = async (data: FormData) => {
    await new Promise((r) => setTimeout(r, 1500));
    console.log("Form data:", data);
    setSubmitted(true);
    reset();
  };

  return (
    <div className="min-h-screen" style={{ background: "white" }}>
      {/* Hero */}
      <section
        className="pt-40 pb-20 relative overflow-hidden"
        style={{ background: `linear-gradient(135deg, ${RED} 0%, #6B1519 100%)` }}
      >
        <div
          className="absolute inset-0 opacity-10 pointer-events-none"
          style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none'%3E%3Cg fill='%23FFFFFF' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")` }}
        />
        <div className="container-custom relative text-center">
          <nav className="flex justify-center items-center gap-2 text-sm mb-6" style={{ color: "rgba(255,255,255,0.6)" }}>
            <Link href="/" className="hover:text-white transition-colors">Accueil</Link>
            <ChevronRight className="h-3 w-3" />
            <span className="text-white">Contact</span>
          </nav>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <h1 className="font-serif text-5xl lg:text-6xl font-bold text-white mb-4">
              Parlons de votre <span style={{ color: GOLD }}>projet</span>
            </h1>
            <p className="text-xl max-w-2xl mx-auto" style={{ color: "rgba(255,255,255,0.7)" }}>
              Notre équipe commerciale et technique est disponible pour vous conseiller et vous accompagner.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20">
        <div className="container-custom">
          <div className="grid lg:grid-cols-5 gap-12">
            {/* Left: Info */}
            <div className="lg:col-span-2 space-y-4">
              <SlideRight>
                <h2 className="font-serif text-2xl font-bold mb-6" style={{ color: "#111827" }}>
                  Informations de contact
                </h2>
              </SlideRight>
              {[
                { icon: Phone, title: "Téléphone", value: siteConfig.contact.phone, href: `tel:${siteConfig.contact.phone}` },
                { icon: Mail, title: "Email", value: siteConfig.contact.email, href: `mailto:${siteConfig.contact.email}` },
                { icon: MapPin, title: "Adresse", value: "Moulin Ain Atiq, Témara, Maroc", href: "#map" },
                { icon: Clock, title: "Horaires", value: siteConfig.contact.hours, href: undefined },
              ].map(({ icon: Icon, title, value, href }, i) => (
                <SlideRight key={title} delay={i * 0.1}>
                  <div
                    className="flex gap-4 p-5 rounded-2xl transition-shadow"
                    style={{ background: "#FAF7F0", border: "1px solid #F0EAD6" }}
                  >
                    <div
                      className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                      style={{ background: RED }}
                    >
                      <Icon className="h-5 w-5 text-white" />
                    </div>
                    <div>
                      <div className="text-xs font-semibold uppercase tracking-wider mb-0.5" style={{ color: "#9CA3AF" }}>{title}</div>
                      {href ? (
                        <a
                          href={href}
                          className="text-sm font-medium transition-colors"
                          style={{ color: "#374151" }}
                          onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.color = RED; }}
                          onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.color = "#374151"; }}
                        >
                          {value}
                        </a>
                      ) : (
                        <p className="text-sm font-medium" style={{ color: "#374151" }}>{value}</p>
                      )}
                    </div>
                  </div>
                </SlideRight>
              ))}

              {/* Google Maps embed */}
              <SlideRight delay={0.4}>
                <div id="map" className="rounded-2xl overflow-hidden" style={{ border: "1px solid #F0EAD6", boxShadow: "0 4px 16px rgba(0,0,0,0.08)" }}>
                  <iframe
                    title="Moulin Ain Atiq – Témara"
                    src="https://maps.google.com/maps?q=33.8980945,-6.9387091&z=16&output=embed"
                    width="100%"
                    height="220"
                    style={{ border: 0, display: "block" }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                  <div
                    className="flex items-center gap-3 px-4 py-3"
                    style={{ background: "#FAF7F0", borderTop: "1px solid #F0EAD6" }}
                  >
                    <span className="text-lg">📍</span>
                    <div>
                      <div className="text-xs font-semibold" style={{ color: "#111827" }}>Moulin Ain Atiq – Chellah</div>
                      <div className="text-xs" style={{ color: "#6B7280" }}>Témara, Rabat-Salé-Kénitra, Maroc</div>
                    </div>
                    <a
                      href="https://www.google.com/maps/place/Moulin+Ain+Atiq/@33.8980945,-6.9387091,17z"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="ml-auto text-xs font-semibold transition-colors"
                      style={{ color: RED }}
                      onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.opacity = "0.7"; }}
                      onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.opacity = "1"; }}
                    >
                      Ouvrir dans Maps →
                    </a>
                  </div>
                </div>
              </SlideRight>
            </div>

            {/* Right: Form */}
            <div className="lg:col-span-3">
              <SlideLeft>
                {submitted ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-16 px-8 rounded-3xl"
                    style={{ background: "#FAF7F0", border: "1px solid #F0EAD6" }}
                  >
                    <div className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6" style={{ background: "#D1FAE5" }}>
                      <CheckCircle2 className="h-10 w-10" style={{ color: "#059669" }} />
                    </div>
                    <h3 className="font-serif text-3xl font-bold mb-3" style={{ color: "#111827" }}>Message envoyé !</h3>
                    <p className="mb-8" style={{ color: "#6B7280" }}>Notre équipe vous recontactera dans les 24 heures ouvrables.</p>
                    <Button onClick={() => setSubmitted(false)}>Envoyer un autre message</Button>
                  </motion.div>
                ) : (
                  <form
                    onSubmit={handleSubmit(onSubmit)}
                    className="rounded-3xl p-8"
                    style={{ background: "white", border: "1px solid #F0EAD6", boxShadow: "0 4px 24px rgba(0,0,0,0.06)" }}
                  >
                    <h2 className="font-serif text-2xl font-bold mb-8" style={{ color: "#111827" }}>
                      Envoyez-nous un message
                    </h2>

                    <div className="grid sm:grid-cols-2 gap-4 mb-4">
                      <div>
                        <label className="text-sm font-medium block mb-1.5" style={{ color: "#374151" }}>Nom complet *</label>
                        <input
                          {...register("name")}
                          style={errors.name ? inputErrorStyle : inputStyle}
                          placeholder="Mohammed Alami"
                          onFocus={(e) => { if (!errors.name) (e.currentTarget as HTMLElement).style.borderColor = RED; }}
                          onBlur={(e) => { if (!errors.name) (e.currentTarget as HTMLElement).style.borderColor = "#E5E7EB"; }}
                        />
                        {errors.name && <p className="text-xs mt-1" style={{ color: "#EF4444" }}>{errors.name.message}</p>}
                      </div>
                      <div>
                        <label className="text-sm font-medium block mb-1.5" style={{ color: "#374151" }}>Entreprise</label>
                        <input
                          {...register("company")}
                          style={inputStyle}
                          placeholder="Votre société"
                          onFocus={(e) => { (e.currentTarget as HTMLElement).style.borderColor = RED; }}
                          onBlur={(e) => { (e.currentTarget as HTMLElement).style.borderColor = "#E5E7EB"; }}
                        />
                      </div>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-4 mb-4">
                      <div>
                        <label className="text-sm font-medium block mb-1.5" style={{ color: "#374151" }}>Email *</label>
                        <input
                          {...register("email")}
                          type="email"
                          style={errors.email ? inputErrorStyle : inputStyle}
                          placeholder="email@exemple.com"
                          onFocus={(e) => { if (!errors.email) (e.currentTarget as HTMLElement).style.borderColor = RED; }}
                          onBlur={(e) => { if (!errors.email) (e.currentTarget as HTMLElement).style.borderColor = "#E5E7EB"; }}
                        />
                        {errors.email && <p className="text-xs mt-1" style={{ color: "#EF4444" }}>{errors.email.message}</p>}
                      </div>
                      <div>
                        <label className="text-sm font-medium block mb-1.5" style={{ color: "#374151" }}>Téléphone *</label>
                        <input
                          {...register("phone")}
                          style={errors.phone ? inputErrorStyle : inputStyle}
                          placeholder="+212 6XX XX XX XX"
                          onFocus={(e) => { if (!errors.phone) (e.currentTarget as HTMLElement).style.borderColor = RED; }}
                          onBlur={(e) => { if (!errors.phone) (e.currentTarget as HTMLElement).style.borderColor = "#E5E7EB"; }}
                        />
                        {errors.phone && <p className="text-xs mt-1" style={{ color: "#EF4444" }}>{errors.phone.message}</p>}
                      </div>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-4 mb-4">
                      <div>
                        <label className="text-sm font-medium block mb-1.5" style={{ color: "#374151" }}>Sujet *</label>
                        <input
                          {...register("subject")}
                          style={errors.subject ? inputErrorStyle : inputStyle}
                          placeholder="Demande de devis"
                          onFocus={(e) => { if (!errors.subject) (e.currentTarget as HTMLElement).style.borderColor = RED; }}
                          onBlur={(e) => { if (!errors.subject) (e.currentTarget as HTMLElement).style.borderColor = "#E5E7EB"; }}
                        />
                        {errors.subject && <p className="text-xs mt-1" style={{ color: "#EF4444" }}>{errors.subject.message}</p>}
                      </div>
                      <div>
                        <label className="text-sm font-medium block mb-1.5" style={{ color: "#374151" }}>Produit concerné</label>
                        <select
                          {...register("productInterest")}
                          style={inputStyle}
                          onFocus={(e) => { (e.currentTarget as HTMLElement).style.borderColor = RED; }}
                          onBlur={(e) => { (e.currentTarget as HTMLElement).style.borderColor = "#E5E7EB"; }}
                        >
                          <option value="">-- Choisir --</option>
                          <option>Farine T45 Pâtisserie</option>
                          <option>Farine T55 Boulangerie</option>
                          <option>Farine Complète T110</option>
                          <option>Semoule Fine Extra</option>
                          <option>Semoule Moyenne</option>
                          <option>Farine Khobz</option>
                          <option>Toute la gamme</option>
                        </select>
                      </div>
                    </div>

                    <div className="mb-6">
                      <label className="text-sm font-medium block mb-1.5" style={{ color: "#374151" }}>Message *</label>
                      <textarea
                        {...register("message")}
                        rows={5}
                        style={errors.message ? { ...inputErrorStyle, resize: "none" } : { ...inputStyle, resize: "none" }}
                        placeholder="Décrivez votre besoin, quantités souhaitées, délais..."
                        onFocus={(e) => { if (!errors.message) (e.currentTarget as HTMLElement).style.borderColor = RED; }}
                        onBlur={(e) => { if (!errors.message) (e.currentTarget as HTMLElement).style.borderColor = "#E5E7EB"; }}
                      />
                      {errors.message && <p className="text-xs mt-1" style={{ color: "#EF4444" }}>{errors.message.message}</p>}
                    </div>

                    <Button type="submit" size="lg" className="w-full" disabled={isSubmitting}>
                      {isSubmitting ? (
                        <span className="flex items-center gap-2">
                          <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                          Envoi en cours...
                        </span>
                      ) : (
                        <span className="flex items-center gap-2">
                          <Send className="h-4 w-4" />
                          Envoyer le message
                        </span>
                      )}
                    </Button>
                  </form>
                )}
              </SlideLeft>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
