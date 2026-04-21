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
  return (
    <section style={{ position: "relative", height, overflow: "hidden" }}>
      <div style={{ height: "100%", overflowY: "auto", padding: "6rem 2rem" }}>
        {/* Content Here - such as an image or text */}
      </div>

      <div
        style={{
          position: "absolute",
          [position === "top" ? "top" : "bottom"]: 0,
          left: 0,
          right: 0,
          height,
          background: `linear-gradient(${
            position === "top" ? "180deg" : "0deg"
          }, rgba(0, 0, 0, ${opacity}), transparent)`,
          pointerEvents: "none"
        }}
      />
    </section>
  );
}
