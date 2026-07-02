"use client";
import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Navigation } from "swiper/modules";
import { motion } from "framer-motion";
import { Quote, Star, ChevronLeft, ChevronRight } from "lucide-react";
import { siteConfig } from "@/data/site";
import { SlideUp } from "@/components/animations/motion";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

const RED = "#8B1E23";
const GOLD = "#D4AF37";

export default function Testimonials() {
  return (
    <section className="py-24 lg:py-32 overflow-hidden relative" style={{ background: "white" }}>
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: "radial-gradient(ellipse at 50% 0%, rgba(139,30,35,0.04) 0%, transparent 60%)",
        }}
      />

      <div className="container-custom relative">
        <div className="text-center mb-16">
          <SlideUp>
            <span
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold mb-6"
              style={{ background: "rgba(212,175,55,0.1)", color: "#8B6914" }}
            >
              <Quote className="h-4 w-4" /> Témoignages
            </span>
          </SlideUp>
          <SlideUp delay={0.1}>
            <h2 className="font-serif text-4xl lg:text-5xl font-bold mb-4" style={{ color: "#111827" }}>
              Ils nous font <span className="gradient-text">confiance</span>
            </h2>
          </SlideUp>
          <SlideUp delay={0.2}>
            <p className="text-lg max-w-2xl mx-auto" style={{ color: "#6B7280" }}>
              Des artisans boulangers, pâtissiers et restaurateurs témoignent de leur expérience avec Chellah.
            </p>
          </SlideUp>
        </div>

        <motion.div
          initial={{ opacity: 1, y: 0 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative"
        >
          <Swiper
            modules={[Autoplay, Pagination, Navigation]}
            spaceBetween={24}
            slidesPerView={1}
            loop
            autoplay={{ delay: 5000, disableOnInteraction: false }}
            pagination={{ clickable: true, el: ".swiper-pagination-custom" }}
            navigation={{ prevEl: ".swiper-prev", nextEl: ".swiper-next" }}
            breakpoints={{
              768: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
            }}
            className="pb-12"
          >
            {siteConfig.testimonials.map((testimonial) => (
              <SwiperSlide key={testimonial.id}>
                <div
                  className="rounded-3xl p-8 h-full flex flex-col"
                  style={{
                    background: "#FAF7F0",
                    border: "1px solid #F0EAD6",
                    boxShadow: "0 4px 20px rgba(0,0,0,0.04)",
                  }}
                >
                  {/* Stars */}
                  <div className="flex gap-1 mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-current" style={{ color: GOLD }} />
                    ))}
                  </div>

                  {/* Quote icon */}
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center mb-4"
                    style={{ background: `rgba(139,30,35,0.08)` }}
                  >
                    <Quote className="h-5 w-5" style={{ color: RED }} />
                  </div>

                  {/* Text */}
                  <p className="text-base leading-relaxed mb-6 flex-1 italic" style={{ color: "#374151" }}>
                    &ldquo;{testimonial.content}&rdquo;
                  </p>

                  {/* Author */}
                  <div className="flex items-center gap-4 pt-4" style={{ borderTop: "1px solid #E8D5A3" }}>
                    <div
                      className="w-12 h-12 rounded-full flex items-center justify-center text-white font-bold text-lg flex-shrink-0"
                      style={{ background: `linear-gradient(135deg, ${RED}, #6B1519)` }}
                    >
                      {testimonial.name.charAt(0)}
                    </div>
                    <div>
                      <div className="font-semibold text-sm" style={{ color: "#111827" }}>{testimonial.name}</div>
                      <div className="text-xs" style={{ color: GOLD }}>{testimonial.role}</div>
                      <div className="text-xs" style={{ color: "#9CA3AF" }}>{testimonial.company}</div>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>

          {/* Custom nav */}
          <div className="flex items-center justify-center gap-4 mt-4">
            <button
              className="swiper-prev w-10 h-10 rounded-full flex items-center justify-center transition-all duration-200"
              style={{ background: "white", border: `1px solid #E5E7EB`, color: "#6B7280" }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.background = RED; (e.currentTarget as HTMLElement).style.color = "white"; (e.currentTarget as HTMLElement).style.borderColor = RED; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.background = "white"; (e.currentTarget as HTMLElement).style.color = "#6B7280"; (e.currentTarget as HTMLElement).style.borderColor = "#E5E7EB"; }}
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <div className="swiper-pagination-custom flex gap-2" />
            <button
              className="swiper-next w-10 h-10 rounded-full flex items-center justify-center transition-all duration-200"
              style={{ background: "white", border: `1px solid #E5E7EB`, color: "#6B7280" }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.background = RED; (e.currentTarget as HTMLElement).style.color = "white"; (e.currentTarget as HTMLElement).style.borderColor = RED; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.background = "white"; (e.currentTarget as HTMLElement).style.color = "#6B7280"; (e.currentTarget as HTMLElement).style.borderColor = "#E5E7EB"; }}
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </motion.div>
      </div>

      <style jsx global>{`
        .swiper-pagination-custom .swiper-pagination-bullet {
          width: 8px;
          height: 8px;
          background: #E5E7EB;
          border-radius: 9999px;
          opacity: 1;
          transition: all 0.3s;
          display: inline-block;
        }
        .swiper-pagination-custom .swiper-pagination-bullet-active {
          background: ${RED};
          width: 24px;
        }
      `}</style>
    </section>
  );
}
