"use client";
import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Calendar, Clock, Tag, BookOpen } from "lucide-react";
import { siteConfig } from "@/data/site";
import { SlideUp } from "@/components/animations/motion";
import { Button } from "@/components/ui/button";

const RED = "#8B1E23";
const GOLD = "#D4AF37";

const postEmojis = ["🍞", "🌾", "🍰"];

export default function Blog() {
  return (
    <section className="py-24 lg:py-32 overflow-hidden" style={{ background: "#FAF7F0" }}>
      <div className="container-custom">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between mb-12 gap-6">
          <div>
            <SlideUp>
              <span
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold mb-4"
                style={{ background: "rgba(139,30,35,0.07)", color: RED }}
              >
                <BookOpen className="h-4 w-4" /> Actualités & Recettes
              </span>
            </SlideUp>
            <SlideUp delay={0.1}>
              <h2 className="font-serif text-4xl lg:text-5xl font-bold" style={{ color: "#111827" }}>
                Le <span className="gradient-text">blog</span> Chellah
              </h2>
            </SlideUp>
          </div>
          <SlideUp delay={0.2}>
            <Button variant="outline" asChild>
              <Link href="/blog">
                Tous les articles <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </SlideUp>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {siteConfig.blogPosts.map((post, i) => (
            <motion.div
              key={post.id}
              initial={{ opacity: 1, y: 0 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <Link href={`/blog/${post.slug}`}>
                <article
                  className="group rounded-3xl overflow-hidden transition-all duration-300 card-hover h-full flex flex-col"
                  style={{
                    background: "white",
                    border: "1px solid #F0EAD6",
                    boxShadow: "0 2px 12px rgba(0,0,0,0.04)",
                  }}
                >
                  {/* Image placeholder */}
                  <div
                    className="relative h-52 flex items-center justify-center text-6xl overflow-hidden"
                    style={{ background: `linear-gradient(135deg, #FEF3C7, #FDE68A)` }}
                  >
                    <span className="transition-transform duration-500 group-hover:scale-110">
                      {postEmojis[i % postEmojis.length]}
                    </span>

                    {/* Category badge */}
                    <div className="absolute top-4 left-4">
                      <span
                        className="px-3 py-1 rounded-full text-xs font-bold text-white"
                        style={{ background: RED }}
                      >
                        {post.category}
                      </span>
                    </div>

                    {/* Hover overlay */}
                    <div
                      className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                      style={{ background: "rgba(139,30,35,0.7)" }}
                    >
                      <span className="text-white font-semibold flex items-center gap-2 text-sm">
                        Lire l&apos;article <ArrowRight className="h-4 w-4" />
                      </span>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-6 flex flex-col flex-1">
                    {/* Meta */}
                    <div className="flex items-center gap-4 text-xs mb-3" style={{ color: "#9CA3AF" }}>
                      <span className="flex items-center gap-1">
                        <Calendar className="h-3.5 w-3.5" /> {post.date}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="h-3.5 w-3.5" /> {post.readTime}
                      </span>
                    </div>

                    <h3
                      className="font-serif text-xl font-bold mb-3 leading-snug flex-1 transition-colors"
                      style={{ color: "#111827" }}
                    >
                      {post.title}
                    </h3>

                    <p className="text-sm leading-relaxed mb-4 line-clamp-2" style={{ color: "#6B7280" }}>
                      {post.excerpt}
                    </p>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-2 mb-4">
                      {post.tags?.slice(0, 2).map((tag: string) => (
                        <span
                          key={tag}
                          className="flex items-center gap-1 px-2 py-0.5 rounded-full text-xs"
                          style={{ background: "#FAF7F0", color: "#6B7280", border: "1px solid #E8D5A3" }}
                        >
                          <Tag className="h-3 w-3" /> {tag}
                        </span>
                      ))}
                    </div>

                    <div
                      className="flex items-center justify-between pt-4"
                      style={{ borderTop: "1px solid #F0EAD6" }}
                    >
                      <div className="flex items-center gap-2">
                        <div
                          className="w-7 h-7 rounded-full flex items-center justify-center text-white text-xs font-bold"
                          style={{ background: `linear-gradient(135deg, ${RED}, #6B1519)` }}
                        >
                          {post.author?.charAt(0) || "C"}
                        </div>
                        <span className="text-xs font-medium" style={{ color: "#374151" }}>{post.author || "Équipe Chellah"}</span>
                      </div>
                      <span className="text-xs font-semibold flex items-center gap-1 group-hover:gap-2 transition-all" style={{ color: RED }}>
                        Lire <ArrowRight className="h-3.5 w-3.5" />
                      </span>
                    </div>
                  </div>
                </article>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
