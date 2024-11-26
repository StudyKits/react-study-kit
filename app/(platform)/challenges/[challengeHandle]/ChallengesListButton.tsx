"use client";

import { List } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerFooter,
  DrawerTrigger,
} from "@/components/ui/drawer";

import ChallengesWithData from "../components/ChallengesWithData";

interface ChallengeListButtonProps {
  btnVariant?:
    | "secondary"
    | "link"
    | "default"
    | "destructive"
    | "outline"
    | "ghost"
    | null
    | undefined;
}

export default function ChallengesListButton({
  btnVariant = "secondary",
}: ChallengeListButtonProps) {
  return (
    <Drawer>
      <DrawerTrigger asChild>
        <Button variant={btnVariant} size={"xs"}>
          <List className="mr-2 h-4 w-4" /> Challenge list
        </Button>
      </DrawerTrigger>
      <DrawerContent className="z-[101] h-4/5">
        <div className="flex h-full flex-col">
          <div className="flex-1 overflow-y-auto p-2">
            <ChallengesWithData />
          </div>
          <DrawerFooter className="flex items-center justify-center p-4">
            <DrawerClose asChild>
              <Button variant="outline" size={"sm"} className="mx-auto w-1/2">
                Close
              </Button>
            </DrawerClose>
          </DrawerFooter>
        </div>
      </DrawerContent>
    </Drawer>
  );
}
