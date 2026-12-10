"use client";

import { motion } from "framer-motion";
import { Calendar, ArrowRight, Clock, BookOpen } from "lucide-react";
import { GlassCard } from "@/components/ui/GlassCard";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { blogPosts } from "@/lib/config";

export function Blog() {
  return (
    <section id="blog" className="section-padding">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          tag="Blog"
          title="Latest Articles"
          subtitle="Tech tips, programming insights, AI trends, and career advice from my journey."
        />

        <div className="mb-8 flex items-center justify-center gap-2 text-sm theme-text-muted">
          <BookOpen className="h-4 w-4 gold-accent-text" />
          <span>{blogPosts.length} articles · Updated regularly</span>
        </div>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {blogPosts.map((post, i) => (
            <motion.div
              key={post.title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.07 }}
            >
              <GlassCard className="group flex h-full flex-col !p-0 overflow-hidden">
                <div className="h-1 bg-[#F2CA46]" />
                <div className="flex flex-1 flex-col p-6">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.18em] gold-accent-text">
                    {post.category}
                  </span>
                  <h3 className="mt-3 font-heading text-base font-bold leading-snug text-[var(--text-primary)] transition-colors group-hover:text-[#F2CA46] dark:group-hover:text-[#F2CA46]">
                    {post.title}
                  </h3>
                  <p className="mt-2.5 flex-1 text-sm leading-relaxed theme-text-muted line-clamp-3">
                    {post.excerpt}
                  </p>
                  <div className="mt-5 flex items-center justify-between border-t border-[var(--border-default)] pt-4 font-mono text-[11px] tabular-nums theme-text-muted">
                    <span className="flex items-center gap-1.5">
                      <Calendar className="h-3.5 w-3.5" /> {post.date}
                    </span>
                    {"readTime" in post && (
                      <span className="flex items-center gap-1.5">
                        <Clock className="h-3.5 w-3.5" /> {post.readTime}
                      </span>
                    )}
                  </div>
                  <button
                    type="button"
                    className="mt-3.5 inline-flex w-fit items-center gap-1.5 text-xs font-semibold text-[var(--text-primary)] transition-colors group-hover:text-[#F2CA46] dark:group-hover:text-[#F2CA46]"
                  >
                    Read article <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                  </button>
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
