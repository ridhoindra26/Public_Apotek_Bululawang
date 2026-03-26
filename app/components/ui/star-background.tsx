"use client";

import React, { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";

type StarBackgroundProps = {
  primaryColor?: string;
  starCount?: number;
  showShootingStars?: boolean;
};

export default function StarBackground({
  primaryColor = "#318F8C",
  starCount = 80,
  showShootingStars = true,
}: StarBackgroundProps) {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [mounted, setMounted] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    setMounted(true);

    const checkScreen = () => {
      setIsMobile(window.innerWidth < 640);
    };

    const handleMouseMove = (e: MouseEvent) => {
      if (window.innerWidth < 640) return;

      const { innerWidth, innerHeight } = window;
      const x = (e.clientX / innerWidth - 0.5) * 2;
      const y = (e.clientY / innerHeight - 0.5) * 2;
      setMousePosition({ x, y });
    };

    checkScreen();
    window.addEventListener("resize", checkScreen);
    window.addEventListener("mousemove", handleMouseMove);

    return () => {
      window.removeEventListener("resize", checkScreen);
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  const stars = useMemo(
    () =>
      Array.from({ length: starCount }, (_, i) => ({
        id: i,
        size: Math.random() * 3 + 1,
        x: Math.random() * 100,
        y: Math.random() * 100,
        duration: Math.random() * 3 + 2,
        delay: Math.random() * 3,
        opacity: Math.random() * 0.6 + 0.2,
      })),
    [starCount]
  );

  const shootingStars = useMemo(
    () =>
      Array.from({ length: 4 }, (_, i) => ({
        id: i,
        top: 10 + i * 18,
        left: 55 + i * 8,
        delay: i * 2.4,
        duration: 2.5 + i * 0.4,
      })),
    []
  );

  if (!mounted) return null;

  return (
    <>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(49,143,140,0.22),_transparent_35%),radial-gradient(circle_at_bottom,_rgba(49,143,140,0.12),_transparent_30%)]" />

      <motion.div
        className="absolute -top-24 left-1/2 h-[18rem] w-[18rem] -translate-x-1/2 rounded-full blur-3xl sm:-top-32 sm:h-[28rem] sm:w-[28rem]"
        style={{ backgroundColor: `${primaryColor}22` }}
        animate={{
          x: isMobile ? 0 : mousePosition.x * 20,
          y: isMobile ? 0 : mousePosition.y * 20,
        }}
        transition={{ type: "spring", stiffness: 40, damping: 20 }}
      />

      <motion.div
        className="absolute bottom-0 left-4 h-52 w-52 rounded-full blur-3xl sm:left-10 sm:h-72 sm:w-72"
        style={{ backgroundColor: `${primaryColor}18` }}
        animate={{
          x: isMobile ? 0 : mousePosition.x * -25,
          y: isMobile ? 0 : mousePosition.y * -25,
        }}
        transition={{ type: "spring", stiffness: 35, damping: 18 }}
      />

      <div className="absolute inset-0 overflow-hidden">
        {stars.slice(0, isMobile ? Math.floor(starCount * 0.55) : starCount).map((star) => (
          <motion.span
            key={star.id}
            className="absolute rounded-full bg-white"
            style={{
              width: `${star.size}px`,
              height: `${star.size}px`,
              left: `${star.x}%`,
              top: `${star.y}%`,
              opacity: star.opacity,
              boxShadow: "0 0 12px rgba(255,255,255,0.8)",
            }}
            animate={{
              opacity: [star.opacity, 1, star.opacity],
              scale: [1, 1.5, 1],
              y: [0, -4, 0],
            }}
            transition={{
              duration: star.duration,
              repeat: Infinity,
              delay: star.delay,
              ease: "easeInOut",
            }}
          />
        ))}

        {showShootingStars &&
          !isMobile &&
          shootingStars.map((item) => (
            <motion.div
              key={item.id}
              className="absolute h-px w-28 rotate-[25deg] bg-gradient-to-r from-white via-white/80 to-transparent"
              style={{ top: `${item.top}%`, left: `${item.left}%` }}
              animate={{
                x: [0, 180],
                y: [0, 90],
                opacity: [0, 1, 0],
              }}
              transition={{
                duration: item.duration,
                repeat: Infinity,
                delay: item.delay,
                repeatDelay: 2.5,
                ease: "easeOut",
              }}
            />
          ))}
      </div>
    </>
  );
}