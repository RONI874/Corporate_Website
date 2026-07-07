import Image from "next/image";
import { cn } from "@/lib/utils";

export function Logo({
  className,
  imageClassName,
  showWordmark = true,
}: {
  className?: string;
  imageClassName?: string;
  showWordmark?: boolean;
}) {
  return (
    <span
      className={cn(
        "flex items-center gap-2 font-display text-lg font-bold tracking-tight text-ink-950 dark:text-white",
        className,
      )}
    >
      <Image
        src="/logo/pezkovi-logo.png"
        alt="Pezkovi Soft"
        width={2865}
        height={2951}
        priority
        className={cn(
          "h-9 w-auto object-contain dark:hidden",
          imageClassName,
        )}
      />
      <Image
        src="/logo/pezkovi-logo-dark.png"
        alt="Pezkovi Soft"
        width={2865}
        height={2951}
        priority
        className={cn(
          "hidden h-9 w-auto object-contain dark:block",
          imageClassName,
        )}
      />
      {showWordmark && "Pezkovi Soft"}
    </span>
  );
}
