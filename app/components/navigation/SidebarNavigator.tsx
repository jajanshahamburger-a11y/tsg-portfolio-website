// app/components/navigation/SidebarNavigator.tsx
import Link from "next/link";
import { navigationData } from "@/app/lib/data";
import { elementHref } from "@/app/lib/data";

interface SidebarNavigatorProps {
  onRoomHover?: (roomId: number | null) => void;
}

export default function SidebarNavigator({
  onRoomHover,
}: SidebarNavigatorProps) {
  return (
    <div className="w-full md:w-1/3 h-auto md:h-screen bg-white text-black flex flex-col">
      <div className="hidden md:block sticky top-0 bg-white z-10 p-8">
        <h1 className="text-4xl font-times-triplex-bold text-center">
          TIA-SIMONE GARDNER
        </h1>
      </div>
      <hr className="hidden md:block border-gray-300" />
      <div className="overflow-y-auto flex-1 pt-4 md:pt-0">
        {navigationData.map((room, index) => (
          <div
            key={room.id}
            onMouseEnter={() => onRoomHover?.(room.id)}
            onMouseLeave={() => onRoomHover?.(null)}
          >
            <div className="p-4 md:p-8">
              <h2 className="text-base md:text-lg font-futura-triplex-bold">
                {room.id}. {room.name}
              </h2>
              <div className="pl-2 md:pl-4 space-y-1">
                {room.elements.map((element) => (
                  <div
                    key={`${element.kind}:${element.slug}`}
                    className="flex justify-between items-center text-base md:text-lg py-1 md:py-0.5 leading-[1.35] md:leading-[1.3]"
                  >
                    <Link
                      href={elementHref(element)}
                      className="font-times-duplex underline decoration-dotted decoration-1 underline-offset-2"
                    >
                      {element.title}
                    </Link>
                    {element.year && (
                      <span className="font-futura-triplex-regular text-sm">
                        {element.year}
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </div>
            {index < navigationData.length - 1 && (
              <hr className="border-gray-300" />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
