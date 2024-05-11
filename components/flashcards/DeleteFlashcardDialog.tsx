import { useState } from "react";

import { useMutation } from "convex/react";

import { api } from "@/convex/_generated/api";
import { Id } from "@/convex/_generated/dataModel";
import { Flashcard } from "@/lib/types";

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

interface DeleteFlashcardDialogProps {
  flashcard: Flashcard;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export const DeleteFlashcardDialog = ({
  flashcard,
  open,
  onOpenChange,
}: DeleteFlashcardDialogProps) => {
  const deleteFlashcard = useMutation(api.flashcards.deleteFlashcard);

  const [isError, setIsError] = useState(false);

  const handleDeleteFlashcard = async () => {
    try {
      await deleteFlashcard({ id: flashcard.id as Id<"flashcards"> });

      onOpenChange(false);
      toast({ title: "Flashcard deleted!" });
    } catch (error) {
      console.error(error);
      setIsError(true);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Delete Flashcard</DialogTitle>
          <DialogDescription>
            Are you sure you want to delete this flashcard?
          </DialogDescription>
        </DialogHeader>
        <DialogFooter className="mt-4 sm:justify-between">
          <DialogClose asChild>
            <Button variant="secondary">Cancel</Button>
          </DialogClose>
          <Button
            disabled={isError}
            onClick={handleDeleteFlashcard}
            variant="destructive"
          >
            {isError ? "Error!" : "Confirm"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
