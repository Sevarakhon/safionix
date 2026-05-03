"use client"
import { useTranslations } from "next-intl"
import { Link } from "@/lib/navigation"
import { motion } from "framer-motion"
import { useState } from "react"
import { Eye, EyeOff, ArrowLeft } from "lucide-react"
import { FaGoogle } from "react-icons/fa6"

const portfolioImages = [
  { title: "Speaklish", color: "from-blue-600 to-cyan-400" },
  { title: "Tradezone", color: "from-emerald-600 to-teal-400" },
  { title: "Bonafit", color: "from-orange-500 to-red-400" },
  { title: "Jasmine", color: "from-pink-500 to-rose-400" },
  { title: "Tripwell", color: "from-violet-600 to-purple-400" },
  { title: "KRInstitut", color: "from-amber-500 to-yellow-400" },
]

export default function LoginPage() {
  const t = useTranslations("auth.login")
  const [showPassword, setShowPassword] = useState(false)

  return (
    <div className="min-h-screen flex bg-dsg-black-main">
      {/* Left — portfolio collage */}
      <div className="hidden lg:flex w-1/2 relative overflow-hidden flex-col">
        <div className="absolute inset-0 grid grid-cols-2 gap-3 p-5">
          {portfolioImages.map(({ title, color }) => (
            <div
              key={title}
              className={`relative rounded-2xl overflow-hidden bg-gradient-to-br ${color} aspect-video flex items-end p-4`}
            >
              <div className="absolute inset-0 bg-black/20" />
              <span className="relative text-white font-bold text-lg">{title}</span>
            </div>
          ))}
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-dsg-black-main via-dsg-black-main/30 to-transparent" />
        <div className="absolute bottom-10 left-8 right-8 z-10">
          <p className="text-2xl font-bold text-white leading-snug">
            Turning &lsquo;impossible&rsquo; into your competitive advantage.
          </p>
          <p className="mt-3 text-sm text-white/40">33+ products shipped. Trusted worldwide.</p>
        </div>
      </div>

      {/* Right — form */}
      <div className="flex-1 flex flex-col px-8 md:px-16 py-10">
        {/* Back link */}
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm text-white/50 hover:text-white transition-colors mb-auto"
        >
          <ArrowLeft size={15} />
          Back to home
        </Link>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="my-auto max-w-sm w-full mx-auto"
        >
          {/* Logo */}
          <div className="flex items-center gap-2.5 mb-10">
            <div className="w-7 h-7 rounded-full bg-dsg-binafsha-secondary flex items-center justify-center">
              <span className="text-white font-bold text-xs">S</span>
            </div>
            <span className="text-white font-bold text-xl">Safionix</span>
          </div>

          <h1 className="text-2xl font-bold text-white mb-1">{t("title")}</h1>
          <p className="text-white/40 text-sm mb-8">Welcome back — let&apos;s pick up where you left off.</p>

          <form className="flex flex-col gap-5" onSubmit={(e) => e.preventDefault()}>
            {/* Email */}
            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-medium text-white/70">{t("email")}</label>
              <input
                type="email"
                placeholder={t("email-placeholder")}
                className="w-full px-4 py-3 rounded-xl bg-white/6 border border-white/10 text-white placeholder:text-white/25 text-sm focus:outline-none focus:border-dsg-binafsha-secondary/60 focus:bg-white/8 transition-all"
              />
            </div>

            {/* Password */}
            <div className="flex flex-col gap-1.5">
              <div className="flex items-center justify-between">
                <label className="text-sm font-medium text-white/70">{t("password")}</label>
                <a href="#" className="text-xs text-dsg-binafsha-secondary hover:text-white transition-colors">
                  {t("forgot")}
                </a>
              </div>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="••••••••"
                  className="w-full px-4 py-3 pr-11 rounded-xl bg-white/6 border border-white/10 text-white placeholder:text-white/25 text-sm focus:outline-none focus:border-dsg-binafsha-secondary/60 focus:bg-white/8 transition-all"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-white/30 hover:text-white/70 transition-colors"
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
              <p className="text-xs text-white/30">{t("password-hint")}</p>
            </div>

            {/* Remember me */}
            <label className="flex items-center gap-2.5 cursor-pointer group">
              <div className="w-4 h-4 rounded-[4px] border border-white/20 group-hover:border-dsg-binafsha-secondary/60 transition-colors flex items-center justify-center">
                <div className="w-2 h-2 rounded-sm bg-dsg-binafsha-secondary opacity-0 group-hover:opacity-30 transition-opacity" />
              </div>
              <span className="text-sm text-white/50">{t("remember")}</span>
            </label>

            <button
              type="submit"
              className="w-full py-3.5 rounded-xl bg-dsg-binafsha-secondary text-white font-semibold text-sm hover:bg-dsg-binafsha-secondary/90 transition-colors"
            >
              {t("submit")}
            </button>
          </form>

          {/* Divider */}
          <div className="flex items-center gap-3 my-6">
            <div className="flex-1 h-px bg-white/8" />
            <span className="text-xs text-white/30">{t("or")}</span>
            <div className="flex-1 h-px bg-white/8" />
          </div>

          {/* Google */}
          <button className="w-full py-3.5 rounded-xl bg-white/6 border border-white/10 text-white font-semibold text-sm hover:bg-white/10 transition-all flex items-center justify-center gap-3">
            <FaGoogle size={16} />
            {t("google")}
          </button>

          {/* Sign up link */}
          <p className="text-center text-sm text-white/40 mt-8">
            {t("no-account")}{" "}
            <Link href="/auth/signup" className="text-white font-semibold hover:text-dsg-binafsha-secondary transition-colors">
              {t("signup-link")}
            </Link>
          </p>
        </motion.div>
      </div>
    </div>
  )
}
