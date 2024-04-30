import { useEffect, useState } from "react";

import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "convex/react";
import { ConvexError } from "convex/values";
import { useForm } from "react-hook-form";
import { z } from "zod";

import { api } from "@/convex/_generated/api";
import { Id } from "@/convex/_generated/dataModel";
import { Deck } from "@/lib/types";
import { validateData } from "@/lib/utils";

import { Button } from "../ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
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
import { Input } from "../ui/input";
import { toast } from "../ui/use-toast";

interface EditDeckDialogProps {
  deck: Deck;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const editDeckFormSchema = z.object({
  title: z
    .string()
    .min(2, { message: "Deck name must be at least 2 characters." })
    .max(100, { message: "Deck name must be less than 100 characters." }),
});
type EditDeckForm = z.infer<typeof editDeckFormSchema>;

export const EditDeckDialog = ({
  deck,
  open,
  onOpenChange,
}: EditDeckDialogProps) => {
  const editDeck = useMutation(api.decks.renameDeck);

  const [isError, setIsError] = useState(false);

  const form = useForm<EditDeckForm>({
    resolver: zodResolver(editDeckFormSchema),
    defaultValues: { title: "" },
  });

  const handleChange = () => {
    if (isError) {
      setIsError(false);
    }
  };

  const handleEditDeckSubmit = async (values: EditDeckForm) => {
    try {
      await editDeck({
        id: deck.id as Id<"decks">,
        title: values.title.trim(),
      });

      form.reset();
      onOpenChange(false);
      toast({
        title: `Deck "${values.title}" updated!`,
      });
    } catch (error) {
      console.error(error);
      const errorMessage = validateData<Partial<ConvexError<string>>>(
        error,
        z.object({ data: z.string() }),
      )?.data;
      if (errorMessage) {
        form.setError("title", { message: errorMessage });
      }
      setIsError(true);
    }
  };

  const handleOpenChange = (open: boolean) => {
    form.setValue("title", deck.title);
    onOpenChange(open);
  };

  useEffect(() => {
    form.setValue("title", deck.title);
  }, [deck.title, form]);

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>{`Edit ${deck.title}`}</DialogTitle>
        </DialogHeader>
        <Form {...form}>
          <form
            onChange={handleChange}
            onSubmit={form.handleSubmit(handleEditDeckSubmit)}
          >
            <FormField
              control={form.control}
              name="title"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Deck name</FormLabel>
                  <FormControl>
                    <Input placeholder="Deck name" {...field} />
                  </FormControl>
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
