import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { MobileCtaBar } from "@/components/site/MobileCtaBar";

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main id="main" className="flex-1">
        {children}
      </main>
      {/* Clears the fixed mobile call bar, which is hidden from md up. */}
      <div className="pb-20 md:pb-0">
        <Footer />
      </div>
      <MobileCtaBar />
    </div>
  );
}
