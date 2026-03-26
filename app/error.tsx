"use client";

import { useEffect } from "react";
import StarBackground from "@/components/ui/star-background";
import GlassCard from "@/components/ui/glass-card";
import ErrorContent from "@/components/sections/error-content";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#061414] text-white">
      <StarBackground
        primaryColor="#318F8C"
        starCount={50}
        showShootingStars={false}
      />

      <section className="relative z-10 flex min-h-screen items-center justify-center px-4 py-8 sm:px-6 sm:py-16">
        <div className="w-full max-w-2xl">
          <GlassCard>
            <ErrorContent
              primaryColor="#318F8C"
              whatsapp="6282142799191"
              reset={reset}
            />
          </GlassCard>
        </div>
      </section>
    </main>
  );
}