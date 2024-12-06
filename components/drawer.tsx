import { SignedIn, SignedOut, SignInButton, UserButton } from "@clerk/nextjs";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { IoMenuSharp } from "react-icons/io5";

import { Icons } from "@/components/icons";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button, buttonVariants } from "@/components/ui/button";
import {
  Drawer,
  DrawerContent,
  DrawerFooter,
  DrawerHeader,
  DrawerTrigger,
} from "@/components/ui/drawer";
import { siteConfig } from "@/lib/config";
import { cn } from "@/lib/utils";

export default function DrawerMenu() {
  const router = useRouter();

  return (
    <Drawer>
      <DrawerTrigger>
        <IoMenuSharp className="text-2xl" />
      </DrawerTrigger>
      <DrawerContent>
        <DrawerHeader className="px-6">
          <div className="">
            <Link
              href="/"
              title="brand-logo"
              className="relative mr-6 flex items-center space-x-2"
            >
              <Icons.logo className="h-[40px] w-auto" />
              <span className="text-xl font-bold">{siteConfig.name}</span>
            </Link>
          </div>
          <nav>
            <ul className="mt-7 text-left">
              {siteConfig.header.map((item, index) => (
                <li key={index} className="my-3">
                  {item.trigger ? (
                    <Accordion type="single" collapsible>
                      <AccordionItem value={`item-${index}`}>
                        <AccordionTrigger className="font-semibold">
                          {item.trigger}
                        </AccordionTrigger>
                        <AccordionContent>
                          {item.content?.items?.map((subItem, subIndex) => (
                            <Link
                              key={subIndex}
                              href={subItem.href}
                              className="block py-2 hover:opacity-80"
                            >
                              {subItem.title}
                            </Link>
                          ))}
                        </AccordionContent>
                      </AccordionItem>
                    </Accordion>
                  ) : (
                    <Link
                      href={item.href || ""}
                      className="block w-full font-semibold hover:opacity-80"
                    >
                      {item.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </nav>
        </DrawerHeader>
        <DrawerFooter>
          <SignedIn>
            <UserButton userProfileMode="modal" />
            <Button
              variant={"outline"}
              className=""
              onClick={() => {
                router.push("/dashboard");
              }}
            >
              Dashboard
            </Button>
          </SignedIn>

          <SignedOut>
            <SignInButton mode="modal">
              <Button variant={"outline"} className="">
                Login
              </Button>
            </SignInButton>
          </SignedOut>
          <Link
            href="/challenges"
            className={cn(
              buttonVariants({ variant: "default" }),
              "flex w-full gap-2 text-background sm:w-auto",
            )}
          >
            Try out a challenge
          </Link>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  );
}
