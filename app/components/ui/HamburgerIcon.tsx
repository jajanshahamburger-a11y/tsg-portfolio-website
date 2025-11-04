"use client";

import React from "react";

type HamburgerIconProps = {
  width?: number;
  height?: number;
  strokeWidth?: number;
  className?: string;
  title?: string;
};

export default function HamburgerIcon({
  width = 28,
  height = 20,
  strokeWidth = 1.5,
  className = "",
  title,
}: HamburgerIconProps) {
  const lineProps = {
    stroke: "currentColor",
    strokeWidth,
    strokeLinecap: "round" as const,
  };

  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 28 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden={title ? undefined : true}
      role={title ? "img" : "presentation"}
      className={className}
    >
      {title ? <title>{title}</title> : null}
      <line x1={2} y1={4} x2={26} y2={4} {...lineProps} />
      <line x1={6} y1={10} x2={26} y2={10} {...lineProps} />
      <line x1={10} y1={16} x2={26} y2={16} {...lineProps} />
    </svg>
  );
}


