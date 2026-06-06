import { cn } from "@/lib/utils";

interface PageContainerProps {
  children: React.ReactNode;
  className?: string;
  narrow?: boolean;
}

export function PageContainer({
  children,
  className,
  narrow = false,
}: PageContainerProps) {
  return (
    <div
      className={cn(
        "safe-px mx-auto w-full min-w-0 px-4 py-8 sm:px-6 sm:py-10 md:px-8 lg:py-12",
        narrow ? "max-w-3xl" : "max-w-[1400px]",
        className
      )}
    >
      {children}
    </div>
  );
}
