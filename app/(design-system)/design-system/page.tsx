"use client";

import Banner from "@/components/Banner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import { Skeleton } from "@/components/ui/skeleton";
import { ToastAction } from "@/components/ui/toast";
import { useToast } from "@/components/ui/use-toast";

export default function DesignSystemPage() {
  const { toast } = useToast();

  // Button
  const buttonVariants = (
    <div className="flex p-2">
      <div className="flex-1 justify-center text-center">Button</div>
      <div className="flex-1 space-x-4">
        <Button variant="default">default</Button>
        <Button variant="destructive">destructive</Button>
        <Button variant="outline">outline</Button>
        <Button variant="secondary">secondary</Button>
        <Button variant="ghost">ghost</Button>
        <Button variant="link">link</Button>
      </div>
    </div>
  );

  // Toast
  const toastNotificationVariants = (
    <div className="flex p-2">
      <div className="flex-1 justify-center text-center">
        Toast Notifications
      </div>
      <div className="flex-1 space-x-4">
        <Button
          variant="outline"
          onClick={() => {
            toast({
              description: "Your message has been sent.",
            });
          }}
        >
          Show Simple
        </Button>
        <Button
          variant="outline"
          onClick={() => {
            toast({
              title: "Uh oh! Something went wrong.",
              description: "There was a problem with your request.",
            });
          }}
        >
          Show with Title
        </Button>
        <Button
          variant="outline"
          onClick={() => {
            toast({
              title: "Uh oh! Something went wrong.",
              description: "There was a problem with your request.",
              action: <ToastAction altText="Try again">Try again</ToastAction>,
            });
          }}
        >
          Show with Action
        </Button>
        <Button
          variant="outline"
          onClick={() => {
            toast({
              variant: "destructive",
              title: "Uh oh! Something went wrong.",
              description: "There was a problem with your request.",
              action: <ToastAction altText="Try again">Try again</ToastAction>,
            });
          }}
        >
          Show Destructive
        </Button>
      </div>
    </div>
  );

  // Navigation Menu
  const navigationMenu = (
    <div className="flex p-2">
      <div className="flex-1 justify-center text-center">Navigation Menu</div>
      <div className="flex-1 space-x-4">
        <NavigationMenu>
          <NavigationMenuList>
            <NavigationMenuItem>
              <NavigationMenuTrigger>Item One</NavigationMenuTrigger>
              <NavigationMenuContent>
                <NavigationMenuLink>Link</NavigationMenuLink>
              </NavigationMenuContent>
            </NavigationMenuItem>
          </NavigationMenuList>
        </NavigationMenu>
      </div>
    </div>
  );

  // Loading Skeleton
  const loadingSkeleton = (
    <div className="flex p-2">
      <div className="flex-1 justify-center text-center">Loading Skeleton</div>
      <div className="flex-1 space-x-4">
        <div className="flex items-center space-x-4">
          <Skeleton className="h-12 w-12 rounded-full" />
          <div className="space-y-2">
            <Skeleton className="h-4 w-[250px]" />
            <Skeleton className="h-4 w-[200px]" />
          </div>
        </div>
      </div>
    </div>
  );

  // Banner
  const banner = (
    <div className="flex p-2">
      <div className="flex-1 justify-center text-center">Banner</div>
      <div className="flex-1 space-x-4">
        <div className="flex flex-col items-center space-y-4">
          <Banner message="News" type="banner-news" />
          <Banner message="Promotions" type="banner-promotions" />
          <Banner message="Site Status" type="banner-site-status" />
        </div>
      </div>
    </div>
  );

  // Input
  const input = (
    <div className="flex p-2">
      <div className="flex-1 justify-center text-center">Input</div>
      <div className="flex-1 space-x-4">
        <Input type="email" placeholder="Email" />
      </div>
    </div>
  );

  return (
    <div>
      <h1 className="mb-10 text-center text-xl font-bold">Design System</h1>
      <div className="mb-10 flex flex-col">
        <h2>Typography</h2>
        <div className="ml-4">
          <p className="text-sm">The quick brown fox ... text-sm</p>
          <p className="text-base">The quick brown fox ...text-base</p>
          <p className="text-lg">The quick brown fox ... text-lg</p>
          <p className="text-xl">The quick brown fox ... text-xl</p>
          <p className="text-2xl">The quick brown fox ... text-2xl</p>
        </div>
      </div>
      <div className="mb-10 flex flex-col">
        <h2 className="text-lg">Colors</h2>
      </div>
      <div className="mb-10 flex flex-col gap-5">
        <h2 className="text-lg">Components</h2>
        {buttonVariants}
        {toastNotificationVariants}
        {navigationMenu}
        {loadingSkeleton}
        {banner}
        {input}
      </div>
    </div>
  );
}
