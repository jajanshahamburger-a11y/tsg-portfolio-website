// app/components/rooms/landing/RoomInfoPanel.tsx
"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";

interface RoomInfoPanelProps {
  hoveredRoom: number | null;
  onCellRefReady?: (map: Record<number, HTMLTableCellElement | null>) => void;
  onRoomHover?: (roomId: number | null) => void;
}

const rooms = [
  { id: 5, name: "Kitchen", purpose: "Teaching" },
  { id: 4, name: "Living Room", purpose: "About" },
  { id: 3, name: "Garage", purpose: "Musings" },
  { id: 2, name: "Driveway", purpose: "Projects" },
  { id: 1, name: "Porch", purpose: "Landing", star: true },
];

export default function RoomInfoPanel({
  hoveredRoom,
  onCellRefReady,
  onRoomHover,
}: RoomInfoPanelProps) {
  // Default to the Porch when no room is hovered or when hovered room doesn't exist
  const currentId = hoveredRoom ?? 1;
  const currentRoom = rooms.find((r) => r.id === currentId) ?? rooms.find((r) => r.id === 1)!;
  const router = useRouter();

  const textCellRefs = useRef<Record<number, HTMLTableCellElement | null>>({});

  const roomPaths: Record<number, string> = {
    1: "/",
    2: "/projects",
    3: "/musings",
    4: "/about",
    5: "/teaching",
  };

  const handleRoomClick = (roomId: number) => {
    const path = roomPaths[roomId];
    if (path) {
      router.push(path);
    }
  };

  // Expose refs to parent
  useEffect(() => {
    if (!onCellRefReady) return;
    // Defer to ensure DOM is painted
    const id = requestAnimationFrame(() =>
      onCellRefReady({ ...textCellRefs.current })
    );
    return () => cancelAnimationFrame(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [onCellRefReady]);

  return (
    <div className="w-full pb-8 px-4 flex flex-col items-start font-times-regular">
      {/* Header */}
      <Image
        src="/main.svg"
        alt="Main floor schematic"
        width={140}
        height={140}
        className="hidden md:block w-[5rem] h-auto mb-4"
        priority
      />
      <p className="text-lg capitalize">
        The {currentRoom.name.toLowerCase()}:
      </p>
      <h1 className="text-4xl md:text-6xl leading-none uppercase tracking-wide font-futura-light mb-2">
        {currentRoom.purpose}
      </h1>

      {/* Table */}
      <table className="w-full md:w-3/5 text-center border-collapse font-futura-regular text-base md:text-lg">
        <tbody>
          {rooms.map((room) => (
            <tr
              key={room.id}
              onMouseEnter={() => onRoomHover?.(room.id)}
              onMouseLeave={() => onRoomHover?.(null)}
            >
              <td
                className={` border-white w-1/5 p-2 font-futura-bold border-[0.5px] text-sm transition-colors pt-3 ${
                  room.id === hoveredRoom ? "bg-[#d4d4d4] text-black" : ""
                }`}
              >
                {room.star ? "*" : room.id}
              </td>
              <td
                ref={(el) => {
                  textCellRefs.current[room.id] = el;
                }}
                className="border-white w-3/4 p-2 font-times-regular text-right border-[0.5px] cursor-pointer transition-all"
                onMouseEnter={() => onRoomHover?.(room.id)}
                onMouseLeave={() => onRoomHover?.(null)}
                onClick={() => handleRoomClick(room.id)}
              >
                {room.name}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Footer */}
      <p className="mt-4 italic font-times-italic text-xl">You are Here (*)</p>
    </div>
  );
}
