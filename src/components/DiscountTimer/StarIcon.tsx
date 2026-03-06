import { cn } from "@/lib/utils";

interface StarIconProps {
  color: string;
  position: "left" | "right";
}

export function StarIcon({ color, position }: StarIconProps) {
  return (
    <svg
      className={cn(
        "absolute w-2.5 h-2.5 w-3 h-3",
        position === "left" ? "left-0" : "right-0"
      )}
      viewBox="0 0 14 14"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M7 0L8.23607 5.76393L14 7L8.23607 8.23607L7 14L5.76393 8.23607L0 7L5.76393 5.76393L7 0Z"
        fill={color}
      />
    </svg>
  );
}
