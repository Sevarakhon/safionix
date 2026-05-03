"use client"
import { useTranslations } from "next-intl"
import { motion, useInView } from "framer-motion"
import { useRef } from "react"
import { SiFigma, SiWebflow, SiBlender, SiNotion } from "react-icons/si"
import { VscCode } from "react-icons/vsc"

const industries = [
  "AI & ML", "AR / VR", "SaaS", "E-Commerce",
  "Web3", "Real Estate", "Startups", "Mobile Apps", "Enterprise",
]

const techStack = [
  "React.js", "Next.js", "Flutter", "SwiftUI",
  "Node.js", "Python / Django", "PostgreSQL", "Figma",
  "TypeScript", "Tailwind CSS", "GraphQL", "AWS",
]

const clients = [
  "Speaklish.co", "Tradezone.uz", "KRInstitut",
  "Bonafit", "Jasmine", "Tripwell",
]

const tools = [
  { icon: SiFigma, label: "Figma" },
  { icon: SiWebflow, label: "Webflow" },
  { icon: SiNotion, label: "Notion" },
  { icon: SiBlender, label: "Blender" },
  { icon: VscCode, label: "VS Code" },
]

const delivery = [
  { label: "Websites", time: "1–4 weeks" },
  { label: "Design systems", time: "2–4 weeks" },
  { label: "Branding", time: "1–3 weeks" },
]

export default function ServicesSection() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="services" ref={ref} className="mx-auto max-w-[1440px] px-6 py-32">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="text-center mb-16"
      >
        <h2 className="text-4xl md:text-5xl font-bold text-white">From concept to code</h2>
        <p className="text-white/50 mt-4 text-lg">End-to-end digital product delivery</p>
      </motion.div>

      <div className="grid md:grid-cols-2 gap-6">
        {/* Light card — industries */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="rounded-3xl bg-white/[0.04] border border-white/10 p-8 flex flex-col gap-8"
        >
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-white/30 mb-5">Industries we serve</p>
            <div className="flex flex-wrap gap-2.5">
              {industries.map((item) => (
                <span
                  key={item}
                  className="px-3.5 py-1.5 rounded-full border border-white/10 bg-white/5 text-sm text-white/70 hover:border-dsg-binafsha-secondary/50 hover:text-white transition-all cursor-default"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-white/30 mb-5">Clients we've shipped for</p>
            <div className="flex flex-wrap gap-2.5">
              {clients.map((client) => (
                <span
                  key={client}
                  className="px-3.5 py-1.5 rounded-full border border-dsg-binafsha-secondary/30 bg-dsg-binafsha-secondary/10 text-sm text-white/80"
                >
                  {client}
                </span>
              ))}
            </div>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-white/30 mb-5">Tool stack</p>
            <div className="flex items-center gap-5">
              {tools.map(({ icon: Icon, label }) => (
                <div key={label} className="flex flex-col items-center gap-1.5 group">
                  <div className="w-10 h-10 rounded-xl bg-white/8 flex items-center justify-center text-white/50 group-hover:text-white group-hover:bg-white/14 transition-all">
                    <Icon size={20} />
                  </div>
                  <span className="text-[10px] text-white/30">{label}</span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Dark card — tech stack */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="rounded-3xl bg-dsg-binafsha-secondary/10 border border-dsg-binafsha-secondary/20 p-8 flex flex-col gap-8"
        >
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-dsg-binafsha-secondary/60 mb-5">Our tech stack</p>
            <div className="flex flex-wrap gap-2.5">
              {techStack.map((tech) => (
                <span
                  key={tech}
                  className="px-3.5 py-1.5 rounded-full bg-white/8 border border-white/10 text-sm text-white/80 hover:bg-dsg-binafsha-secondary/20 hover:border-dsg-binafsha-secondary/40 transition-all cursor-default"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-dsg-binafsha-secondary/60 mb-5">Delivery times</p>
            <div className="flex flex-col gap-3">
              {delivery.map(({ label, time }) => (
                <div key={label} className="flex items-center justify-between px-4 py-3 rounded-xl bg-white/5 border border-white/8">
                  <span className="text-sm text-white/70">{label}</span>
                  <span className="text-sm font-semibold text-dsg-lime">{time}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-auto pt-4 border-t border-white/8">
            <div className="flex items-center gap-3">
              <div className="flex -space-x-2">
                {[...Array(4)].map((_, i) => (
                  <div key={i} className="w-8 h-8 rounded-full bg-gradient-to-br from-dsg-binafsha-secondary to-dsg-blue border-2 border-dsg-black-main" />
                ))}
              </div>
              <p className="text-sm text-white/50">
                <span className="text-white font-semibold">33+</span> products shipped globally
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
