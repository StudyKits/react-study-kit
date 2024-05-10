import { useState } from "react";

import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "convex/react";
import { ConvexError } from "convex/values";
import { useForm } from "react-hook-form";
import { z } from "zod";

import { api } from "@/convex/_generated/api";
import { Id } from "@/convex/_generated/dataModel";
import { Deck, Flashcard } from "@/lib/types";
import { validateData } from "@/lib/utils";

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
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "../ui/form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";
import { toast } from "../ui/use-toast";

interface CopyFlashcardToDeckDialogProps {
  decks: Deck[];
  flashcard: Flashcard;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const copyFlashcardToDeckFormSchema = z.object({
  deckId: z.string(),
});
type CopyFlashcardToDeckForm = z.infer<typeof copyFlashcardToDeckFormSchema>;

export const CopyFlashcardToDeckDialog = ({
  decks,
  flashcard,
  open,
  onOpenChange,
}: CopyFlashcardToDeckDialogProps) => {
  const createFlashcard = useMutation(api.flashcards.createFlashcard);

  const [isError, setIsError] = useState(false);

  const form = useForm<CopyFlashcardToDeckForm>({
    resolver: zodResolver(copyFlashcardToDeckFormSchema),
    defaultValues: { deckId: undefined },
  });

  const handleChange = () => {
    if (isError) {
      setIsError(false);
    }
  };

  const handleCopyFlashcardToDeckSubmit = async (
    values: CopyFlashcardToDeckForm,
  ) => {
    try {
      const deck = decks.find((deck) => deck.id === values.deckId);

      if (!deck) {
        return;
      }

      await createFlashcard({
        answer: flashcard.answer,
        deckId: deck.id as Id<"decks">,
        hint: flashcard.hint,
        question: flashcard.question,
        topic: flashcard.topic,
      });

      form.reset();
      onOpenChange(false);
      toast({ title: `Flashcard copied to "${deck.title}"!` });
    } catch (error) {
      console.error(error);
      const errorMessage = validateData<Partial<ConvexError<string>>>(
        error,
        z.object({ data: z.string() }),
      )?.data;
      if (errorMessage) {
        form.setError("deckId", { message: errorMessage });
      }
      setIsError(true);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Copy To Deck</DialogTitle>
          <DialogDescription>Copy flashcard to deck.</DialogDescription>
        </DialogHeader>
        <Form {...form}>
          <form
            onChange={handleChange}
            onSubmit={form.handleSubmit(handleCopyFlashcardToDeckSubmit)}
          >
            <FormField
              control={form.control}
              name="deckId"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Deck</FormLabel>
                  <Select
                    onValueChange={field.onChange}
                    defaultValue={field.value}
                  >
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select a deck to copy the flashcard to" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {decks.map((deck) => (
                        <SelectItem key={deck.id} value={deck.id}>
                          {deck.title}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
            <DialogFooter className="mt-4 sm:justify-between">
              <DialogClose asChild>
                <Button variant="secondary">Cancel</Button>
              </DialogClose>
              <Button disabled={isError} type="submit">
                {isError ? "Error!" : "Submit"}
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
};
