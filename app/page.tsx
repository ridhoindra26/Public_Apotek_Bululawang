import StarBackground from "@/components/ui/star-background";
import GlassCard from "@/components/ui/glass-card";
import ComingSoonContent from "@/components/sections/coming-soon-content";

export default function Page() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-[#061414] text-white">
      <StarBackground primaryColor="#318F8C" starCount={80} showShootingStars />
      <section className="relative z-10 flex min-h-screen items-center justify-center px-4 py-8 sm:px-6 sm:py-16">
        <div className="w-full max-w-3xl">
          <GlassCard>
            <ComingSoonContent
              primaryColor="#318F8C"
              email="admin_bululawang1@apotekbululawang.com"
              whatsapp="6282142799191"
              logoSrc="/assets/logo.png"
            />
          </GlassCard>
        </div>
      </section>
    </main>
  );
}