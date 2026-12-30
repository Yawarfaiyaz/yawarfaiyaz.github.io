import type { ComponentProps, ReactNode } from "react";
import { ArrowUpRight, FolderGit2 } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function V0Button({
  href = "https://github.com/Yawarfaiyaz/aws-ebs-snapshot-cost-optimizer",
  label = "View on GitHub",
  icon,
  className,
  ...props
}: {
  href?: string;
  label?: string;
  icon?: ReactNode;
} & ComponentProps<"a">) {
  return (
    <a
      aria-label={label}
      href={href}
      rel="noreferrer"
      target="_blank"
      data-cursor="EXPLORE"
      {...props}
      className={cn(
        buttonVariants({ size: "lg" }),
        "h-12 gap-2 rounded-full border border-line bg-obsidian-2 px-5 text-sm font-medium text-champagne shadow-none transition-[color,background-color,border-color,scale] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] hover:border-gold hover:bg-obsidian-3 hover:text-gold motion-safe:active:scale-[0.97]",
        className
      )}
    >
      {icon ?? <FolderGit2 className="size-4" aria-hidden="true" />}
      <span>{label}</span>
      <ArrowUpRight className="size-3.5 opacity-75" aria-hidden="true" />
    </a>
  );
}
