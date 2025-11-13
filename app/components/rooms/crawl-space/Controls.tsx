"use client";

import FloorNavigator from "@/app/components/navigation/FloorNavigator";

type ControlsProps = {
  onReset: () => void;
};

export default function Controls({ onReset }: ControlsProps) {
  return (
    <>
      <div className="hidden md:block absolute top-4 left-4 z-20">
        <FloorNavigator />
      </div>
      <div className="absolute top-4 right-4 z-20">
        <button
          aria-label="Reset view"
          className="px-2 py-1 text-[10px] uppercase tracking-wide border border-white/30 text-white/80 hover:text-white hover:bg-white/10 cursor-pointer"
          onClick={onReset}
        >
          reset view ↪
        </button>
      </div>
    </>
  );
}
