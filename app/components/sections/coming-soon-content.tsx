"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Rocket, Mail, MessageCircle } from "lucide-react";

type ComingSoonContentProps = {
  primaryColor?: string;
  email: string;
  whatsapp: string;
  logoSrc?: string;
};

export default function ComingSoonContent({
  primaryColor = "#318F8C",
  email,
  whatsapp,
  logoSrc = "assets/logo.png",
}: ComingSoonContentProps) {
  return (
    <>
      <motion.div
        className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl border border-white/10 bg-white/10 shadow-[0_0_40px_rgba(49,143,140,0.25)] sm:mb-6 sm:h-20 sm:w-20"
        animate={{ y: [0, -8, 0], rotate: [0, 4, -4, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
      >
        <Image
          src={logoSrc}
          alt="Apotek Bululawang Logo"
          width={64}
          height={64}
          className="h-10 w-10 object-contain sm:h-16 sm:w-16"
          priority
        />
      </motion.div>

      <div className="text-center">
        <motion.span
          className="mb-4 inline-flex max-w-full items-center gap-2 rounded-full border border-white/10 px-3 py-2 text-xs text-white/90 shadow-[0_0_30px_rgba(49,143,140,0.12)] sm:px-4 sm:text-sm"
          style={{ backgroundColor: `${primaryColor}22` }}
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2, duration: 0.5 }}
        >
          <Rocket className="h-4 w-4 shrink-0" />
          <span className="truncate">Website sedang dipersiapkan</span>
        </motion.span>

        <motion.h1
          className="text-3xl font-black leading-tight tracking-tight sm:text-4xl md:text-6xl"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.7 }}
        >
          Coming Very Soon
        </motion.h1>

        <motion.p
          className="mx-auto mt-4 max-w-2xl px-1 text-sm leading-6 text-white/70 sm:mt-5 sm:px-0 sm:text-base sm:leading-7"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45, duration: 0.7 }}
        >
          Sesuatu yang baru sedang kami siapkan. Nantikan pengalaman yang
          lebih modern, cepat, dan nyaman untuk Anda.
        </motion.p>

        <motion.div
          className="mt-6 grid grid-cols-1 gap-3 text-left md:grid-cols-2"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.68, duration: 0.7 }}
        >
          <a
            href={`mailto:${email}`}
            className="rounded-2xl border border-white/10 bg-white/5 p-4 transition hover:-translate-y-1"
          >
            <div className="flex items-start gap-3">
              <div
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl"
                style={{ backgroundColor: `${primaryColor}22` }}
              >
                <Mail className="h-5 w-5" style={{ color: primaryColor }} />
              </div>
              <div className="min-w-0">
                <p className="text-sm font-semibold text-white">Email</p>
                <p className="mt-1 break-all text-xs text-white/70 sm:text-sm">{email}</p>
              </div>
            </div>
          </a>

          <a
            href={`https://wa.me/${whatsapp}`}
            target="_blank"
            rel="noreferrer"
            className="rounded-2xl border border-white/10 bg-white/5 p-4 transition hover:-translate-y-1"
          >
            <div className="flex items-start gap-3">
              <div
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl"
                style={{ backgroundColor: `${primaryColor}22` }}
              >
                <MessageCircle className="h-5 w-5" style={{ color: primaryColor }} />
              </div>
              <div className="min-w-0">
                <p className="text-sm font-semibold text-white">WhatsApp</p>
                <p className="mt-1 break-all text-xs text-white/70 sm:text-sm">+{whatsapp}</p>
              </div>
            </div>
          </a>
        </motion.div>

        <motion.div
          className="mt-8 grid grid-cols-1 gap-3 sm:mt-10 sm:gap-4 md:grid-cols-3"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.75, duration: 0.7 }}
        >
          {[
            {
              title: "KONSULTASI",
              desc: "Melayani konsultasi dengan tenaga ahli.",
            },
            { title: "PELAYANAN", desc: "Menyediakan pelayanan terbaik." },
            { title: "HARGA", desc: "Memiliki harga yang terjangkau." },
          ].map((item) => (
            <motion.div
              key={item.title}
              whileHover={{ y: -6 }}
              className="rounded-2xl border border-white/10 bg-white/5 p-4 text-left sm:p-5"
            >
              <p className="text-sm font-semibold text-white">{item.title}</p>
              <p className="mt-2 text-sm leading-6 text-white/65">{item.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </>
  );
}