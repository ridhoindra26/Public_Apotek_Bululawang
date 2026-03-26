"use client";

import { motion } from "framer-motion";
import { RefreshCcw, TriangleAlert, MessageCircle } from "lucide-react";

type ErrorContentProps = {
  primaryColor?: string;
  whatsapp: string;
  reset: () => void;
};

export default function ErrorContent({
  primaryColor = "#318F8C",
  whatsapp,
  reset,
}: ErrorContentProps) {
  return (
    <div className="text-center">
      <motion.div
        className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl border border-white/10 bg-white/10 shadow-[0_0_40px_rgba(49,143,140,0.25)] sm:h-20 sm:w-20"
        animate={{ y: [0, -8, 0], rotate: [0, 4, -4, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
      >
        <TriangleAlert
          className="h-8 w-8 sm:h-10 sm:w-10"
          style={{ color: primaryColor }}
        />
      </motion.div>

      <motion.p
        className="text-sm font-semibold tracking-[0.3em] text-white/60"
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15, duration: 0.7 }}
      >
        SYSTEM ERROR
      </motion.p>

      <motion.h1
        className="mt-3 text-3xl font-black leading-tight tracking-tight sm:text-4xl md:text-6xl"
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.7 }}
      >
        Terjadi Kesalahan
      </motion.h1>

      <motion.p
        className="mx-auto mt-4 max-w-xl text-sm leading-6 text-white/70 sm:text-base sm:leading-7"
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.45, duration: 0.7 }}
      >
        Maaf, terjadi kendala saat memuat halaman ini. Silakan coba lagi,
        kembali beberapa saat nanti, atau hubungi kami melalui WhatsApp.
      </motion.p>

      <motion.div
        className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row"
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6, duration: 0.7 }}
      >
        <button
          onClick={reset}
          className="inline-flex items-center gap-2 rounded-2xl px-5 py-3 text-sm font-semibold text-white transition hover:scale-[1.02]"
          style={{ backgroundColor: primaryColor }}
        >
          <RefreshCcw className="h-4 w-4" />
          Coba Lagi
        </button>

        <a
          href={`https://wa.me/${whatsapp}`}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 rounded-2xl border border-white/10 bg-white/10 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/15"
        >
          <MessageCircle className="h-4 w-4" />
          Hubungi WhatsApp
        </a>
      </motion.div>
    </div>
  );
}