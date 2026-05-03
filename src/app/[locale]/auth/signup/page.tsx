"use client"
import { useTranslations } from "next-intl"
import { Link } from "@/lib/navigation"
import { motion, AnimatePresence } from "framer-motion"
import { useState } from "react"
import { Eye, EyeOff, ArrowLeft, ArrowRight, Check } from "lucide-react"
import { FaGoogle } from "react-icons/fa6"

const portfolioImages = [
  { title: "Speaklish", color: "from-blue-600 to-cyan-400" },
  { title: "Tradezone", color: "from-emerald-600 to-teal-400" },
  { title: "Bonafit", color: "from-orange-500 to-red-400" },
  { title: "Jasmine", color: "from-pink-500 to-rose-400" },
  { title: "Tripwell", color: "from-violet-600 to-purple-400" },
  { title: "KRInstitut", color: "from-amber-500 to-yellow-400" },
]

const slideVariants = {
  enter: (dir: number) => ({ x: dir > 0 ? 200 : -200, opacity: 0 }),
  center: { x: 0, opacity: 1, transition: { duration: 0.35, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] } },
  exit: (dir: number) => ({ x: dir > 0 ? -200 : 200, opacity: 0, transition: { duration: 0.25 } }),
}

function Step1({ onNext, t }: { onNext: () => void; t: ReturnType<typeof useTranslations<"auth.signup">> }) {
  const [show, setShow] = useState(false)
  const [show2, setShow2] = useState(false)
  return (
    <div className="flex flex-col gap-5">
      <div>
        <h1 className="text-2xl font-bold text-white mb-1">{t("step1-title")}</h1>
        <p className="text-white/40 text-sm">Start shipping great products today.</p>
      </div>
      <div className="flex flex-col gap-1.5">
        <label className="text-sm font-medium text-white/70">{t("name")}</label>
        <input type="text" placeholder="Alex Johnson" className="w-full px-4 py-3 rounded-xl bg-white/6 border border-white/10 text-white placeholder:text-white/25 text-sm focus:outline-none focus:border-dsg-binafsha-secondary/60 transition-all" />
      </div>
      <div className="flex flex-col gap-1.5">
        <label className="text-sm font-medium text-white/70">{t("email")}</label>
        <input type="email" placeholder="alex@company.com" className="w-full px-4 py-3 rounded-xl bg-white/6 border border-white/10 text-white placeholder:text-white/25 text-sm focus:outline-none focus:border-dsg-binafsha-secondary/60 transition-all" />
      </div>
      <div className="flex flex-col gap-1.5">
        <label className="text-sm font-medium text-white/70">{t("password")}</label>
        <div className="relative">
          <input type={show ? "text" : "password"} placeholder="••••••••" className="w-full px-4 py-3 pr-11 rounded-xl bg-white/6 border border-white/10 text-white placeholder:text-white/25 text-sm focus:outline-none focus:border-dsg-binafsha-secondary/60 transition-all" />
          <button type="button" onClick={() => setShow(!show)} className="absolute right-3 top-1/2 -translate-y-1/2 text-white/30 hover:text-white/70 transition-colors">
            {show ? <EyeOff size={16} /> : <Eye size={16} />}
          </button>
        </div>
      </div>
      <div className="flex flex-col gap-1.5">
        <label className="text-sm font-medium text-white/70">{t("confirm-password")}</label>
        <div className="relative">
          <input type={show2 ? "text" : "password"} placeholder="••••••••" className="w-full px-4 py-3 pr-11 rounded-xl bg-white/6 border border-white/10 text-white placeholder:text-white/25 text-sm focus:outline-none focus:border-dsg-binafsha-secondary/60 transition-all" />
          <button type="button" onClick={() => setShow2(!show2)} className="absolute right-3 top-1/2 -translate-y-1/2 text-white/30 hover:text-white/70 transition-colors">
            {show2 ? <EyeOff size={16} /> : <Eye size={16} />}
          </button>
        </div>
      </div>
      <button onClick={onNext} className="w-full py-3.5 rounded-xl bg-dsg-binafsha-secondary text-white font-semibold text-sm hover:bg-dsg-binafsha-secondary/90 transition-colors flex items-center justify-center gap-2">
        {t("next")} <ArrowRight size={15} />
      </button>
      <div className="flex items-center gap-3">
        <div className="flex-1 h-px bg-white/8" />
        <span className="text-xs text-white/30">{t("or")}</span>
        <div className="flex-1 h-px bg-white/8" />
      </div>
      <button className="w-full py-3.5 rounded-xl bg-white/6 border border-white/10 text-white font-semibold text-sm hover:bg-white/10 transition-all flex items-center justify-center gap-3">
        <FaGoogle size={16} /> {t("google")}
      </button>
    </div>
  )
}

function Step2({ onNext, onBack, t }: { onNext: () => void; onBack: () => void; t: ReturnType<typeof useTranslations<"auth.signup">> }) {
  const roles = ["Founder / CEO", "Designer", "Developer", "Product Manager", "Marketing", "Other"]
  const [selected, setSelected] = useState("")
  return (
    <div className="flex flex-col gap-5">
      <div>
        <h1 className="text-2xl font-bold text-white mb-1">{t("step2-title")}</h1>
        <p className="text-white/40 text-sm">Help us personalise your experience.</p>
      </div>
      <div className="flex flex-col gap-1.5">
        <label className="text-sm font-medium text-white/70">{t("company")}</label>
        <input type="text" placeholder="Acme Inc." className="w-full px-4 py-3 rounded-xl bg-white/6 border border-white/10 text-white placeholder:text-white/25 text-sm focus:outline-none focus:border-dsg-binafsha-secondary/60 transition-all" />
      </div>
      <div className="flex flex-col gap-2">
        <label className="text-sm font-medium text-white/70">{t("role")}</label>
        <div className="grid grid-cols-2 gap-2">
          {roles.map((role) => (
            <button
              key={role}
              type="button"
              onClick={() => setSelected(role)}
              className={`px-3 py-2.5 rounded-xl border text-sm font-medium transition-all text-left ${selected === role ? "border-dsg-binafsha-secondary bg-dsg-binafsha-secondary/15 text-white" : "border-white/10 bg-white/4 text-white/50 hover:border-white/20 hover:text-white/80"}`}
            >
              {role}
            </button>
          ))}
        </div>
      </div>
      <div className="flex gap-3 pt-2">
        <button onClick={onBack} className="flex-1 py-3.5 rounded-xl border border-white/10 text-white/70 font-semibold text-sm hover:bg-white/6 transition-all flex items-center justify-center gap-2">
          <ArrowLeft size={15} /> {t("back")}
        </button>
        <button onClick={onNext} className="flex-[2] py-3.5 rounded-xl bg-dsg-binafsha-secondary text-white font-semibold text-sm hover:bg-dsg-binafsha-secondary/90 transition-colors flex items-center justify-center gap-2">
          {t("next")} <ArrowRight size={15} />
        </button>
      </div>
    </div>
  )
}

function Step3({ t }: { t: ReturnType<typeof useTranslations<"auth.signup">> }) {
  return (
    <div className="flex flex-col items-center text-center gap-6 py-8">
      <div className="w-20 h-20 rounded-full bg-dsg-binafsha-secondary/20 border border-dsg-binafsha-secondary/40 flex items-center justify-center">
        <Check size={36} className="text-dsg-binafsha-secondary" />
      </div>
      <div>
        <h1 className="text-2xl font-bold text-white mb-2">{t("step3-title")}</h1>
        <p className="text-white/40 text-sm max-w-xs">Your account is ready. Let&apos;s build something great together.</p>
      </div>
      <Link
        href="/"
        className="w-full py-3.5 rounded-xl bg-dsg-binafsha-secondary text-white font-semibold text-sm hover:bg-dsg-binafsha-secondary/90 transition-colors text-center"
      >
        {t("finish")}
      </Link>
    </div>
  )
}

export default function SignupPage() {
  const t = useTranslations("auth.signup")
  const [step, setStep] = useState(1)
  const [dir, setDir] = useState(1)

  const goNext = () => { setDir(1); setStep((s) => Math.min(s + 1, 3)) }
  const goBack = () => { setDir(-1); setStep((s) => Math.max(s - 1, 1)) }

  const steps = [
    { label: "Account" },
    { label: "Profile" },
    { label: "Done" },
  ]

  return (
    <div className="min-h-screen flex bg-dsg-black-main">
      {/* Left — portfolio collage */}
      <div className="hidden lg:flex w-1/2 relative overflow-hidden flex-col">
        <div className="absolute inset-0 grid grid-cols-2 gap-3 p-5">
          {portfolioImages.map(({ title, color }) => (
            <div key={title} className={`relative rounded-2xl overflow-hidden bg-gradient-to-br ${color} aspect-video flex items-end p-4`}>
              <div className="absolute inset-0 bg-black/20" />
              <span className="relative text-white font-bold text-lg">{title}</span>
            </div>
          ))}
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-dsg-black-main via-dsg-black-main/30 to-transparent" />
        <div className="absolute bottom-10 left-8 right-8 z-10">
          <p className="text-2xl font-bold text-white leading-snug">Join 120+ teams building with Safionix.</p>
          <p className="mt-3 text-sm text-white/40">33+ products shipped. Trusted worldwide.</p>
        </div>
      </div>

      {/* Right — form */}
      <div className="flex-1 flex flex-col px-8 md:px-16 py-10">
        <div className="flex items-center justify-between mb-auto">
          <Link href="/" className="inline-flex items-center gap-2 text-sm text-white/50 hover:text-white transition-colors">
            <ArrowLeft size={15} /> Back to home
          </Link>
          <Link href="/auth/login" className="text-sm text-white/50 hover:text-white transition-colors">
            {t("have-account")} <span className="font-semibold text-white">{t("login-link")}</span>
          </Link>
        </div>

        <div className="my-auto max-w-sm w-full mx-auto">
          {/* Logo */}
          <div className="flex items-center gap-2.5 mb-8">
            <div className="w-7 h-7 rounded-full bg-dsg-binafsha-secondary flex items-center justify-center">
              <span className="text-white font-bold text-xs">S</span>
            </div>
            <span className="text-white font-bold text-xl">Safionix</span>
          </div>

          {/* Step indicator */}
          <div className="flex items-center gap-2 mb-8">
            {steps.map((s, i) => (
              <div key={s.label} className="flex items-center gap-2">
                <div className={`flex items-center gap-1.5 text-xs font-medium transition-all ${i + 1 === step ? "text-white" : i + 1 < step ? "text-dsg-binafsha-secondary" : "text-white/25"}`}>
                  <div className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold transition-all ${i + 1 === step ? "bg-dsg-binafsha-secondary text-white" : i + 1 < step ? "bg-dsg-binafsha-secondary/20 text-dsg-binafsha-secondary" : "bg-white/8 text-white/30"}`}>
                    {i + 1 < step ? <Check size={10} /> : i + 1}
                  </div>
                  {s.label}
                </div>
                {i < steps.length - 1 && <div className={`flex-1 h-px w-8 transition-colors ${i + 1 < step ? "bg-dsg-binafsha-secondary/50" : "bg-white/10"}`} />}
              </div>
            ))}
          </div>

          {/* Animated steps */}
          <div className="overflow-hidden">
            <AnimatePresence mode="wait" custom={dir}>
              <motion.div
                key={step}
                custom={dir}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
              >
                {step === 1 && <Step1 onNext={goNext} t={t} />}
                {step === 2 && <Step2 onNext={goNext} onBack={goBack} t={t} />}
                {step === 3 && <Step3 t={t} />}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  )
}
