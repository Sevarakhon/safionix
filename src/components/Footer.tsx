import { useTranslations } from "next-intl"
import { Link } from "@/lib/navigation"
import { FaInstagram, FaWhatsapp, FaTelegram, FaLinkedin } from "react-icons/fa6"

const socials = [
  { icon: FaInstagram, href: "https://instagram.com/safionix", label: "Instagram" },
  { icon: FaWhatsapp, href: "https://wa.me/message/safionix", label: "WhatsApp" },
  { icon: FaTelegram, href: "https://t.me/safionix", label: "Telegram" },
  { icon: FaLinkedin, href: "https://linkedin.com/company/safionix", label: "LinkedIn" },
]

export default function Footer() {
  const t = useTranslations("footer")

  return (
    <footer className="bg-dsg-black-main border-t border-white/8 mt-32">
      <div className="mx-auto max-w-[1440px] px-6 py-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Brand + tagline */}
          <div className="flex items-center gap-3">
            <div className="w-6 h-6 rounded-full bg-dsg-binafsha-secondary flex items-center justify-center">
              <span className="text-white font-bold text-[10px]">S</span>
            </div>
            <div>
              <span className="text-white font-bold">Safionix</span>
              <p className="text-white/40 text-xs mt-0.5">{t("tagline")}</p>
            </div>
          </div>

          {/* Social icons */}
          <div className="flex items-center gap-4">
            {socials.map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="w-9 h-9 rounded-lg bg-white/8 flex items-center justify-center text-white/50 hover:text-white hover:bg-white/16 transition-all"
              >
                <Icon size={16} />
              </a>
            ))}
          </div>

          {/* Legal links */}
          <div className="flex items-center gap-4 text-xs text-white/40">
            <span>© {new Date().getFullYear()} Safionix. {t("legal")}</span>
            <Link href="/terms" className="hover:text-white/70 transition-colors">
              {t("terms")}
            </Link>
            <Link href="/privacy" className="hover:text-white/70 transition-colors">
              {t("privacy")}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
