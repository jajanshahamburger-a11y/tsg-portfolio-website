"use client";

import React from "react";

type ArrowIconProps = {
  width?: number;
  height?: number;
  strokeWidth?: number;
  className?: string;
  title?: string;
};

export default function ArrowIcon({
  width = 32,
  height = 14,
  strokeWidth = 0.5,
  className = "",
  title,
}: ArrowIconProps) {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 32 14"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden={title ? undefined : true}
      role={title ? "img" : "presentation"}
      className={className}
    >
      {title ? <title>{title}</title> : null}
      <path
        d="M0.75 7.2666L0.880859 7.33789C2.65235 8.29426 4.19983 9.25829 5.52344 10.2305C6.8471 11.2027 7.94551 12.1819 8.82129 13.166L8.89648 13.25H9.5127V12.7354C9.5127 11.9142 9.42637 11.0171 9.25488 10.0449C9.11155 9.2324 8.92917 8.51183 8.70801 7.88477L16.4209 8.24316C17.516 10.2799 18.7402 11.8566 20.1016 12.959L20.1699 13.0146H31.25V12.7646C31.25 11.3932 30.9445 10.1807 30.3252 9.13672L30.3242 9.13574C29.774 8.22264 29.0425 7.51131 28.1328 7.00488C29.0238 6.52699 29.7452 5.83184 30.293 4.92285L30.2939 4.9209C30.9333 3.83935 31.25 2.60841 31.25 1.23535V0.985352H20.1709L20.1025 1.04004C19.4673 1.54688 18.8172 2.23991 18.1523 3.11328H18.1533C17.4972 3.94859 16.9195 4.82955 16.4199 5.75586L8.70312 6.11523C8.94492 5.41562 9.1394 4.66687 9.28613 3.86914L9.28711 3.86328C9.43714 2.93097 9.5127 2.06449 9.5127 1.26465V0.75H8.89844L8.82422 0.831055C8.21873 1.488 7.49583 2.16705 6.65527 2.86719C5.81687 3.56549 4.90463 4.2454 3.91797 4.90625H3.91699C2.90594 5.54955 1.89488 6.13429 0.884766 6.66016L0.75 6.73047V7.2666Z"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        fill="none"
      />
    </svg>
  );
}
