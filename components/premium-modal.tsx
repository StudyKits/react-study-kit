import { SparklesIcon } from "@heroicons/react/24/outline";
import { useRouter } from "next/navigation";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

import PricingButton from "./pricing-button";

interface PremiumModalProps {
  isOpen: boolean;
  challenge?: {
    title?: string;
    description?: string;
  };
}

export function PremiumModal({ isOpen, challenge }: PremiumModalProps) {
  const router = useRouter();

  return (
    <Dialog open={isOpen} modal onOpenChange={() => router.push("/challenges")}>
      <DialogContent className="sm:max-w-[475px]">
        <DialogHeader>
          <div className="mx-auto mb-6 w-fit rounded-full bg-emerald-500/10 p-3">
            <SparklesIcon className="h-7 w-7 text-emerald-500" />
          </div>
          <DialogTitle className="text-center text-xl font-bold">
            Unlock Premium Features
          </DialogTitle>
          <DialogDescription className="pt-2 text-center text-base">
            {challenge?.title ? (
              <>
                <span className="font-semibold text-foreground">
                  {challenge.title}
                </span>{" "}
                is part of our premium challenges collection. Upgrade now to
                access this and all premium features.
              </>
            ) : (
              "Get access to our complete collection of premium challenges and exclusive features."
            )}
          </DialogDescription>
        </DialogHeader>

        <div className="flex flex-col gap-4 py-6">
          <div className="space-y-3 text-sm">
            <p className="font-medium text-foreground">
              Your premium membership includes:
            </p>
            <ul className="grid gap-2 text-muted-foreground">
              <li className="flex items-center gap-2">
                <span className="rounded-full bg-emerald-500/10 p-1">
                  <SparklesIcon className="h-3 w-3 text-emerald-500" />
                </span>
                Full access to all premium coding challenges
              </li>
              <li className="flex items-center gap-2">
                <span className="rounded-full bg-emerald-500/10 p-1">
                  <SparklesIcon className="h-3 w-3 text-emerald-500" />
                </span>
                Advanced debugging tools and test cases
              </li>
              <li className="flex items-center gap-2">
                <span className="rounded-full bg-emerald-500/10 p-1">
                  <SparklesIcon className="h-3 w-3 text-emerald-500" />
                </span>
                New challenges added regularly
              </li>
            </ul>
          </div>
        </div>

        <DialogFooter className="flex flex-col gap-2">
          <PricingButton
            variant="default"
            className="w-full transform bg-emerald-500 py-6 text-base font-semibold text-white transition-all duration-200 hover:bg-emerald-600"
          >
            Upgrade to Premium
          </PricingButton>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
