"use client";

import React from "react";

type Props = {
  target?: "parent" | "window";
  position?: "top" | "bottom";
  height?: string;
  strength?: number;
  divCount?: number;
  curve?: string;
  exponential?: boolean;
  opacity?: number;
};

export default function GradualBlur({
  target = "parent",
  position = "bottom",
  height = "7rem",
  strength = 2,
  divCount = 5,
  curve = "bezier",
  exponential = false,
  opacity = 1
}: Props) {
  const isTop = position === "top";

  return (
    <section
      style={{
        position: "relative",
        height,
        overflow: "hidden",
        pointerEvents: "none"
      }}
    >
      <div style={{ height: "100%", overflowY: "auto", padding: "0" }}>
        {/* Content goes here */}
      </div>

      <div
        style={{
          position: "absolute",
          [isTop ? "top" : "bottom"]: 0,
          left: 0,
          right: 0,
          height,
          pointerEvents: "none",
          display: "flex",
          flexDirection: isTop ? "column" : "column-reverse"
        }}
      >
        {Array.from({ length: divCount }).map((_, i) => {
          const progress = i / Math.max(divCount - 1, 1);
          const blurAmount = strength * (1 + (exponential ? Math.pow(progress, 1.6) : progress) * 0.8);
          const layerOpacity = opacity * (1 - (exponential ? Math.pow(progress, 1.6) : progress));

          return (
            <div
              key={i}
              style={{
                flex: 1,
                background: `linear-gradient(${
                  isTop ? "180deg" : "0deg"
                }, rgba(0, 0, 0, ${Math.max(layerOpacity * 0.6, 0.1)}), transparent)`,
                filter: `blur(${blurAmount}px)`,
                backdropFilter: `blur(${blurAmount}px)`
              }}
            />
          );
        })}
      </div>
    </section>
  );
}
