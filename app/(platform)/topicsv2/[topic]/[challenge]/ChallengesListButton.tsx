"use client";

import { List } from "lucide-react";

import { Button } from "@/components/ui/button";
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

import ChallengesWithData from "./ChallengesWithData";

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
      <DrawerContent className="h-3/5 p-4">
        <div className="mx-auto w-full overflow-auto">
          <DrawerHeader>
            <DrawerTitle>Challenges list</DrawerTitle>
            <DrawerDescription>Pick your next challenge!</DrawerDescription>
          </DrawerHeader>
          <div className="flex h-3/4 items-center justify-center">
            <ChallengesWithData />
          </div>
          <DrawerFooter className="flex w-full items-center justify-center pb-0 pt-4">
            <DrawerClose asChild>
              <Button variant="outline" size={"sm"} className="w-1/2">
                Close
              </Button>
            </DrawerClose>
          </DrawerFooter>
        </div>
      </DrawerContent>
    </Drawer>
  );
}
