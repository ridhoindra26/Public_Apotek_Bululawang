"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { House, SearchX, MessageCircle } from "lucide-react";

type NotFoundContentProps = {
  primaryColor?: string;
  whatsapp: string;
};

export default function NotFoundContent({
  primaryColor = "#318F8C",
  whatsapp,
}: NotFoundContentProps) {
  return (
    <div className="text-center">
      <motion.div
        className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl border border-white/10 bg-white/10 shadow-[0_0_40px_rgba(49,143,140,0.25)] sm:h-20 sm:w-20"
        animate={{ y: [0, -8, 0], rotate: [0, 4, -4, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
      >
        <SearchX className="h-8 w-8 sm:h-10 sm:w-10" style={{ color: primaryColor }} />
      </motion.div>

      <motion.p
        className="text-sm font-semibold tracking-[0.3em] text-white/60"
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15, duration: 0.7 }}
      >
        ERROR 404
      </motion.p>

      <motion.h1
        className="mt-3 text-3xl font-black leading-tight tracking-tight sm:text-4xl md:text-6xl"
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.7 }}
      >
        Halaman Tidak Ditemukan
      </motion.h1>

      <motion.p
        className="mx-auto mt-4 max-w-xl text-sm leading-6 text-white/70 sm:text-base sm:leading-7"
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.45, duration: 0.7 }}
      >
        Maaf, halaman yang Anda cari tidak tersedia atau mungkin sudah dipindahkan.
        Silakan kembali ke beranda atau hubungi kami melalui WhatsApp.
      </motion.p>

      <motion.div
        className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row"
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6, duration: 0.7 }}
      >
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-2xl px-5 py-3 text-sm font-semibold text-white transition hover:scale-[1.02]"
          style={{ backgroundColor: primaryColor }}
        >
          <House className="h-4 w-4" />
          Kembali ke Beranda
        </Link>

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