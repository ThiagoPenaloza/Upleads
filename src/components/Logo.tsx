import { ArrowUpRight } from "lucide-react";
import React from "react";

interface LogoProps {
  className?: string;
  iconSize?: number;
}

export default function Logo({ className = "", iconSize = 20 }: LogoProps) {
  return (
    <span
      className={`inline-flex items-center gap-1 font-semibold tracking-tight text-white select-none group transition-colors duration-300 text-lg sm:text-2xl ${className}`}
      tabIndex={-1}
      aria-label="Upleads logo"
    >
      <span className="relative flex items-center">
        <span className="mr-0.5 flex items-center">
          Up
          <ArrowUpRight
            className="ml-0.5 text-cyan-400 transition-transform transition-colors duration-300 group-hover:-translate-y-1 group-hover:text-cyan-300"
            width={iconSize}
            height={iconSize}
            aria-hidden
          />
        </span>
        leads
      </span>
    </span>
  );
}
