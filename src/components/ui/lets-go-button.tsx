
import * as React from "react";
import { cn } from "@/lib/utils";

export function LetsGoButton({
  className,
  href = "#projects",
}: {
  className?: string;
  href?: string;
}) {
  return (
    <a
      href={href}
      className={cn(
        "flex w-[205px] h-fit bg-[#1d2129] rounded-full shadow-[0px_2px_4px_#3FCCAE] justify-between items-center border-0 cursor-pointer p-0",
        className,
      )}
    >
      <span className="flex-1 h-full flex items-center justify-center text-#DEDFD7 text-[1.1em] tracking-[1.2px]">
        View my work
      </span>
      <span className="w-[45px] h-[45px] bg-[#090E10] flex items-center justify-center rounded-full border-3 border-[#1d2129]">
        <svg
          width="16"
          height="19"
          viewBox="0 0 16 19"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="transition-all duration-1500 hover:animate-arrow"
        >
          <circle cx="1.61321" cy="1.61321" r="1.5" fill="#3EC8AB"></circle>
          <circle cx="5.73583" cy="1.61321" r="1.5" fill="#3EC8AB"></circle>
          <circle cx="5.73583" cy="5.5566" r="1.5" fill="#3EC8AB"></circle>
          <circle cx="9.85851" cy="5.5566" r="1.5" fill="#3EC8AB"></circle>
          <circle cx="9.85851" cy="9.5" r="1.5" fill="#3EC8AB"></circle>
          <circle cx="13.9811" cy="9.5" r="1.5" fill="#3EC8AB"></circle>
          <circle cx="5.73583" cy="13.4434" r="1.5" fill="#3EC8AB"></circle>
          <circle cx="9.85851" cy="13.4434" r="1.5" fill="#3EC8AB"></circle>
          <circle cx="1.61321" cy="17.3868" r="1.5" fill="#3EC8AB"></circle>
          <circle cx="5.73583" cy="17.3868" r="1.5" fill="#3EC8AB"></circle>
        </svg>
      </span>
    </a>
  );
}
