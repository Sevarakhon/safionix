"use client"
import { useTranslations } from "next-intl"
import { motion, useInView } from "framer-motion"
import { useRef } from "react"
import { Link } from "@/lib/navigation"
import { ArrowRight, Calendar } from "lucide-react"

export default function BookingSection() {
  const t = useTranslations("booking")
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: "-80px" })

  return (
    <section ref={ref} className="mx-auto max-w-[1440px] px-6 py-20">
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={inView ? { opacity: 1, scale: 1 } : {}}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="relative rounded-3xl overflow-hidden border border-white/10 bg-gradient-to-br from-dsg-binafsha-secondary/20 via-dsg-black-main to-dsg-blue/10 p-12 md:p-20 text-center"
      >
        {/* Glow blobs */}
        <div className="absolute -top-20 -left-20 w-64 h-64 rounded-full bg-dsg-binafsha-secondary/20 blur-[80px] pointer-events-none" />
        <div className="absolute -bottom-20 -right-20 w-64 h-64 rounded-full bg-dsg-blue/20 blur-[80px] pointer-events-none" />

        {/* Grid overlay */}
        <div
          className="absolute inset-0 pointer-events-none opacity-[0.05]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.8) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.8) 1px, transparent 1px)",
            backgroundSize: "40px 40px",
          }}
        />

        <div className="relative z-10">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-dsg-lime/30 bg-dsg-lime/10 text-dsg-lime text-xs font-medium mb-8">
            <span className="w-1.5 h-1.5 rounded-full bg-dsg-lime animate-pulse" />
            Available for new projects
          </div>

          <h2 className="text-4xl md:text-6xl font-bold text-white leading-tight mb-6">
            {t("title")}
          </h2>
          <p className="text-white/50 text-lg md:text-xl max-w-lg mx-auto mb-12">
            {t("subtitle")}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <a
              href="https://cal.com/safionix"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2.5 px-8 py-4 rounded-xl bg-white text-dsg-black-main font-bold text-sm hover:bg-white/90 transition-all hover:shadow-[0_0_40px_rgba(255,255,255,0.2)]"
            >
              <Calendar size={16} />
              {t("cta")}
              <ArrowRight size={16} className="group-hover:translate-x-0.5 transition-transform" />
            </a>
            <a
              href="https://wa.me/message/safionix"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 px-8 py-4 rounded-xl border border-white/20 text-white font-semibold text-sm hover:bg-white/8 transition-all"
            >
              Or message us on WhatsApp
            </a>
          </div>
        </div>
      </motion.div>
    </section>
  )
}
