"use client"
import { useTranslations } from "next-intl"
import { motion, useInView } from "framer-motion"
import { useRef, useState } from "react"
import { ArrowUpRight } from "lucide-react"

const projects = [
  {
    title: "Speaklish",
    category: "EdTech · SaaS",
    description: "AI-powered English speaking practice platform with real-time feedback.",
    color: "from-blue-600 to-cyan-400",
    accent: "#002AFF",
    href: "https://speaklish.co",
  },
  {
    title: "Tradezone",
    category: "Marketplace · Web3",
    description: "Next-gen B2B trading platform connecting suppliers across Central Asia.",
    color: "from-emerald-600 to-teal-400",
    accent: "#10B981",
    href: "https://tradezone.uz",
  },
  {
    title: "Bonafit",
    category: "Health · Mobile",
    description: "Fitness tracking app with AI coaching and personalized workout plans.",
    color: "from-orange-500 to-red-400",
    accent: "#F97316",
    href: "#",
  },
  {
    title: "Jasmine",
    category: "E-Commerce · Fashion",
    description: "Premium fashion e-commerce with AR try-on and 3D product visualization.",
    color: "from-pink-500 to-rose-400",
    accent: "#EC4899",
    href: "#",
  },
  {
    title: "Tripwell",
    category: "Travel · SaaS",
    description: "Smart travel planning platform with AI itinerary generation.",
    color: "from-violet-600 to-purple-400",
    accent: "#7E00E1",
    href: "#",
  },
  {
    title: "KRInstitut",
    category: "Education · LMS",
    description: "Modern learning management system for corporate training programs.",
    color: "from-amber-500 to-yellow-400",
    accent: "#F59E0B",
    href: "#",
  },
]

export default function ShowcaseSection() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: "-80px" })
  const [hovered, setHovered] = useState<number | null>(null)

  return (
    <section id="portfolio" ref={ref} className="mx-auto max-w-[1440px] px-6 py-32">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="flex items-end justify-between mb-16"
      >
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-white/30 mb-3">Our work</p>
          <h2 className="text-4xl md:text-5xl font-bold text-white">Products we&apos;ve shipped</h2>
        </div>
        <p className="hidden md:block text-white/40 text-sm max-w-xs text-right">
          33+ products across 9 industries, trusted by teams worldwide.
        </p>
      </motion.div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
        {projects.map((project, i) => (
          <motion.a
            key={project.title}
            href={project.href}
            target={project.href !== "#" ? "_blank" : undefined}
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 50 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
            onMouseEnter={() => setHovered(i)}
            onMouseLeave={() => setHovered(null)}
            className="group relative rounded-3xl overflow-hidden border border-white/8 bg-white/[0.03] aspect-[4/3] flex flex-col justify-end p-7 cursor-pointer"
          >
            {/* Gradient bg */}
            <div
              className={`absolute inset-0 bg-gradient-to-br ${project.color} opacity-20 group-hover:opacity-35 transition-opacity duration-500`}
            />

            {/* Glow orb */}
            <div
              className="absolute top-1/4 right-1/4 w-32 h-32 rounded-full blur-3xl opacity-30 group-hover:opacity-60 transition-all duration-500 group-hover:scale-150"
              style={{ background: project.accent }}
            />

            {/* Hover overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

            {/* Arrow icon */}
            <div className="absolute top-6 right-6 w-9 h-9 rounded-xl bg-white/10 border border-white/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 translate-x-2 group-hover:translate-x-0">
              <ArrowUpRight size={16} className="text-white" />
            </div>

            {/* Content */}
            <div className="relative z-10">
              <span className="text-xs font-medium text-white/50 mb-2 block">{project.category}</span>
              <h3 className="text-2xl font-bold text-white mb-2">{project.title}</h3>
              <p className="text-sm text-white/60 leading-relaxed opacity-0 group-hover:opacity-100 transition-opacity duration-300 max-h-0 group-hover:max-h-20 overflow-hidden">
                {project.description}
              </p>
            </div>
          </motion.a>
        ))}
      </div>
    </section>
  )
}
