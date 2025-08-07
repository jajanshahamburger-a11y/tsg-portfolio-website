"use client";

import { useState } from "react";
import SidebarNavigator from "./components/navigation/SidebarNavigator";
import Floorplan from "./components/rooms/landing/Floorplan";
import RoomInfoPanel from "./components/rooms/landing/RoomInfoPanel";

export default function Home() {
  const [hoveredRoom, setHoveredRoom] = useState<number | null>(null);

  return (
    <div className="flex min-h-screen bg-white">
      <div className="w-2/3 h-screen bg-black flex items-end justify-between pl-8 pr-8">
        {/* Left info panel */}
        <div className="w-3/5 flex justify-start pb-8">
          <RoomInfoPanel hoveredRoom={hoveredRoom} />
        </div>

        {/* Floorplan wrapper */}
        <div className="w-2/5 flex justify-center pb-8">
          <div className="h-auto w-[36vh]">
            <Floorplan hoveredRoom={hoveredRoom} />
          </div>
        </div>
      </div>
      <SidebarNavigator onRoomHover={setHoveredRoom} />
    </div>
  );
}
