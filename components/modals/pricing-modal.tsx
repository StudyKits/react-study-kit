"use client";

import { SignInButton, useAuth } from "@clerk/nextjs";
import { useAction } from "convex/react";
import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { useRouter } from "next/navigation";
import { FaStar } from "react-icons/fa";

import { Button, buttonVariants } from "@/components/ui/button";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { api } from "@/convex/_generated/api";
import { siteConfig } from "@/lib/config";
import useWindowSize from "@/lib/hooks/use-window-size";
import { useIsSubscribed } from "@/lib/hooks/useIsSubscribed";
import { useManagePlan } from "@/lib/hooks/useManagePlan";
import { useUserPriceId } from "@/lib/hooks/useUserPriceId";
import { cn } from "@/lib/utils";

interface PricingModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const isProd = process.env.NODE_ENV === "production";

export default function PricingModal({ isOpen, onClose }: PricingModalProps) {
  const { isSignedIn } = useAuth();
  const { isDesktop } = useWindowSize();
  const pay = useAction(api.stripe.pay);
  const handleManagePlan = useManagePlan();
  const router = useRouter();
  const { isSubscribed } = useIsSubscribed();
  const userPriceId = useUserPriceId();

  async function handleSubscribeClick(plan: (typeof siteConfig.pricing)[0]) {
    if (!isSignedIn) {
      return;
    }

    const priceId = isProd ? plan.prodPriceId : plan.devPriceId;
    const url = await pay({ priceId });
    router.push(url);
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-[900px]">
        <div className="space-y-4 p-6">
          <div className="text-center">
            <h2 className="text-2xl font-bold">Choose Your Plan</h2>
            <p className="text-muted-foreground">
              Select the perfect plan for your needs
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {siteConfig.pricing.map((plan, index) => (
              <motion.div
                key={index}
                initial={{ y: 50, opacity: 1 }}
                whileInView={
                  isDesktop
                    ? {
                        y: 0,
                        opacity: 1,
                        x:
                          index === siteConfig.pricing.length - 1
                            ? -30
                            : index === 0
                              ? 30
                              : 0,
                        scale:
                          index === 0 || index === siteConfig.pricing.length - 1
                            ? 0.94
                            : 1.0,
                      }
                    : {}
                }
                viewport={{ once: true }}
                transition={{
                  duration: 1.6,
                  type: "spring",
                  stiffness: 100,
                  damping: 30,
                  delay: 0.4,
                  opacity: { duration: 0.5 },
                }}
                className={cn(
                  `relative rounded-2xl border-[1px] bg-background p-6 text-center lg:flex lg:flex-col lg:justify-center`,
                  plan.isPopular
                    ? "border-[2px] border-primary"
                    : "border-border",
                  index === 0 || index === siteConfig.pricing.length - 1
                    ? "-translate-z-[50px] rotate-y-[10deg] z-0 translate-x-0 translate-y-0 transform"
                    : "z-10",
                  index === 0 && "origin-right",
                  index === siteConfig.pricing.length - 1 && "origin-left",
                )}
              >
                {plan.isPopular && (
                  <div className="absolute right-0 top-0 flex items-center rounded-bl-xl rounded-tr-xl bg-primary px-2 py-0.5">
                    <FaStar className="text-white" />
                    <span className="ml-1 font-sans font-semibold text-white">
                      Popular
                    </span>
                  </div>
                )}
                <div>
                  <p className="text-base font-semibold text-muted-foreground">
                    {plan.name}
                  </p>
                  <p className="mt-6 flex items-center justify-center gap-x-2">
                    <span className="text-5xl font-bold tracking-tight text-foreground">
                      {plan.price}
                    </span>
                    {plan.period !== "Next 3 months" && (
                      <span className="text-sm font-semibold leading-6 tracking-wide text-muted-foreground">
                        / {plan.period}
                      </span>
                    )}
                  </p>

                  <p className="text-xs leading-5 text-muted-foreground">
                    {plan.billed}
                  </p>

                  <ul className="mt-5 flex flex-col gap-2">
                    {plan.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center">
                        <Check className="mr-2 h-4 w-4 text-primary" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <hr className="my-4 w-full" />

                  <Button
                    className={cn(
                      buttonVariants({
                        variant: "outline",
                      }),
                      "group relative w-full gap-2 overflow-hidden text-lg font-semibold tracking-tighter",
                      "transform-gpu ring-offset-current transition-all duration-300 ease-out hover:bg-primary hover:text-white hover:ring-2 hover:ring-primary hover:ring-offset-1",
                      plan.isPopular
                        ? "bg-primary text-white"
                        : "bg-white text-black",
                      isSubscribed &&
                        userPriceId !==
                          (isProd ? plan.prodPriceId : plan.devPriceId)
                        ? "cursor-not-allowed opacity-50 hover:bg-white hover:text-black hover:ring-0"
                        : "",
                    )}
                    disabled={
                      isSubscribed &&
                      userPriceId !==
                        (isProd ? plan.prodPriceId : plan.devPriceId)
                    }
                    onClick={() => {
                      if (!isSignedIn) {
                        return;
                      }

                      userPriceId ===
                      (isProd ? plan.prodPriceId : plan.devPriceId)
                        ? handleManagePlan()
                        : handleSubscribeClick(plan);
                    }}
                  >
                    {!isSignedIn ? (
                      <SignInButton mode="modal">
                        Sign in to Subscribe
                      </SignInButton>
                    ) : userPriceId ===
                      (isProd ? plan.prodPriceId : plan.devPriceId) ? (
                      "Manage Plan"
                    ) : (
                      plan.buttonText
                    )}
                  </Button>
                  <p className="mt-6 text-xs leading-5 text-muted-foreground">
                    {plan.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="mt-8 space-y-3 text-sm text-muted-foreground">
            <div className="mx-auto max-w-2xl space-y-3">
              <p className="flex items-center justify-center gap-2">
                <span className="text-primary">💡</span>
                Many developers successfully expense ReactStudyKit through their
                company&apos;s learning and development budget.
              </p>

              <p className="flex items-center justify-center gap-2">
                <span className="text-primary">⏰</span>
                Current pricing reflects our early access period. Rates will
                most likely increase as we add more content and features.
              </p>

              <p className="flex items-center justify-center gap-2">
                <span className="text-primary">ℹ️</span>
                To switch plans or cancel your subscription, you&apos;ll need to
                first cancel your current plan through the Stripe customer
                portal.
              </p>

              <div className="mt-6 text-center text-xs">
                <p>Prices shown in USD. VAT may apply in certain regions.</p>
                <p className="mt-2">
                  By subscribing, you agree to our{" "}
                  <a
                    href="legal/terms"
                    className="underline hover:text-primary"
                  >
                    Terms of Service
                  </a>
                </p>
              </div>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
