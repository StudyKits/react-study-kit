import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

export type BannerVariant = "default" | "destructive" | "bannerDefault" | "bannerPromotional";

const bannerVariants = cva(
  "relative w-full rounded-lg border p-4 [&>svg~*]:pl-7 [&>svg+div]:translate-y-[-3px] [&>svg]:absolute [&>svg]:left-4 [&>svg]:top-4 [&>svg]:text-foreground",
  {
    variants: {
      variant: {
        default: "bg-background text-foreground",
        destructive: "border-destructive/50 text-destructive dark:border-destructive [&>svg]:text-destructive",
        bannerDefault: "border-bannerDefault/50 text-bannerDefault dark:border-bannerDefault",
        bannerPromotional: "border-promotional/50 text-promotional dark:border-promotional",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

const bannerDescriptionVariants = cva("text-sm [&_p]:leading-relaxed", {
  variants: {
    variant: {
      default: "",
      destructive: "text-center",
      bannerDefault: "",
      bannerPromotional: "text-center",
    },
  },
  defaultVariants: {
    variant: "default",
  },
});

const bannerTitleVariants = cva("mb-1 font-medium leading-none tracking-tight", {
  variants: {
    variant: {
      default: "",
      destructive: "text-center",
      bannerDefault: "",
      bannerPromotional: "text-center",
    },
  },
  defaultVariants: {
    variant: "default",
  },
});

const Banner = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement> & VariantProps<typeof bannerVariants>
>(({ className, variant, ...props }, ref) => (
  <div ref={ref} role="banner" className={cn(bannerVariants({ variant }), className)} {...props} />
));
Banner.displayName = "Banner";

const BannerTitle = React.forwardRef<
  HTMLParagraphElement,
  React.HTMLAttributes<HTMLHeadingElement> & VariantProps<typeof bannerTitleVariants>
>(({ className, variant, ...props }, ref) => (
  <h5 ref={ref} className={cn(bannerTitleVariants({ variant }), className)} {...props} />
));
BannerTitle.displayName = "BannerTitle";

const BannerDescription = React.forwardRef<
  HTMLParagraphElement,
  React.HTMLAttributes<HTMLParagraphElement> & VariantProps<typeof bannerDescriptionVariants>
>(({ className, variant, ...props }, ref) => (
  <div ref={ref} className={cn(bannerDescriptionVariants({ variant }), className)} {...props} />
));
BannerDescription.displayName = "BannerDescription";

export { Banner, BannerTitle, BannerDescription };
