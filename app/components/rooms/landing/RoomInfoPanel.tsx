// app/components/rooms/landing/RoomInfoPanel.tsx
"use client";

import React from "react";

interface RoomInfoPanelProps {
  hoveredRoom: number | null;
}

const rooms = [
  { id: 6, name: "Bedroom", purpose: "Contact" },
  { id: 5, name: "Kitchen", purpose: "Teaching" },
  { id: 4, name: "Living Room", purpose: "About" },
  { id: 3, name: "Garage", purpose: "Musings" },
  { id: 2, name: "Driveway", purpose: "Projects" },
  { id: 1, name: "Porch", purpose: "Landing", star: true },
];

export default function RoomInfoPanel({ hoveredRoom }: RoomInfoPanelProps) {
  // Default to the Porch when no room is hovered
  const currentId = hoveredRoom ?? 1;
  const currentRoom = rooms.find((r) => r.id === currentId)!;

  return (
    <div className="w-full pb-8 px-4 text-white flex flex-col items-start font-times-regular">
      {/* Header */}
      <p className="text-lg mb-2 capitalize">
        The {currentRoom.name.toLowerCase()}:
      </p>
      <h1 className="text-5xl leading-none uppercase tracking-wide font-futura-light mb-6">
        {currentRoom.purpose}
      </h1>

      {/* Table */}
      <table className="w-1/2 text-center border-collapse font-futura-regular text-xl">
        <tbody>
          {rooms.map((room) => (
            <tr key={room.id}>
              <td
                className={`border border-white w-1/4 p-2 font-futura-bold border-[0.5px] text-lg transition-colors pt-3 ${
                  room.id === hoveredRoom ? "bg-[#d4d4d4] text-black" : ""
                }`}
              >
                {room.star ? "*" : room.id}
              </td>
              <td className="border border-white w-3/4 p-2 font-times-regular text-right border-[0.5px]">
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
