"use client"
import { useTranslations } from "next-intl"
import { Link, usePathname } from "@/lib/navigation"
import { motion, useScroll, useMotionValueEvent, AnimatePresence } from "framer-motion"
import { useState } from "react"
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

  useMotionValueEvent(scrollY, "change", (y) => {
    setScrolled(y > 60)
  })

  return (
    <>
      <div className="fixed top-0 inset-x-0 z-50 pointer-events-none">
        <motion.div
          initial={{ y: -80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] }}
          className="pointer-events-auto"
        >
          <AnimatePresence mode="wait">
            {!scrolled ? (
              /* ── Full-width transparent nav ── */
              <motion.div
                key="top"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
                className="mx-auto max-w-[1440px] px-6 py-5 flex items-center justify-between"
              >
                <Link href="/" className="flex items-center gap-2.5 group">
                  <div className="relative w-7 h-7">
                    <div className="absolute inset-0 rounded-full bg-dsg-binafsha-secondary blur-md opacity-60 group-hover:opacity-100 transition-opacity" />
                    <div className="relative w-7 h-7 rounded-full bg-dsg-binafsha-secondary flex items-center justify-center">
                      <span className="text-white font-bold text-xs">S</span>
                    </div>
                  </div>
                  <span className="text-white font-bold text-xl tracking-tight">Safionix</span>
                </Link>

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

                <div className="hidden md:flex items-center gap-3">
                  <Link
                    href="/auth/login"
                    className="text-sm font-semibold text-white/80 hover:text-white px-4 py-2 transition-colors"
                  >
                    {t("login")}
                  </Link>
                  <Link
                    href="/auth/signup"
                    className="text-sm font-semibold text-white px-5 py-2.5 rounded-xl bg-dsg-binafsha-secondary hover:shadow-[0_0_24px_rgba(126,0,225,0.5)] transition-all"
                  >
                    {t("signup")}
                  </Link>
                </div>

                <button
                  className="md:hidden text-white p-2"
                  onClick={() => setMenuOpen(!menuOpen)}
                  aria-label="Toggle menu"
                >
                  {menuOpen ? <X size={22} /> : <Menu size={22} />}
                </button>
              </motion.div>
            ) : (
              /* ── Floating pill nav ── */
              <motion.div
                key="pill"
                initial={{ opacity: 0, y: -16, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -16, scale: 0.96 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] }}
                className="flex justify-center mt-4 px-4"
              >
                <div className="flex items-center gap-1 px-2 py-1.5 rounded-full bg-[#0e0e0e]/90 backdrop-blur-2xl border border-white/[0.08] shadow-[0_8px_40px_rgba(0,0,0,0.5)]">
                  {/* Logo */}
                  <Link href="/" className="flex items-center gap-2 px-3 py-1.5 rounded-full hover:bg-white/[0.06] transition-colors">
                    <div className="w-5 h-5 rounded-full bg-dsg-binafsha-secondary flex items-center justify-center shrink-0">
                      <span className="text-white font-bold text-[10px]">S</span>
                    </div>
                    <span className="text-white font-semibold text-sm">Safionix</span>
                  </Link>

                  <div className="w-px h-4 bg-white/10 mx-0.5" />

                  {/* Links */}
                  <nav className="hidden md:flex items-center">
                    {navLinks.map(({ key, href }) => (
                      <Link
                        key={key}
                        href={href}
                        className="text-xs font-medium text-white/55 hover:text-white px-3 py-1.5 rounded-full hover:bg-white/[0.06] transition-all"
                      >
                        {t(key)}
                      </Link>
                    ))}
                  </nav>

                  <div className="hidden md:block w-px h-4 bg-white/10 mx-0.5" />

                  {/* Login */}
                  <Link
                    href="/auth/login"
                    className="hidden md:block text-xs font-medium text-white/55 hover:text-white px-3 py-1.5 rounded-full hover:bg-white/[0.06] transition-all"
                  >
                    {t("login")}
                  </Link>

                  {/* CTA */}
                  <Link
                    href="/auth/signup"
                    className="text-xs font-semibold text-white px-4 py-2 rounded-full bg-dsg-binafsha-secondary hover:shadow-[0_0_16px_rgba(126,0,225,0.6)] transition-all ml-0.5"
                  >
                    {t("signup")}
                  </Link>

                  {/* Mobile hamburger */}
                  <button
                    className="md:hidden text-white/60 hover:text-white p-1.5 rounded-full hover:bg-white/[0.06] transition-colors ml-1"
                    onClick={() => setMenuOpen(!menuOpen)}
                    aria-label="Toggle menu"
                  >
                    {menuOpen ? <X size={15} /> : <Menu size={15} />}
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-x-4 top-[72px] z-40 rounded-2xl bg-[#0e0e0e]/95 backdrop-blur-xl border border-white/[0.08] shadow-2xl"
          >
            <nav className="flex flex-col p-3 gap-0.5">
              {navLinks.map(({ key, href }) => (
                <Link
                  key={key}
                  href={href}
                  onClick={() => setMenuOpen(false)}
                  className="text-sm font-medium text-white/70 hover:text-white px-4 py-3 rounded-xl hover:bg-white/[0.06] transition-all"
                >
                  {t(key)}
                </Link>
              ))}
              <div className="h-px bg-white/[0.08] my-1.5 mx-1" />
              <Link
                href="/auth/login"
                onClick={() => setMenuOpen(false)}
                className="text-sm font-medium text-white/70 hover:text-white px-4 py-3 rounded-xl hover:bg-white/[0.06] transition-all"
              >
                {t("login")}
              </Link>
              <Link
                href="/auth/signup"
                onClick={() => setMenuOpen(false)}
                className="text-sm font-semibold text-white px-4 py-3 rounded-xl bg-dsg-binafsha-secondary text-center mt-0.5"
              >
                {t("signup")}
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
