// app/components/rooms/attic/MobileAtticHeader.tsx
"use client";

interface MobileAtticHeaderProps {
  isCurrentlyReading: boolean;
}

export default function MobileAtticHeader({
  isCurrentlyReading,
}: MobileAtticHeaderProps) {
  return (
    <div className="mobile-attic-header">
      <div className="mobile-attic-header__content px-4 pt-2 pb-4 ml-4">
        <p className="mobile-attic-header__subheading text-lg capitalize font-times-regular text-white mb-1">
          in my attic:
        </p>
        <h1 className="mobile-attic-header__title text-5xl leading-none uppercase tracking-wide font-futura-light text-white">
          a bookshelf
        </h1>
      </div>
    </div>
  );
}
