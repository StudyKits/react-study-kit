import { useState } from "react";

import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "convex/react";
import { ConvexError } from "convex/values";
import { useForm } from "react-hook-form";
import { z } from "zod";

import { api } from "@/convex/_generated/api";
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
import { Input } from "../ui/input";
import { toast } from "../ui/use-toast";

interface CreateDeckDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const createDeckFormSchema = z.object({
  title: z
    .string()
    .min(2, { message: "Deck name must be at least 2 characters." })
    .max(100, { message: "Deck name must be less than 100 characters." }),
});
type CreateDeckForm = z.infer<typeof createDeckFormSchema>;

export const CreateDeckDialog = ({
  open,
  onOpenChange,
}: CreateDeckDialogProps) => {
  const createDeck = useMutation(api.decks.createDeck);

  const [isError, setIsError] = useState(false);

  const form = useForm<CreateDeckForm>({
    resolver: zodResolver(createDeckFormSchema),
    defaultValues: { title: "" },
  });

  const handleChange = () => {
    if (isError) {
      setIsError(false);
    }
  };

  const handleCreateDeckSubmit = async (values: CreateDeckForm) => {
    try {
      await createDeck({ title: values.title.trim() });

      form.reset();
      onOpenChange(false);
      toast({ title: `Deck "${values.title}" created!` });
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

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Create Deck</DialogTitle>
          <DialogDescription>Create a new custom deck.</DialogDescription>
        </DialogHeader>
        <Form {...form}>
          <form
            onChange={handleChange}
            onSubmit={form.handleSubmit(handleCreateDeckSubmit)}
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
