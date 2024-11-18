import { LoadingSpinner } from "@/components/ui/loading-spinner";
import { cn } from "@/lib/utils";

interface PreviewProps {
  className?: string;
  title: string;
}

export default function Loading({ className, title }: PreviewProps) {
  return (
    <div
      className={cn(
        "flex h-screen w-full flex-col items-center justify-center gap-y-2",
        className,
      )}
    >
      <LoadingSpinner size={75} /> <div>Loading {title}</div>
    </div>
  );
}
