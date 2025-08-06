// app/components/navigation/SidebarNavigator.tsx
import Link from "next/link";
import { navigationData } from "@/app/lib/data";

export default function SidebarNavigator() {
  return (
    <div className="w-1/3 h-screen bg-white text-black">
      <div className="p-8">
        <h1 className="text-4xl font-times-triplex-bold text-center">
          TIA-SIMONE GARDNER
        </h1>
      </div>
      <hr className="border-gray-300" />
      {navigationData.map((room, index) => (
        <div key={room.id}>
          <div className="p-8">
            <h2 className="text-lg font-futura-triplex-bold">
              {room.id}. {room.name}
            </h2>
            <div className="pl-4">
              {room.elements.map((element) => (
                <div
                  key={element.href}
                  className="flex justify-between items-center text-lg"
                >
                  <Link
                    href={element.href}
                    className="font-times-duplex underline decoration-dotted decoration-1 underline-offset-2"
                  >
                    {element.title}
                  </Link>
                  {element.year && (
                    <span className="font-futura-triplex-regular">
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
  );
}
