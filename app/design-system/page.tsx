"use client";

import React from "react";

import { useUser } from "@clerk/nextjs";
import Link from "next/link";
import { redirect } from "next/navigation";
import { toast } from "sonner";
import { useMediaQuery } from "usehooks-ts";

import Banner from "@/components/Banner";
import PomodoroTimer from "@/components/PomodoroTimer";
import {
  Breadcrumb,
  BreadcrumbEllipsis,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Label } from "@/components/ui/label";
import { LoadingSpinner } from "@/components/ui/loading-spinner";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "@/components/ui/resizable";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { usePomodoroTimer } from "@/lib/hooks/usePomodoroTimer";

export default function DesignSystemPage() {
  const pomodoroTimer = usePomodoroTimer();

  const { user } = useUser();
  if (user?.publicMetadata.rolePublic !== "admin") {
    redirect("/");
  }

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
            toast.success("Your message has been sent.");
          }}
        >
          Show Success
        </Button>
        <Button
          variant="outline"
          onClick={() => {
            toast.error("Uh oh! Something went wrong.", {
              description: "There was a problem with your request.",
            });
          }}
        >
          Show Error
        </Button>
        <Button
          variant="outline"
          onClick={() => {
            toast(
              "Uh oh! Something went wrong. There was a problem with your request.",
              {
                action: {
                  label: "Try again",
                  onClick: () => console.log("Trying again"),
                },
              },
            );
          }}
        >
          Show with Action
        </Button>
        <Button
          variant="outline"
          onClick={() => {
            toast.warning("Event start time cannot be earlier than 8am");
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
          <Skeleton className="rounded-full h-12 w-12" />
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
          <Banner message={[{ text: "News" }]} type="banner-news" />
          <Banner message={[{ text: "Promotions" }]} type="banner-promotions" />
          <Banner
            message={[{ text: "Site Status" }]}
            type="banner-site-status"
          />
        </div>
      </div>
    </div>
  );

  // Tooltip
  const tooltip = (
    <div className="flex p-2">
      <div className="flex-1 justify-center text-center">Tooltip</div>
      <div className="flex-1 space-x-4">
        <TooltipProvider>
          <Tooltip>
            <TooltipTrigger>Hover</TooltipTrigger>
            <TooltipContent>
              <p>Add to library</p>
            </TooltipContent>
          </Tooltip>
        </TooltipProvider>
      </div>
    </div>
  );

  // Card
  const card = (
    <div className="flex p-2">
      <div className="flex-1 justify-center text-center">Card</div>
      <div className="flex-1 space-x-4">
        <Card>
          <CardHeader>
            <CardTitle>Card Title</CardTitle>
            <CardDescription>Card Description</CardDescription>
          </CardHeader>
          <CardContent>
            <p>Card Content</p>
          </CardContent>
          <CardFooter>
            <p>Card Footer</p>
          </CardFooter>
        </Card>
      </div>
    </div>
  );

  // Select
  const select = (
    <div className="flex p-2">
      <div className="flex-1 justify-center text-center">Select</div>
      <div className="flex-1 space-x-4">
        <Select>
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder="Theme" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="light">Light</SelectItem>
            <SelectItem value="dark">Dark</SelectItem>
            <SelectItem value="system">System</SelectItem>
          </SelectContent>
        </Select>
      </div>
    </div>
  );

  // Label
  const label = (
    <div className="flex p-2">
      <div className="flex-1 justify-center text-center">Label</div>
      <div className="flex-1 space-x-4">
        <div className="flex items-center space-x-2">
          <Checkbox id="terms" />
          <Label htmlFor="terms">Accept terms and conditions</Label>
        </div>
      </div>
    </div>
  );

  // Resizable Panels
  const resizablePanels = (
    <div className="flex p-2">
      <div className="flex-1 justify-center text-center">Resizable Panels</div>
      <div className="h-20 flex-1">
        <ResizablePanelGroup direction="horizontal">
          <ResizablePanel>One</ResizablePanel>
          <ResizableHandle withHandle />
          <ResizablePanel>Two</ResizablePanel>
        </ResizablePanelGroup>
      </div>
    </div>
  );

  // Carousel
  const carousel = (
    <div className="flex p-2">
      <div className="flex-1 justify-center text-center">Carousel</div>
      <div className="flex-1">
        <Carousel className="w-full max-w-xs">
          <CarouselContent>
            {Array.from({ length: 5 }).map((_, index) => (
              <CarouselItem key={index}>
                <div className="p-1">
                  <Card>
                    <CardContent className="flex aspect-square items-center justify-center p-6">
                      <span className="text-4xl font-semibold">
                        {index + 1}
                      </span>
                    </CardContent>
                  </Card>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious />
          <CarouselNext />
        </Carousel>
      </div>
    </div>
  );

  // Switch
  const switchControl = (
    <div className="flex p-2">
      <div className="flex-1 justify-center text-center">Label</div>
      <div className="flex-1 space-x-4">
        <div className="flex items-center space-x-2">
          <Switch id="airplane-mode" />
          <Label htmlFor="airplane-mode">Airplane Mode</Label>
        </div>
      </div>
    </div>
  );

  // Dialog
  const dialog = (
    <div className="flex p-2">
      <div className="flex-1 justify-center text-center">Dialog</div>
      <div className="flex-1 space-x-4">
        <div className="flex items-center space-x-2">
          <Dialog>
            <DialogTrigger asChild>
              <Button variant="outline">Show Dialog</Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-md">
              <DialogHeader>
                <DialogTitle>Dialog</DialogTitle>
                <DialogDescription>This is a dialog!</DialogDescription>
              </DialogHeader>
              <DialogFooter className="sm:justify-start">
                <DialogClose asChild>
                  <Button type="button" variant="secondary">
                    Close
                  </Button>
                </DialogClose>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>
      </div>
    </div>
  );

  // Tabs
  const tabs = (
    <div className="flex p-2">
      <div className="flex-1 justify-center text-center">Tabs</div>
      <div className="flex-1 space-x-4">
        <Tabs defaultValue="account" className="w-[400px]">
          <TabsList>
            <TabsTrigger value="account">Account</TabsTrigger>
            <TabsTrigger value="password">Password</TabsTrigger>
          </TabsList>
          <TabsContent value="account">
            Make changes to your account here.
          </TabsContent>
          <TabsContent value="password">Change your password here.</TabsContent>
        </Tabs>
      </div>
    </div>
  );

  // Pomodoro Timer
  const timer = (
    <div className="flex p-2">
      <div className="flex-1 justify-center text-center">Pomodoro Timer</div>
      <div className="flex-1 space-x-4">
        <div className="flex items-center space-x-2">
          <PomodoroTimer {...pomodoroTimer} />
        </div>
      </div>
    </div>
  );

  // Loading Spinner
  const loadingSpinner = (
    <div className="flex p-2">
      <div className="flex-1 justify-center text-center">Loading Spinner</div>
      <div className="flex-1 space-x-4">
        <LoadingSpinner />
      </div>
    </div>
  );

  // Text Area
  const textArea = (
    <div className="flex p-2">
      <div className="flex-1 justify-center text-center">Text Area</div>
      <div className="flex-1 space-x-4">
        <Textarea placeholder="Type your message here." />
      </div>
    </div>
  );

  // Radio Group
  const radioGroup = (
    <div className="flex p-2">
      <div className="flex-1 justify-center text-center">Radio Group</div>
      <div className="flex-1 space-x-4">
        <RadioGroup defaultValue="comfortable">
          <div className="flex items-center space-x-2">
            <RadioGroupItem value="default" id="r1" />
            <Label htmlFor="r1">Default</Label>
          </div>
          <div className="flex items-center space-x-2">
            <RadioGroupItem value="comfortable" id="r2" />
            <Label htmlFor="r2">Comfortable</Label>
          </div>
          <div className="flex items-center space-x-2">
            <RadioGroupItem value="compact" id="r3" />
            <Label htmlFor="r3">Compact</Label>
          </div>
        </RadioGroup>{" "}
      </div>
    </div>
  );

  // Breadcrumbs
  const items = [
    { href: "#", label: "Home" },
    { href: "#", label: "Documentation" },
    { href: "#", label: "Building Your Application" },
    { href: "#", label: "Data Fetching" },
    { label: "Caching and Revalidating" },
  ];

  const ITEMS_TO_DISPLAY = 3;
  const [open, setOpen] = React.useState(false);
  const isDesktop = useMediaQuery("(min-width: 768px)");
  const breadcrumbs = (
    <div className="flex p-2">
      <div className="flex-1 justify-center text-center">Breadcrumbs</div>
      <div className="flex-1 space-x-4">
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink href={items[0].href}>
                {items[0].label}
              </BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            {items.length > ITEMS_TO_DISPLAY ? (
              <>
                <BreadcrumbItem>
                  {isDesktop ? (
                    <DropdownMenu open={open} onOpenChange={setOpen}>
                      <DropdownMenuTrigger
                        className="flex items-center gap-1"
                        aria-label="Toggle menu"
                      >
                        <BreadcrumbEllipsis className="h-4 w-4" />
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="start">
                        {items.slice(1, -2).map((item, index) => (
                          <DropdownMenuItem key={index}>
                            <Link href={item.href ? item.href : "#"}>
                              {item.label}
                            </Link>
                          </DropdownMenuItem>
                        ))}
                      </DropdownMenuContent>
                    </DropdownMenu>
                  ) : (
                    <Drawer open={open} onOpenChange={setOpen}>
                      <DrawerTrigger aria-label="Toggle Menu">
                        <BreadcrumbEllipsis className="h-4 w-4" />
                      </DrawerTrigger>
                      <DrawerContent>
                        <DrawerHeader className="text-left">
                          <DrawerTitle>Navigate to</DrawerTitle>
                          <DrawerDescription>
                            Select a page to navigate to.
                          </DrawerDescription>
                        </DrawerHeader>
                        <div className="grid gap-1 px-4">
                          {items.slice(1, -2).map((item, index) => (
                            <Link
                              key={index}
                              href={item.href ? item.href : "#"}
                              className="py-1 text-sm"
                            >
                              {item.label}
                            </Link>
                          ))}
                        </div>
                        <DrawerFooter className="pt-4">
                          <DrawerClose asChild>
                            <Button variant="outline">Close</Button>
                          </DrawerClose>
                        </DrawerFooter>
                      </DrawerContent>
                    </Drawer>
                  )}
                </BreadcrumbItem>
                <BreadcrumbSeparator />
              </>
            ) : null}
            {items.slice(-ITEMS_TO_DISPLAY + 1).map((item, index) => (
              <BreadcrumbItem key={index}>
                {item.href ? (
                  <>
                    <BreadcrumbLink
                      asChild
                      className="max-w-20 truncate md:max-w-none"
                    >
                      <Link href={item.href}>{item.label}</Link>
                    </BreadcrumbLink>
                    <BreadcrumbSeparator />
                  </>
                ) : (
                  <BreadcrumbPage className="max-w-20 truncate md:max-w-none">
                    {item.label}
                  </BreadcrumbPage>
                )}
              </BreadcrumbItem>
            ))}
          </BreadcrumbList>
        </Breadcrumb>
      </div>
    </div>
  );

  // Drawer
  const drawer = (
    <div className="flex p-2">
      <div className="flex-1 justify-center text-center">Drawer</div>
      <div className="flex-1 space-x-4">
        <Drawer>
          <DrawerTrigger>Open</DrawerTrigger>
          <DrawerContent>
            <DrawerHeader>
              <DrawerTitle>Are you absolutely sure?</DrawerTitle>
              <DrawerDescription>
                This action cannot be undone.
              </DrawerDescription>
            </DrawerHeader>
            <DrawerFooter>
              <Button>Submit</Button>
              <DrawerClose>
                <Button variant="outline">Cancel</Button>
              </DrawerClose>
            </DrawerFooter>
          </DrawerContent>
        </Drawer>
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
      <div className="mb-10 flex flex-col gap-10">
        <h2 className="text-lg">Components</h2>
        {buttonVariants}
        {toastNotificationVariants}
        {navigationMenu}
        {loadingSkeleton}
        {banner}
        {tooltip}
        {card}
        {select}
        {label}
        {resizablePanels}
        {switchControl}
        {carousel}
        {tabs}
        {dialog}
        {timer}
        {loadingSpinner}
        {textArea}
        {radioGroup}
        {breadcrumbs}
        {drawer}
      </div>
    </div>
  );
}
