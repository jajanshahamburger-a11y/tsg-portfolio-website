"use client";

import { useRouter } from "next/navigation";
import React from "react";

export const FLOORPLAN_VIEWBOX = { width: 591.48, height: 1483.23 } as const;

export type FloorplanAnchorPoint = { x: number; y: number };

// Returns an anchor in viewBox coordinates for each room id.
// These points are chosen on the left edge center of each room, so connectors
// naturally head toward the RoomInfoPanel to the left.
export function getRoomAnchor(roomId: number): FloorplanAnchorPoint | null {
  switch (roomId) {
    case 2: {
      // Projects rect: x=384.28, y=1122.1, w=161.75, h=283.07
      return { x: 384.28, y: 1122.1 + 283.07 / 2 };
    }
    case 3: {
      // Musings rect: x=324.82, y=730.46, w=266.16, h=391.64
      return { x: 324.82, y: 730.46 + 391.64 / 2 };
    }
    case 4: {
      // About polygon includes a left vertical segment at x=0.5 from y=649.88 to y=1000.65
      return { x: 0.5, y: (649.88 + 1000.65) / 2 };
    }
    case 5: {
      // Teaching rect: x=30.46, y=457.59, w=293.41, h=192.29
      return { x: 30.46, y: 457.59 + 192.29 / 2 };
    }
    case 6: {
      // Contact rect: x=30.46, y=239.19, w=293.41, h=218.4
      return { x: 30.46, y: 239.19 + 218.4 / 2 };
    }
    default:
      return null;
  }
}

interface FloorplanProps {
  hoveredRoom: number | null;
  svgRef?: React.Ref<SVGSVGElement>;
  onRoomHover?: (roomId: number | null) => void;
}

export default function Floorplan({
  hoveredRoom,
  svgRef,
  onRoomHover,
}: FloorplanProps) {
  const numberColor = (roomId: number) =>
    hoveredRoom === roomId ? "#000000" : "#ffffff";
  const router = useRouter();

  const roomPaths: Record<number, string> = {
    2: "/projects",
    3: "/musings",
    4: "/about",
    5: "/teaching",
    6: "/contact",
  };

  const highlight = (roomId: number) =>
    hoveredRoom === roomId ? "#d4d4d4" : "transparent";

  const handleRoomClick = (roomId: number) => {
    const path = roomPaths[roomId];
    if (path) {
      router.push(path);
    }
  };

  return (
    <svg
      ref={svgRef}
      viewBox={`0 0 ${FLOORPLAN_VIEWBOX.width} ${FLOORPLAN_VIEWBOX.height}`}
      xmlns="http://www.w3.org/2000/svg"
      className="h-full w-auto"
      style={{ strokeWidth: "1.25px" }}
    >
      {/* Projects - ID 2 */}
      <rect
        x="384.28"
        y="1122.1"
        width="161.75"
        height="283.07"
        stroke="#ffffff"
        vectorEffect="non-scaling-stroke"
        fill={highlight(2)}
        className="cursor-pointer transition-colors"
        onClick={() => handleRoomClick(2)}
        onMouseEnter={() => onRoomHover?.(2)}
        onMouseLeave={() => onRoomHover?.(null)}
      />
      {/* Musings - ID 3 */}
      <rect
        x="324.82"
        y="730.46"
        width="266.16"
        height="391.64"
        stroke="#ffffff"
        vectorEffect="non-scaling-stroke"
        fill={highlight(3)}
        className="cursor-pointer transition-colors"
        onClick={() => handleRoomClick(3)}
        onMouseEnter={() => onRoomHover?.(3)}
        onMouseLeave={() => onRoomHover?.(null)}
      />
      {/* About - ID 4 */}
      <polygon
        points="501.08 457.59 501.08 730.46 189.1 730.46 189.1 843.77 324.82 843.77 324.82 1000.65 0.5 1000.65 0.5 649.88 407.09 649.88 407.09 457.59 501.08 457.59"
        stroke="#ffffff"
        vectorEffect="non-scaling-stroke"
        fill={highlight(4)}
        className="cursor-pointer transition-colors"
        onClick={() => handleRoomClick(4)}
        onMouseEnter={() => onRoomHover?.(4)}
        onMouseLeave={() => onRoomHover?.(null)}
      />
      {/* Teaching - ID 5 */}
      <rect
        x="30.46"
        y="457.59"
        width="293.41"
        height="192.29"
        stroke="#ffffff"
        vectorEffect="non-scaling-stroke"
        fill={highlight(5)}
        className="cursor-pointer transition-colors"
        onClick={() => handleRoomClick(5)}
        onMouseEnter={() => onRoomHover?.(5)}
        onMouseLeave={() => onRoomHover?.(null)}
      />
      {/* Contact - ID 6 */}
      <rect
        x="30.46"
        y="239.19"
        width="293.41"
        height="218.4"
        stroke="#ffffff"
        vectorEffect="non-scaling-stroke"
        fill={highlight(6)}
        className="cursor-pointer transition-colors"
        onClick={() => handleRoomClick(6)}
        onMouseEnter={() => onRoomHover?.(6)}
        onMouseLeave={() => onRoomHover?.(null)}
      />
      {/* Optional: Porch / Walkway ID 1 (non-interactive) */}
      <rect
        x="1.98"
        y="1405.17"
        width="589"
        height="77.56"
        stroke="#ffffff"
        vectorEffect="non-scaling-stroke"
        fill="transparent"
      />

      {/* Additional floorplan outlines */}
      {/* Upper right small room */}
      <rect
        x="501.08"
        y="457.59"
        width="89.9"
        height="272.87"
        stroke="#ffffff"
        vectorEffect="non-scaling-stroke"
        fill="transparent"
      />
      {/* Upper right vertical corridor */}
      <rect
        x="407.09"
        y="239.19"
        width="183.89"
        height="218.4"
        stroke="#ffffff"
        vectorEffect="non-scaling-stroke"
        fill="transparent"
      />
      {/* Connecting lines between rooms */}
      <polyline
        points="323.87 457.59 324.82 457.59 407.09 457.59"
        stroke="#ffffff"
        vectorEffect="non-scaling-stroke"
        fill="transparent"
      />
      <line
        x1="407.09"
        y1="538.84"
        x2="323.87"
        y2="538.84"
        stroke="#ffffff"
        vectorEffect="non-scaling-stroke"
      />
      <line
        x1="408.04"
        y1="239.19"
        x2="324.82"
        y2="239.19"
        stroke="#ffffff"
        vectorEffect="non-scaling-stroke"
      />
      <polyline
        points="407.09 330.9 323.87 330.9 407.09 396.87 323.87 396.87"
        stroke="#ffffff"
        vectorEffect="non-scaling-stroke"
        fill="transparent"
      />
      {/* Small top left rectangles */}
      <rect
        x="208.83"
        y="141.96"
        width="97.23"
        height="97.23"
        stroke="#ffffff"
        vectorEffect="non-scaling-stroke"
        fill="transparent"
      />
      <rect
        x="232.03"
        y="0.5"
        width="56.31"
        height="141.46"
        stroke="#ffffff"
        vectorEffect="non-scaling-stroke"
        fill="transparent"
      />

      <rect
        x="30.46"
        y="1000.65"
        width="294.36"
        height="121.45"
        stroke="#ffffff"
        vectorEffect="non-scaling-stroke"
        fill="transparent"
      />
      <rect
        x="177.64"
        y="1122.1"
        width="100.11"
        height="283.07"
        stroke="#ffffff"
        vectorEffect="non-scaling-stroke"
        fill="transparent"
      />
      <line
        x1="177.64"
        y1="1170"
        x2="277.75"
        y2="1170"
        stroke="#ffffff"
        vectorEffect="non-scaling-stroke"
      />
      <line
        x1="177.64"
        y1="1201.28"
        x2="277.75"
        y2="1201.28"
        stroke="#ffffff"
        vectorEffect="non-scaling-stroke"
      />
      <line
        x1="177.64"
        y1="1232.57"
        x2="277.75"
        y2="1232.57"
        stroke="#ffffff"
        vectorEffect="non-scaling-stroke"
      />
      <line
        x1="177.64"
        y1="1263.86"
        x2="277.75"
        y2="1263.86"
        stroke="#ffffff"
        vectorEffect="non-scaling-stroke"
      />
      {/* room labels */}
      <text
        x="554.93"
        y="1453.61"
        fill={numberColor(1)}
        fontFamily="Hershey-Noailles-Futura-Duplex-Bold, fontName"
        fontSize="32"
        fontWeight="700"
      >
        1
      </text>
      <text
        x="398.49"
        y="1156.87"
        fill={numberColor(2)}
        fontFamily="Hershey-Noailles-Futura-Duplex-Bold, fontName"
        fontSize="32"
        fontWeight="700"
      >
        2
      </text>
      <text
        x="339.03"
        y="765.23"
        fill={numberColor(3)}
        fontFamily="Hershey-Noailles-Futura-Duplex-Bold, fontName"
        fontSize="32"
        fontWeight="700"
      >
        3
      </text>
      <text
        x="14.75"
        y="684.65"
        fill={numberColor(4)}
        fontFamily="Hershey-Noailles-Futura-Duplex-Bold, fontName"
        fontSize="32"
        fontWeight="700"
      >
        4
      </text>
      <text
        x="44.67"
        y="492.36"
        fill={numberColor(5)}
        fontFamily="Hershey-Noailles-Futura-Duplex-Bold, fontName"
        fontSize="32"
        fontWeight="700"
      >
        5
      </text>
      <text
        x="44.67"
        y="273.96"
        fill={numberColor(6)}
        fontFamily="Hershey-Noailles-Futura-Duplex-Bold, fontName"
        fontSize="32"
        fontWeight="700"
      >
        6
      </text>
    </svg>
  );
}
