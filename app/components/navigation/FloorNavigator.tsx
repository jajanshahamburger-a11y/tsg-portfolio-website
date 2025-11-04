"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import ArrowIcon from "@/app/components/ui/ArrowIcon";

type Floor = { label: string; slug: string };

const FLOORS: Floor[] = [
  { label: "ATTIC", slug: "attic" },
  { label: "MAIN FLOOR", slug: "" },
  { label: "CRAWL SPACE", slug: "crawl-space" },
];

type Props = {
  onOpenCrawlSpace?: () => void;
};

export default function FloorNavigator({ onOpenCrawlSpace }: Props) {
  const pathname = usePathname();

  const currentFloorSlug = (() => {
    if (pathname === "/") return "";
    const match = pathname?.match(/^\/([^/?#]+)/);
    return match?.[1] ?? null;
  })();

  const handleClick: React.MouseEventHandler<HTMLAnchorElement> = (e) => {
    const href = (e.currentTarget as HTMLAnchorElement).getAttribute("href");
    if (href === "/crawl-space" && onOpenCrawlSpace) {
      e.preventDefault();
      onOpenCrawlSpace();
    }
  };

  return (
    <nav className="flex flex-col gap-[0.25rem] pl-6 pt-6">
      {FLOORS.map((floor) => {
        const isActive = currentFloorSlug === floor.slug;
        return (
          <Link
            key={floor.slug}
            href={floor.slug ? `/${floor.slug}` : `/`}
            className="group inline-flex items-center gap-3 !no-underline"
            onClick={handleClick}
          >
            <ArrowIcon
              width={36}
              height={18}
              className={`text-white mt-[-0.4rem] -scale-x-100 transition-colors ${
                isActive
                  ? "[&>path]:fill-current"
                  : "[&>path]:fill-transparent group-hover:[&>path]:fill-current"
              }`}
              title={`${floor.label}`}
            />
            <span className="font-futura-simplex-regular tracking-wide uppercase md:text-2xl text-xl">
              {floor.label}
            </span>
          </Link>
        );
      })}
    </nav>
  );
}
