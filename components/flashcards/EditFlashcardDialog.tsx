import { useEffect, useState } from "react";

import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "convex/react";
import { ConvexError } from "convex/values";
import { useForm } from "react-hook-form";
import { z } from "zod";

import { api } from "@/convex/_generated/api";
import { Id } from "@/convex/_generated/dataModel";
import { Flashcard } from "@/lib/types";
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
import { Textarea } from "../ui/textarea";
import { toast } from "../ui/use-toast";

interface EditFlashcardDialogProps {
  flashcard: Flashcard;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const editFlashcardFormSchema = z.object({
  answer: z
    .string()
    .min(2, { message: "Answer must be at least 2 characters." })
    .max(1000, { message: "Answer must be less than 1000 characters." }),
  hint: z.optional(
    z
      .string()
      .max(1000, { message: "Hint must be less than 1000 characters." }),
  ),
  question: z
    .string()
    .min(2, { message: "Question must be at least 2 characters." })
    .max(500, { message: "Question must be less than 500 characters." }),
  topic: z
    .string()
    .min(2, { message: "Topic must be at least 2 characters." })
    .max(50, { message: "Topic must be less than 50 characters." }),
});
type EditFlashcardForm = z.infer<typeof editFlashcardFormSchema>;

export const EditFlashcardDialog = ({
  flashcard,
  open,
  onOpenChange,
}: EditFlashcardDialogProps) => {
  const editFlashcard = useMutation(api.flashcards.editFlashcard);

  const [isChanged, setIsChanged] = useState(false);
  const [isError, setIsError] = useState(false);

  const form = useForm<EditFlashcardForm>({
    resolver: zodResolver(editFlashcardFormSchema),
    defaultValues: { answer: "", hint: "", question: "", topic: "" },
  });

  const handleChange = () => {
    setIsChanged(true);

    if (isError) {
      setIsError(false);
    }
  };

  const handleEditDeckSubmit = async (values: EditFlashcardForm) => {
    try {
      await editFlashcard({
        id: flashcard.id as Id<"flashcards">,
        answer: values.answer.trim(),
        hint: values.hint?.trim(),
        question: values.question.trim(),
        topic: values.topic.trim(),
      });

      form.reset();
      onOpenChange(false);
      toast({
        title: "Flashcard updated!",
      });
    } catch (error) {
      console.error(error);
      const errorMessage = validateData<Partial<ConvexError<string>>>(
        error,
        z.object({ data: z.string() }),
      )?.data;
      if (errorMessage) {
        form.setError("root", { message: errorMessage });
      }
      setIsError(true);
    }
  };

  const handleOpenChange = (open: boolean) => {
    form.setValue("answer", flashcard.answer);
    form.setValue("hint", flashcard.hint ?? "");
    form.setValue("question", flashcard.question);
    form.setValue("topic", flashcard.topic);
    onOpenChange(open);
  };

  useEffect(() => {
    form.setValue("answer", flashcard.answer);
    form.setValue("hint", flashcard.hint ?? "");
    form.setValue("question", flashcard.question);
    form.setValue("topic", flashcard.topic);
  }, [flashcard, form]);

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Edit Flashcard</DialogTitle>
        </DialogHeader>
        <Form {...form}>
          <form
            className="space-y-4"
            onChange={handleChange}
            onSubmit={form.handleSubmit(handleEditDeckSubmit)}
          >
            <FormField
              control={form.control}
              name="topic"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Topic</FormLabel>
                  <FormControl>
                    <Input placeholder="Topic" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="question"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Question</FormLabel>
                  <FormControl>
                    <Textarea placeholder="Question" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="answer"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Answer</FormLabel>
                  <FormControl>
                    <Textarea
                      className="min-h-[200px]"
                      placeholder="Answer"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="hint"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Hint</FormLabel>
                  <FormControl>
                    <Textarea placeholder="Hint" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <DialogFooter className="mt-4 sm:justify-between">
              <DialogClose asChild>
                <Button variant="secondary">Cancel</Button>
              </DialogClose>
              <Button disabled={!isChanged || isError} type="submit">
                {isError ? "Error!" : "Submit"}
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
};
