"use client";

import { useState } from "react";

import PricingModal from "@/components/modals/pricing-modal";
import { Button, ButtonProps } from "@/components/ui/button";

interface PricingButtonProps extends Omit<ButtonProps, "onClick"> {
  children?: React.ReactNode;
}

export default function PricingButton({
  className,
  variant = "default",
  children = "View Pricing",
  ...props
}: PricingButtonProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <Button
        onClick={() => setIsOpen(true)}
        variant={variant}
        className={className}
        {...props}
      >
        {children}
      </Button>
      <PricingModal isOpen={isOpen} onClose={() => setIsOpen(false)} />
    </>
  );
}
