import { useState } from "react";

import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "convex/react";
import { ConvexError } from "convex/values";
import { useParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";

import { api } from "@/convex/_generated/api";
import { SandpackBundlerFiles, TopicHandle } from "@/lib/types";
import { validateData } from "@/lib/utils";

import { Button } from "./ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "./ui/dialog";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "./ui/form";
import { Input } from "./ui/input";

interface SaveProgressProps {
  files: SandpackBundlerFiles;
  topic: string;
  challengeName: string;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const saveProgressFormSchema = z.object({
  title: z
    .string()
    .min(2, { message: "Save name must be at least 2 characters." })
    .max(100, { message: "Save name must be less than 100 characters." }),
});
type SaveProgressForm = z.infer<typeof saveProgressFormSchema>;

export const SaveProgressDialog = ({
  files,
  topic,
  challengeName,
  open,
  onOpenChange,
}: SaveProgressProps) => {
  const { topic: challengeTopic, challenge: challengeHandle } = useParams<{
    topic: TopicHandle;
    challenge: string;
  }>();
  const saveProgress = useMutation(api.submissions.createSubmission);

  const [isError, setIsError] = useState(false);

  const form = useForm<SaveProgressForm>({
    resolver: zodResolver(saveProgressFormSchema),
    defaultValues: { title: "" },
  });

  const handleChange = () => {
    if (isError) {
      setIsError(false);
    }
  };

  const handleSaveProgress = async (values: SaveProgressForm) => {
    try {
      await saveProgress({
        title: values.title.trim(),
        files: files,
        template: "react",
        challengeName: challengeName,
      });

      form.reset();
      onOpenChange(false);
      toast.success(`${values.title} saved!`);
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
          <DialogTitle>Save Progress</DialogTitle>
          <DialogDescription>
            This will save your progress to the cloud. You will be able to view
            these in the Saved Code tab
            <br />
            (Add a new tab {"->"} Saved Code).
          </DialogDescription>
        </DialogHeader>
        <Form {...form}>
          <form
            onChange={handleChange}
            onSubmit={form.handleSubmit(handleSaveProgress)}
          >
            <FormField
              control={form.control}
              name="title"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Save name</FormLabel>
                  <FormControl>
                    <Input placeholder="Attempt 1" {...field} />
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
