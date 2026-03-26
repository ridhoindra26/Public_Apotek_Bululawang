import React from "react";

type GlassCardProps = {
  children: React.ReactNode;
  className?: string;
};

export default function GlassCard({ children, className = "" }: GlassCardProps) {
  return (
    <div
      className={`rounded-[24px] border border-white/10 bg-white/5 p-4 shadow-2xl backdrop-blur-xl sm:rounded-[32px] sm:p-6 md:p-10 ${className}`}
    >
      {children}
    </div>
  );
}