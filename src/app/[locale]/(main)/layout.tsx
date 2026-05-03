import Navbar from "@/components/Navbar"
import Footer from "@/components/Footer"
import LenisProvider from "@/components/providers/LenisProvider"
import CustomCursor from "@/components/ui/CustomCursor"

export default function MainLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <LenisProvider>
      <CustomCursor />
      <div className="relative min-h-screen bg-dsg-black-main text-white overflow-x-hidden">
        <Navbar />
        <main>{children}</main>
        <Footer />
      </div>
    </LenisProvider>
  )
}
