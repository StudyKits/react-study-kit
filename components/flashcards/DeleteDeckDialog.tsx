import { useState } from "react";

import { useMutation } from "convex/react";

import { api } from "@/convex/_generated/api";
import { Id } from "@/convex/_generated/dataModel";
import { Deck } from "@/lib/types";

import { Button } from "../ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "../ui/dialog";
import { toast } from "../ui/use-toast";

interface DeleteDeckDialogProps {
  deck: Deck;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export const DeleteDeckDialog = ({
  deck,
  open,
  onOpenChange,
}: DeleteDeckDialogProps) => {
  const deleteDeck = useMutation(api.decks.deleteDeck);

  const [isError, setIsError] = useState(false);

  const handleDeleteDeck = async () => {
    try {
      await deleteDeck({ id: deck.id as Id<"decks"> });

      onOpenChange(false);
      toast({ title: `Deck "${deck.title}" deleted!` });
    } catch (error) {
      console.error(error);
      setIsError(true);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{`Delete ${deck.title}`}</DialogTitle>
          <DialogDescription>
            Are you sure you want to delete this deck?
          </DialogDescription>
        </DialogHeader>
        <DialogFooter className="mt-4 sm:justify-between">
          <DialogClose asChild>
            <Button variant="secondary">Cancel</Button>
          </DialogClose>
          <Button
            disabled={isError}
            onClick={handleDeleteDeck}
            variant="destructive"
          >
            {isError ? "Error!" : "Confirm"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
