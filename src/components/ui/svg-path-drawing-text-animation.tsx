import React from "react";
import { cn } from "@/lib/utils";

interface PathAnimationProps {
  text: string;
  className?: string;
}

const PathAnimation = ({ text, className }: PathAnimationProps) => {
  return (
    <div className={cn("relative w-full", className)}>
      <svg
        viewBox="0 0 800 120"
        className="w-full h-auto"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="pathGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="hsl(199, 90%, 60%)" />
            <stop offset="50%" stopColor="hsl(207, 90%, 54%)" />
            <stop offset="100%" stopColor="hsl(207, 80%, 70%)" />
          </linearGradient>
          <mask id={`textMask-${text.replace(/\s/g, "")}`}>
            <rect width="100%" height="100%" fill="black" />
            <text
              x="50%"
              y="55%"
              textAnchor="middle"
              dominantBaseline="middle"
              fill="white"
              className="font-heading font-bold"
              style={{ fontSize: "72px" }}
            >
              {text}
            </text>
          </mask>

          {/* Animated stroke path */}
          <clipPath id={`textClip-${text.replace(/\s/g, "")}`}>
            <text
              x="50%"
              y="55%"
              textAnchor="middle"
              dominantBaseline="middle"
              className="font-heading font-bold"
              style={{ fontSize: "72px" }}
            >
              {text}
            </text>
          </clipPath>
        </defs>

        {/* Background stroke text */}
        <text
          x="50%"
          y="55%"
          textAnchor="middle"
          dominantBaseline="middle"
          fill="none"
          stroke="hsl(215, 15%, 20%)"
          strokeWidth="1"
          className="font-heading font-bold"
          style={{ fontSize: "72px" }}
        >
          {text}
        </text>

        {/* Animated drawing stroke */}
        <text
          x="50%"
          y="55%"
          textAnchor="middle"
          dominantBaseline="middle"
          fill="none"
          stroke="url(#pathGrad)"
          strokeWidth="1.5"
          strokeLinecap="round"
          className="font-heading font-bold animate-path-draw"
          style={{ fontSize: "72px" }}
        >
          {text}
        </text>

        {/* Fill that fades in */}
        <text
          x="50%"
          y="55%"
          textAnchor="middle"
          dominantBaseline="middle"
          fill="url(#pathGrad)"
          className="font-heading font-bold animate-path-fill"
          style={{ fontSize: "72px" }}
        >
          {text}
        </text>
      </svg>
    </div>
  );
};

export default PathAnimation;
