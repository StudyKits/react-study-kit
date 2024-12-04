import { Progress } from "@/components/ui/progress";

interface ProgressBarProps {
  current: number;
  total: number;
}

export default function ProgressBar({ current, total }: ProgressBarProps) {
  const percentage = (current / total) * 100;

  return (
    <div className="w-full max-w-4xl">
      <Progress value={percentage} className="h-2 w-full" />
      <p className="mt-2 text-center text-sm text-neutral-400">
        {current} of {total} completed
      </p>
    </div>
  );
}
