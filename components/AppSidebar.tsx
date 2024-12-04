"use client";

import { useEffect, useState } from "react";

import {
  SignedIn,
  SignedOut,
  SignInButton,
  useClerk,
  useUser,
} from "@clerk/nextjs";
import { DiscordLogoIcon } from "@radix-ui/react-icons";
import {
  BarChart2,
  BookMarked,
  Bug,
  ChevronRight,
  ChevronsUpDown,
  CircuitBoard,
  CreditCard,
  FileCode,
  FlaskConical,
  Home,
  LogOut,
  Puzzle,
  Send,
  Sparkles,
  Target,
  User,
  UserX,
} from "lucide-react";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  SidebarRail,
  useSidebar,
} from "@/components/ui/sidebar";
import { joinDiscord } from "@/lib/constants";
import { useIsSubscribed } from "@/lib/hooks/useIsSubscribed";
import { useManagePlan } from "@/lib/hooks/useManagePlan";

import { FeedbackDialog } from "./FeedbackDialog";
import { ThemeToggle } from "./ThemeToggle";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "./ui/collapsible";

const platformItems = [
  {
    title: "Dashboard",
    url: "/dashboard",
    icon: Home,
  },
  {
    title: "Challenges",
    url: "/challenges",
    icon: Target,
  },
  {
    title: "Circuits",
    url: "/circuits",
    icon: CircuitBoard,
  },
  {
    title: "Flashcards",
    url: "/flashcards",
    icon: FlaskConical,
    // items: [
    //   { title: "CSS", url: "/flashcards/css" },
    //   { title: "React", url: "/flashcards/react" },
    //   { title: "HTML", url: "/flashcards/html" },
    //   { title: "React Hooks", url: "/flashcards/react-hooks" },
    //   { title: "TypeScript", url: "/flashcards/typescript" },
    //   { title: "JavaScript", url: "/flashcards/javascript" },
    // ],
  },
];

const communityItems = [
  {
    title: "Polls",
    url: "/polls",
    icon: BarChart2,
  },
];

const gamesItems = [
  {
    title: "Find the bug",
    url: "/games/find-the-bug",
    icon: Bug,
  },
  {
    title: "Code Puzzle",
    url: "/games/code-puzzle",
    icon: Puzzle,
  },
];

const resourcesItems = [
  {
    title: "Cheat Sheets",
    url: "/resources/cheat-sheets",
    icon: FileCode,
  },
  {
    title: "Guides",
    url: "/resources/guides",
    icon: BookMarked,
  },
];

const quickItems = [
  {
    title: "Discord",
    url: joinDiscord,
    icon: DiscordLogoIcon,
  },
];

export function AppSidebar() {
  const router = useRouter();
  const { isMobile } = useSidebar();
  const { user } = useUser();
  const { signOut, openUserProfile } = useClerk();
  const pathname = usePathname();
  const isActive = (url: string) => pathname.startsWith(url);
  const { isSubscribed } = useIsSubscribed();
  const handleManagePlan = useManagePlan();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <>
      <Sidebar collapsible="icon">
        <SidebarHeader>
          <SidebarMenuButton
            onClick={() => router.push("/")}
            size="lg"
            className="data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground"
          >
            <div className="flex aspect-square size-8 items-center justify-center rounded-lg text-sidebar-primary-foreground">
              <Image
                alt="ReactStudyKit logo"
                src="/logo.png"
                width={50}
                height={50}
                style={{
                  maxWidth: "100%",
                  height: "auto",
                }}
              />
            </div>
            <div className="grid flex-1 text-left text-sm leading-tight">
              <span className="truncate font-semibold">ReactStudyKit</span>
              <span className="truncate text-xs">Render Your Future</span>
            </div>
            {mounted && <ThemeToggle />}
          </SidebarMenuButton>
        </SidebarHeader>
        <SidebarContent>
          {/* <SidebarGroup>
            <SidebarGroupLabel>Platform</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {platformItems.map((item) => (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton
                      asChild
                      tooltip={item.title}
                      className={isActive(item.url) ? "text-primary" : ""}
                    >
                      <a href={item.url}>
                        <item.icon />
                        <span>{item.title}</span>
                      </a>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup> */}
          <SidebarGroup>
            <SidebarGroupLabel>Platform</SidebarGroupLabel>
            <SidebarMenu>
              {platformItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  {"items" in item ? (
                    <Collapsible
                      defaultOpen={true}
                      className="group/collapsible"
                    >
                      <CollapsibleTrigger asChild>
                        <SidebarMenuButton
                          tooltip={item.title}
                          className={isActive(item.url) ? "text-primary" : ""}
                        >
                          {item.icon && <item.icon />}
                          <span>{item.title}</span>
                          <ChevronRight className="ml-auto transition-transform duration-200 group-data-[state=open]/collapsible:rotate-90" />
                        </SidebarMenuButton>
                      </CollapsibleTrigger>
                      <CollapsibleContent>
                        <SidebarMenuSub>
                          {(
                            item.items as Array<{ title: string; url: string }>
                          ).map((subItem) => (
                            <SidebarMenuSubItem key={subItem.title}>
                              <SidebarMenuSubButton asChild>
                                <a href={subItem.url}>
                                  <span>{subItem.title}</span>
                                </a>
                              </SidebarMenuSubButton>
                            </SidebarMenuSubItem>
                          ))}
                        </SidebarMenuSub>
                      </CollapsibleContent>
                    </Collapsible>
                  ) : (
                    <SidebarMenuButton
                      asChild
                      tooltip={item.title}
                      className={isActive(item.url) ? "text-primary" : ""}
                    >
                      <a href={item.url}>
                        {item.icon && <item.icon />}
                        <span>{item.title}</span>
                      </a>
                    </SidebarMenuButton>
                  )}
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroup>
          <SidebarGroup>
            <SidebarGroupLabel>Community</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {communityItems.map((item) => (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton
                      asChild
                      tooltip={item.title}
                      className={isActive(item.url) ? "text-primary" : ""}
                    >
                      <a href={item.url}>
                        <item.icon />
                        <span>{item.title}</span>
                      </a>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
          <SidebarGroup>
            <SidebarGroupLabel>Games</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {gamesItems.map((item) => (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton
                      asChild
                      tooltip={item.title}
                      className={isActive(item.url) ? "text-primary" : ""}
                    >
                      <a href={item.url}>
                        <item.icon />
                        <span>{item.title}</span>
                      </a>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
          <SidebarGroup>
            <SidebarGroupLabel>Resources</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {resourcesItems.map((item) => (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton
                      asChild
                      tooltip={item.title}
                      className={isActive(item.url) ? "text-primary" : ""}
                    >
                      <a href={item.url}>
                        <item.icon />
                        <span>{item.title}</span>
                      </a>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
          <SidebarGroup className="mt-auto">
            <SidebarGroupContent>
              <SidebarMenu>
                {quickItems.map((item) => (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton asChild size="sm" tooltip={item.title}>
                      <a href={item.url}>
                        <item.icon />
                        <span>{item.title}</span>
                      </a>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
                <FeedbackDialog>
                  <SidebarMenuItem key={"feedback"}>
                    <SidebarMenuButton size="sm" tooltip={"Feedback"}>
                      <Send />
                      <span>Feedback</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                </FeedbackDialog>
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        </SidebarContent>
        <SidebarFooter>
          <SignedIn>
            <SidebarMenu>
              <SidebarMenuItem>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <SidebarMenuButton
                      size="lg"
                      className="data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground"
                    >
                      <Avatar className="h-8 w-8 rounded-lg">
                        <AvatarImage
                          src={user?.imageUrl}
                          alt={user?.firstName || ""}
                        />
                        <AvatarFallback className="rounded-lg">
                          {user?.firstName?.[0]?.toUpperCase() || "U"}
                        </AvatarFallback>
                      </Avatar>
                      <div className="grid flex-1 text-left text-sm leading-tight">
                        <span className="truncate font-semibold">
                          {user?.firstName || "User"}
                        </span>
                        <span className="truncate text-xs">
                          {user?.primaryEmailAddress?.emailAddress ||
                            "No email"}
                        </span>
                      </div>
                      <ChevronsUpDown className="ml-auto size-4" />
                    </SidebarMenuButton>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent
                    className="w-[--radix-dropdown-menu-trigger-width] min-w-56 rounded-lg"
                    side={isMobile ? "bottom" : "right"}
                    align="end"
                    sideOffset={4}
                  >
                    <DropdownMenuLabel className="p-0 font-normal">
                      <div className="flex items-center gap-2 px-1 py-1.5 text-left text-sm">
                        <Avatar className="h-8 w-8 rounded-lg">
                          <AvatarImage
                            src={user?.imageUrl}
                            alt={user?.firstName || ""}
                          />
                          <AvatarFallback className="rounded-lg">
                            {user?.firstName?.[0]?.toUpperCase() || "U"}
                          </AvatarFallback>
                        </Avatar>
                        <div className="grid flex-1 text-left text-sm leading-tight">
                          <span className="truncate font-semibold">
                            {user?.firstName || "User"}
                          </span>
                          <span className="truncate text-xs">
                            {user?.primaryEmailAddress?.emailAddress ||
                              "No email"}
                          </span>
                        </div>
                      </div>
                    </DropdownMenuLabel>
                    <DropdownMenuSeparator />
                    <DropdownMenuGroup>
                      {isSubscribed ? (
                        <DropdownMenuItem
                          onSelect={handleManagePlan}
                          className="cursor-pointer"
                        >
                          <CreditCard className="mr-2 h-4 w-4" />
                          <span>Manage Subscription</span>
                        </DropdownMenuItem>
                      ) : (
                        <DropdownMenuItem
                          onSelect={() => router.push("/#pricing")}
                        >
                          <Sparkles className="mr-2 h-4 w-4" />
                          <span>See Plans</span>
                        </DropdownMenuItem>
                      )}
                    </DropdownMenuGroup>
                    <DropdownMenuGroup>
                      <DropdownMenuItem
                        onSelect={() => openUserProfile()}
                        className="cursor-pointer"
                      >
                        <User className="mr-2 h-4 w-4" />
                        <span>Account</span>
                      </DropdownMenuItem>
                    </DropdownMenuGroup>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem
                      className="cursor-pointer"
                      onSelect={() => signOut({ redirectUrl: "/" })}
                    >
                      <LogOut className="mr-2 h-4 w-4" />
                      <span>Log out</span>
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </SidebarMenuItem>
            </SidebarMenu>
          </SignedIn>
          <SignedOut>
            <SidebarMenu>
              <SidebarMenuItem key={"signin"}>
                <SignInButton mode="modal">
                  <SidebarMenuButton tooltip={"Sign in"} size="sm">
                    <UserX />
                    <span>Sign In</span>
                  </SidebarMenuButton>
                </SignInButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SignedOut>
        </SidebarFooter>
        <SidebarRail />
      </Sidebar>
    </>
  );
}
