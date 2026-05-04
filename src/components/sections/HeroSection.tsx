"use client"
import { useTranslations } from "next-intl"
import { Link } from "@/lib/navigation"
import { motion } from "framer-motion"
import { ArrowRight, Play } from "lucide-react"
import { Particles } from "@/components/magicui/particles"

const stats = [
  { value: "33+", labelKey: "stats-products" },
  { value: "120+", labelKey: "stats-clients" },
  { value: "5+", labelKey: "stats-years" },
]

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1, delayChildren: 0.3 } },
}

const item = {
  hidden: { opacity: 0, y: 30 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] },
  },
}

export default function HeroSection() {
  const t = useTranslations("hero")

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-dsg-black-main">
      {/* Particles background */}
      <Particles
        className="absolute inset-0 z-0"
        quantity={120}
        ease={80}
        color="#ffffff"
        size={0.5}
        staticity={40}
      />

      {/* Purple radial glow */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_40%,_rgba(126,0,225,0.18)_0%,_transparent_70%)] pointer-events-none z-[1]" />

      {/* Subtle grid */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.035] z-[1]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.8) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.8) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      {/* Bottom fade */}
      <div className="absolute bottom-0 inset-x-0 h-32 bg-gradient-to-t from-dsg-black-main to-transparent pointer-events-none z-[1]" />

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-[1440px] px-6 pt-32 pb-20">
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="max-w-4xl"
        >
          {/* Badge */}
          <motion.div variants={item}>
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-white/20 bg-white/5 text-white/70 text-xs font-medium mb-8 backdrop-blur-sm">
              <span className="w-1.5 h-1.5 rounded-full bg-dsg-lime animate-pulse" />
              {t("badge")}
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            variants={item}
            className="text-5xl md:text-7xl font-bold leading-[1.05] tracking-tight text-white mb-6"
          >
            {t("headline")}{" "}
            <span className="bg-gradient-to-r from-dsg-binafsha-secondary via-dsg-purple-soft to-dsg-blue bg-clip-text text-transparent">
              {t("headline-accent")}
            </span>
          </motion.h1>

          {/* Subtext */}
          <motion.p
            variants={item}
            className="text-white/60 text-lg md:text-xl leading-relaxed max-w-2xl mb-10"
          >
            {t("subtext")}
          </motion.p>

          {/* CTAs */}
          <motion.div variants={item} className="flex flex-wrap gap-4 mb-20">
            <Link
              href="/auth/signup"
              className="group relative inline-flex items-center gap-2 px-7 py-4 rounded-xl bg-dsg-binafsha-secondary text-white font-semibold text-sm overflow-hidden transition-all hover:shadow-[0_0_40px_rgba(126,0,225,0.5)]"
            >
              <span className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity" />
              {t("cta-primary")}
              <ArrowRight size={16} className="group-hover:translate-x-0.5 transition-transform" />
            </Link>
            <a
              href="/#portfolio"
              className="inline-flex items-center gap-2 px-7 py-4 rounded-xl border border-white/20 text-white font-semibold text-sm hover:bg-white/8 transition-all backdrop-blur-sm"
            >
              <Play size={14} className="fill-white" />
              {t("cta-secondary")}
            </a>
          </motion.div>

          {/* Stats */}
          <motion.div variants={item} className="flex flex-wrap gap-10">
            {stats.map(({ value, labelKey }) => (
              <div key={labelKey}>
                <p className="text-4xl font-bold text-white">{value}</p>
                <p className="text-sm text-white/50 mt-1">{t(labelKey)}</p>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
      >
        <div className="w-px h-12 bg-gradient-to-b from-white/0 to-white/40 animate-pulse" />
      </motion.div>
    </section>
  )
}
