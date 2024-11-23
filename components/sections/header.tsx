"use client";

import { useEffect, useState } from "react";

import { SignedIn, SignedOut, SignInButton, UserButton } from "@clerk/nextjs";
import Link from "next/link";
import { useRouter } from "next/navigation";

import Drawer from "@/components/drawer";
import { Icons } from "@/components/icons";
import Menu from "@/components/menu";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/lib/config";
import { useIsSubscribed } from "@/lib/hooks/useIsSubscribed";
import { cn } from "@/lib/utils";

import { ThemeToggle } from "../ThemeToggle";
import PulsatingButton from "../ui/pulsating-button";

export default function Header() {
  const [addBorder, setAddBorder] = useState(false);
  const { isSubscribed, isLoading } = useIsSubscribed();
  const router = useRouter();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setAddBorder(true);
      } else {
        setAddBorder(false);
      }
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <header
      className={
        "relative sticky top-0 z-50 bg-background/60 py-2 backdrop-blur"
      }
    >
      <div className="container flex items-center justify-between">
        <Link
          href="/"
          title="brand-logo"
          className="relative mr-6 flex items-center space-x-2"
        >
          <Icons.logo className="h-[40px] w-auto" />
          <span className="text-xl font-bold">{siteConfig.name}</span>
        </Link>

        <div className="hidden lg:block">
          <div className="flex items-center">
            <nav className="mr-10">
              <Menu />
            </nav>

            <div className="flex gap-3">
              <ThemeToggle />
              <SignedIn>
                <UserButton userProfileMode="modal" />
              </SignedIn>
              {isLoading ? (
                <Button variant="outline" className="w-[100px]" disabled>
                  <div className="h-4 w-full animate-pulse rounded-md bg-muted" />
                </Button>
              ) : !isSubscribed ? (
                <PulsatingButton
                  className=""
                  onClick={() => {
                    document.getElementById("pricing")?.scrollIntoView({
                      behavior: "smooth",
                      block: "start",
                    });
                  }}
                  pulseColor="rgb(53, 186, 93)"
                >
                  See Plans
                </PulsatingButton>
              ) : (
                <Button
                  variant={"outline"}
                  className=""
                  onClick={() => {
                    router.push("/dashboard");
                  }}
                >
                  Dashboard
                </Button>
              )}
              <SignedOut>
                <SignInButton mode="modal">
                  <Button variant={"outline"} className="">
                    Login
                  </Button>
                </SignInButton>
              </SignedOut>
            </div>
          </div>
        </div>
        <div className="mt-2 block cursor-pointer lg:hidden">
          <Drawer />
        </div>
      </div>
      <hr
        className={cn(
          "absolute bottom-0 w-full transition-opacity duration-300 ease-in-out",
          addBorder ? "opacity-100" : "opacity-0",
        )}
      />
    </header>
  );
}
