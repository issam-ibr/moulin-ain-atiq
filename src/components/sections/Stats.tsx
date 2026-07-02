"use client";
import React from "react";
import CountUp from "react-countup";
import { useInView } from "react-intersection-observer";
import { Clock, Users, Package, MapPin, Star } from "lucide-react";
import { siteConfig } from "@/data/site";

const GOLD = "#D4AF37";
const icons = [Clock, Users, Package, MapPin, Star];

export default function Stats() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.01 });

  return (
    <section
      className="relative py-24 overflow-hidden"
      style={{ background: "linear-gradient(135deg, #8B1E23 0%, #6B1519 60%, #4a1020 100%)" }}
    >
      {/* Background pattern */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none'%3E%3Cg fill='%23FFFFFF' fill-opacity='0.04'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}
      />
      <div className="absolute top-0 right-0 w-1/2 h-full pointer-events-none"
        style={{ background: "linear-gradient(to left, rgba(0,0,0,0.2), transparent)" }} />
      <div className="absolute bottom-0 left-0 pointer-events-none"
        style={{ width: "400px", height: "400px", borderRadius: "50%",
          background: "radial-gradient(circle, rgba(212,175,55,0.12) 0%, transparent 70%)",
          filter: "blur(40px)" }} />

      <div className="relative container-custom">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="font-serif text-4xl lg:text-5xl font-bold text-white mb-4">
            Des chiffres qui parlent
          </h2>
          <p className="text-xl max-w-2xl mx-auto" style={{ color: "rgba(255,255,255,0.6)" }}>
            30 ans d&apos;expertise meunière au service des artisans et des familles marocaines.
          </p>
        </div>

        {/* Stats grid */}
        <div ref={ref} className="grid grid-cols-2 lg:grid-cols-5 gap-6">
          {siteConfig.stats.map((stat, i) => {
            const Icon = icons[i] || Star;
            return (
              <div
                key={stat.label}
                className="text-center rounded-2xl p-6"
                style={{
                  background: "rgba(255,255,255,0.08)",
                  border: "1px solid rgba(255,255,255,0.15)",
                }}
              >
                <div className="w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-4"
                  style={{ background: "rgba(255,255,255,0.1)" }}>
                  <Icon className="h-6 w-6" style={{ color: GOLD }} />
                </div>
                <div className="font-serif text-3xl lg:text-4xl font-bold text-white mb-1">
                  <CountUp
                    start={0}
                    end={stat.value}
                    duration={2.5}
                    separator=" "
                    suffix={stat.suffix}
                    useEasing
                    enableScrollSpy
                    scrollSpyOnce
                  />
                </div>
                <div className="text-sm font-semibold mb-1" style={{ color: GOLD }}>{stat.label}</div>
                <div className="text-xs" style={{ color: "rgba(255,255,255,0.4)" }}>{stat.description}</div>
              </div>
            );
          })}
        </div>

        {/* Certifications */}
        <div className="mt-16 pt-12" style={{ borderTop: "1px solid rgba(255,255,255,0.1)" }}>
          <div className="text-center mb-8">
            <span className="text-sm uppercase tracking-widest" style={{ color: "rgba(255,255,255,0.35)" }}>
              Certifications & Normes
            </span>
          </div>
          <div className="flex flex-wrap justify-center gap-4">
            {siteConfig.certifications.map((cert) => (
              <div key={cert.name} className="flex items-center gap-3 px-5 py-3 rounded-full"
                style={{ border: "1px solid rgba(255,255,255,0.15)", background: "rgba(255,255,255,0.05)" }}>
                <div className="w-6 h-6 rounded-full flex items-center justify-center"
                  style={{ background: "rgba(212,175,55,0.2)" }}>
                  <Star className="h-3.5 w-3.5 fill-current" style={{ color: GOLD }} />
                </div>
                <div className="text-white text-xs font-bold">{cert.name}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
