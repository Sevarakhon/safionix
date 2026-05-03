"use client"
import { useTranslations } from "next-intl"
import { Link, usePathname } from "@/lib/navigation"
import { motion, useScroll, useMotionValueEvent } from "framer-motion"
import { useState } from "react"
import Image from "next/image"
import { Menu, X } from "lucide-react"

const navLinks = [
  { key: "services", href: "/#services" },
  { key: "portfolio", href: "/#portfolio" },
  { key: "about", href: "/#about" },
  { key: "pricing", href: "/pricing" },
  { key: "contact", href: "/#contact" },
]

export default function Navbar() {
  const t = useTranslations("nav")
  const { scrollY } = useScroll()
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const pathname = usePathname()

  useMotionValueEvent(scrollY, "change", (y) => {
    setScrolled(y > 24)
  })

  return (
    <motion.header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? "glass-dark border-b border-white/10 py-3"
          : "bg-transparent py-5"
      }`}
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="mx-auto max-w-[1440px] px-6 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2.5 group">
          <div className="relative w-7 h-7">
            <div className="absolute inset-0 rounded-full bg-dsg-binafsha-secondary blur-md opacity-60 group-hover:opacity-100 transition-opacity" />
            <div className="relative w-7 h-7 rounded-full bg-dsg-binafsha-secondary flex items-center justify-center">
              <span className="text-white font-bold text-xs">S</span>
            </div>
          </div>
          <span className="text-white font-bold text-xl tracking-tight">
            Safionix
          </span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map(({ key, href }) => (
            <Link
              key={key}
              href={href}
              className="text-sm font-medium text-white/70 hover:text-white transition-colors relative group"
            >
              {t(key)}
              <span className="absolute -bottom-0.5 left-0 h-px w-0 bg-dsg-binafsha-secondary transition-all duration-300 group-hover:w-full" />
            </Link>
          ))}
        </nav>

        {/* CTA buttons */}
        <div className="hidden md:flex items-center gap-3">
          <Link
            href="/auth/login"
            className="text-sm font-semibold text-white/80 hover:text-white px-4 py-2 transition-colors"
          >
            {t("login")}
          </Link>
          <Link
            href="/auth/signup"
            className="relative text-sm font-semibold text-white px-5 py-2.5 rounded-xl overflow-hidden group"
          >
            <span className="absolute inset-0 bg-dsg-binafsha-secondary transition-all duration-300 group-hover:scale-105" />
            <span className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity" />
            <span className="relative">{t("signup")}</span>
          </Link>
        </div>

        {/* Mobile menu toggle */}
        <button
          className="md:hidden text-white p-2"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <motion.div
          className="md:hidden glass-dark border-t border-white/10 px-6 py-6 flex flex-col gap-5"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
        >
          {navLinks.map(({ key, href }) => (
            <Link
              key={key}
              href={href}
              className="text-sm font-medium text-white/80 hover:text-white"
              onClick={() => setMenuOpen(false)}
            >
              {t(key)}
            </Link>
          ))}
          <div className="flex flex-col gap-3 pt-2 border-t border-white/10">
            <Link href="/auth/login" className="text-sm font-semibold text-white/80">
              {t("login")}
            </Link>
            <Link
              href="/auth/signup"
              className="text-sm font-semibold text-white bg-dsg-binafsha-secondary px-5 py-2.5 rounded-xl text-center"
            >
              {t("signup")}
            </Link>
          </div>
        </motion.div>
      )}
    </motion.header>
  )
}
