import * as React from "react";

import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

export type BannerVariant =
  | "banner-news"
  | "banner-promotions"
  | "banner-site-status";

const bannerVariants = cva(
  "relative w-full px-4 py-2.5 bg-indigo-500 [&>svg~*]:pl-7 [&>svg+div]:translate-y-[-3px] [&>svg]:absolute [&>svg]:left-4 [&>svg]:top-4 [&>svg]:text-foreground",
  {
    variants: {
      variant: {
        "banner-news": "bg-accent text-foreground",
        "banner-promotions": "text-primary",
        "banner-site-status": "bg-destructive [&>svg]:text-destructive",
      },
    },
    defaultVariants: {
      variant: "banner-news",
    },
  },
);

const bannerDescriptionVariants = cva(
  "text-sm [&_p]:leading-relaxed text-center",
  {
    variants: {
      variant: {
        "banner-news": "",
        "banner-promotions": "",
        "banner-site-status": "",
      },
    },
    defaultVariants: {
      variant: "banner-news",
    },
  },
);

const bannerTitleVariants = cva(
  "font-medium text-sm text-white leading-none tracking-tight text-center",
  {
    variants: {
      variant: {
        "banner-news": "",
        "banner-promotions": "",
        "banner-site-status": "",
      },
    },
    defaultVariants: {
      variant: "banner-news",
    },
  },
);

const Banner = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement> & VariantProps<typeof bannerVariants>
>(({ className, variant, ...props }, ref) => (
  <div
    ref={ref}
    role="banner"
    className={cn(bannerVariants({ variant }), className)}
    {...props}
  />
));
Banner.displayName = "Banner";

const BannerTitle = React.forwardRef<
  HTMLParagraphElement,
  React.HTMLAttributes<HTMLHeadingElement> &
    VariantProps<typeof bannerTitleVariants>
>(({ className, variant, ...props }, ref) => (
  <h5
    ref={ref}
    className={cn(bannerTitleVariants({ variant }), className)}
    {...props}
  />
));
BannerTitle.displayName = "BannerTitle";

const BannerDescription = React.forwardRef<
  HTMLParagraphElement,
  React.HTMLAttributes<HTMLParagraphElement> &
    VariantProps<typeof bannerDescriptionVariants>
>(({ className, variant, ...props }, ref) => (
  <div
    ref={ref}
    className={cn(bannerDescriptionVariants({ variant }), className)}
    {...props}
  />
));
BannerDescription.displayName = "BannerDescription";

export { Banner, BannerTitle, BannerDescription };
