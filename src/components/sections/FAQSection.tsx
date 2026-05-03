"use client"
import { useTranslations } from "next-intl"
import { motion, useInView, AnimatePresence } from "framer-motion"
import { useRef, useState } from "react"
import { Plus, Minus } from "lucide-react"

const questionKeys = ["q1", "q2", "q3", "q4", "q5", "q6", "q7"] as const

export default function FAQSection() {
  const t = useTranslations("faq")
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: "-80px" })
  const [open, setOpen] = useState<number | null>(null)

  return (
    <section ref={ref} className="mx-auto max-w-[1440px] px-6 py-32">
      <div className="grid md:grid-cols-[1fr_1.6fr] gap-16 items-start">
        {/* Left sticky header */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="md:sticky md:top-28"
        >
          <p className="text-xs font-semibold uppercase tracking-widest text-white/30 mb-4">FAQ</p>
          <h2 className="text-4xl md:text-5xl font-bold text-white leading-tight">
            Your questions,
            <br />
            <span className="bg-gradient-to-r from-dsg-binafsha-secondary to-dsg-purple-soft bg-clip-text text-transparent">
              answered.
            </span>
          </h2>
          <p className="text-white/40 mt-6 text-sm leading-relaxed max-w-xs">
            Can&apos;t find what you&apos;re looking for? We&apos;re happy to chat.
          </p>
          <a
            href="https://wa.me/message/safionix"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 mt-6 text-sm font-semibold text-dsg-binafsha-secondary hover:text-white transition-colors"
          >
            {t("cta")} →
          </a>
        </motion.div>

        {/* Right accordion */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col gap-3"
        >
          {questionKeys.map((key, i) => {
            const isOpen = open === i
            return (
              <div
                key={key}
                className={`rounded-2xl border transition-all duration-300 overflow-hidden ${
                  isOpen
                    ? "border-dsg-binafsha-secondary/40 bg-dsg-binafsha-secondary/8"
                    : "border-white/8 bg-white/[0.03] hover:border-white/16"
                }`}
              >
                <button
                  className="w-full flex items-center justify-between px-6 py-5 text-left"
                  onClick={() => setOpen(isOpen ? null : i)}
                >
                  <span className="text-sm font-semibold text-white pr-4 leading-snug">
                    {t(key)}
                  </span>
                  <span className={`flex-shrink-0 w-7 h-7 rounded-full border flex items-center justify-center transition-all ${isOpen ? "border-dsg-binafsha-secondary bg-dsg-binafsha-secondary/20 text-white" : "border-white/20 text-white/50"}`}>
                    {isOpen ? <Minus size={13} /> : <Plus size={13} />}
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <p className="px-6 pb-5 text-sm text-white/60 leading-relaxed">
                        {t(key.replace("q", "a") as Parameters<typeof t>[0])}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
