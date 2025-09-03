"use client";

import Image, { ImageProps } from "next/image";
import { useEffect, useState } from "react";

type SmartImageProps = Omit<ImageProps, "onLoadingComplete"> & {
  className?: string;
  rounded?: boolean;
};

export default function SmartImage({
  className = "",
  rounded = false,
  alt,
  ...props
}: SmartImageProps) {
  const [isLoaded, setIsLoaded] = useState(false);
  const effectiveLoading =
    props.loading ?? (props.priority ? undefined : "lazy");
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [isOpen]);

  return (
    <div className={`relative overflow-hidden ${rounded ? "rounded-lg" : ""}`}>
      {!isLoaded && (
        <div className="absolute inset-0 animate-pulse bg-[linear-gradient(110deg,_#e5e7eb,_45%,_#f3f4f6,_55%,_#e5e7eb)] bg-[length:200%_100%]"></div>
      )}
      <Image
        {...props}
        alt={alt}
        onLoadingComplete={() => setIsLoaded(true)}
        className={`${className} transition-opacity duration-500 ${
          isLoaded ? "opacity-100" : "opacity-0"
        }`}
        loading={effectiveLoading as ImageProps["loading"]}
        onClick={() => setIsOpen(true)}
        style={{ cursor: "zoom-in" }}
      />
      {isOpen && (
        <div
          className="fixed inset-0 z-[1000] bg-black/80 flex items-center justify-center p-4"
          onClick={() => setIsOpen(false)}
        >
          <div
            className="max-w-[95vw] max-h-[90vh]"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              {...props}
              alt={alt}
              className="max-h-[80vh] w-auto h-auto object-contain"
              loading="eager"
              placeholder={props.placeholder}
            />
            {alt && (
              <div className="mt-3 text-center text-white/85 text-sm uppercase">
                {alt}
              </div>
            )}
          </div>
          <button
            aria-label="Close image preview"
            className="absolute font-times-duplex top-4 right-4 text-white/90 hover:text-white text-2xl cursor-pointer"
            onClick={() => setIsOpen(false)}
          >
            X
          </button>
        </div>
      )}
    </div>
  );
}
