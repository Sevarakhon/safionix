"use client"
import { motion, useInView } from "framer-motion"
import { useRef } from "react"
import { Star } from "lucide-react"

const testimonials = [
  {
    name: "Amir Karimov",
    role: "CEO, Speaklish",
    text: "Safionix delivered a product that exceeded every expectation. The attention to detail in both design and code is extraordinary. Our users love the experience.",
    rating: 5,
    avatar: "AK",
    color: "from-blue-500 to-cyan-400",
  },
  {
    name: "Dilnoza Yusupova",
    role: "Founder, Tradezone.uz",
    text: "Working with Safionix was a game-changer. They understood our vision immediately and turned it into a platform that our clients rave about daily.",
    rating: 5,
    avatar: "DY",
    color: "from-emerald-500 to-teal-400",
  },
  {
    name: "Rustam Nazarov",
    role: "CTO, Bonafit",
    text: "The team delivered our mobile app in just 3 weeks — polished, fast, and exactly on spec. We've never seen a turnaround like this from any agency.",
    rating: 5,
    avatar: "RN",
    color: "from-orange-500 to-red-400",
  },
  {
    name: "Kamola Ergasheva",
    role: "Product Lead, Jasmine",
    text: "Safionix built our entire e-commerce platform with AR features from scratch. The quality is world-class and the communication was flawless throughout.",
    rating: 5,
    avatar: "KE",
    color: "from-pink-500 to-rose-400",
  },
  {
    name: "Bobur Tashmatov",
    role: "CEO, Tripwell",
    text: "These guys just get it. No need to explain twice — they translated our rough ideas into a beautiful product that our investors immediately loved.",
    rating: 5,
    avatar: "BT",
    color: "from-violet-500 to-purple-400",
  },
  {
    name: "Sarvinoz Kim",
    role: "Director, KRInstitut",
    text: "Our LMS went from concept to launch in 4 weeks. Safionix handled everything — design, development, testing, deployment. Truly a one-stop shop.",
    rating: 5,
    avatar: "SK",
    color: "from-amber-500 to-yellow-400",
  },
]

function Stars({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5">
      {[...Array(count)].map((_, i) => (
        <Star key={i} size={13} className="fill-dsg-lime text-dsg-lime" />
      ))}
    </div>
  )
}

export default function TestimonialsSection() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: "-80px" })

  return (
    <section ref={ref} className="mx-auto max-w-[1440px] px-6 py-32">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="text-center mb-16"
      >
        <p className="text-xs font-semibold uppercase tracking-widest text-white/30 mb-3">Testimonials</p>
        <h2 className="text-4xl md:text-5xl font-bold text-white">What our clients say</h2>
        <p className="text-white/40 mt-4">33+ products shipped. Trusted by teams worldwide.</p>
      </motion.div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
        {testimonials.map((t, i) => (
          <motion.div
            key={t.name}
            initial={{ opacity: 0, y: 50 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="group rounded-2xl border border-white/8 bg-white/[0.03] p-6 hover:border-white/16 hover:bg-white/[0.06] transition-all duration-300"
          >
            <Stars count={t.rating} />
            <p className="text-white/70 text-sm leading-relaxed mt-4 mb-6">&ldquo;{t.text}&rdquo;</p>
            <div className="flex items-center gap-3 mt-auto">
              <div className={`w-9 h-9 rounded-full bg-gradient-to-br ${t.color} flex items-center justify-center text-white text-xs font-bold flex-shrink-0`}>
                {t.avatar}
              </div>
              <div>
                <p className="text-sm font-semibold text-white">{t.name}</p>
                <p className="text-xs text-white/40">{t.role}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
