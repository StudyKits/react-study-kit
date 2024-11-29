"use client";

import { useEffect, useState } from "react";

import { useRouter } from "next/navigation";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useIsSubscribed } from "@/lib/hooks/useIsSubscribed";

export default function PremiumGuideCheck({ guide }: { guide: any }) {
  const router = useRouter();
  const { isSubscribed } = useIsSubscribed();
  const [showUpgradeDialog, setShowUpgradeDialog] = useState(true);

  useEffect(() => {
    if (!showUpgradeDialog) {
      router.push("/resources/guides");
    }
  }, [showUpgradeDialog, router]);

  // If they somehow become subscribed while viewing the modal, redirect to the guide
  useEffect(() => {
    if (isSubscribed) {
      router.refresh();
    }
  }, [isSubscribed, router]);

  return (
    <Dialog open={showUpgradeDialog} onOpenChange={setShowUpgradeDialog}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Upgrade to Premium</DialogTitle>
          <DialogDescription>
            This guide is part of our premium content. Upgrade to access:
          </DialogDescription>
        </DialogHeader>
        <div className="mt-6">
          <h3 className="font-semibold">{guide.frontmatter.title}</h3>
          <p className="mt-2 text-sm text-muted-foreground">
            {guide.frontmatter.description}
          </p>
          <div className="mt-6">
            <Button
              className="w-full"
              onClick={() => router.push("/settings/billing")}
            >
              Upgrade to Premium
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
