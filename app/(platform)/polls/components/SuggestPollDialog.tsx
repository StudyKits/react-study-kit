import { useState } from "react";

import { useUser } from "@clerk/nextjs";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "convex/react";
import { Plus, Trash2 } from "lucide-react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { api } from "@/convex/_generated/api";

const pollFormSchema = z.object({
  question: z
    .string()
    .min(10, { message: "Question must be at least 10 characters long." })
    .max(200, { message: "Question must be less than 200 characters." }),
  options: z
    .array(
      z
        .string()
        .min(1, { message: "Option can't be empty." })
        .max(100, { message: "Option must be less than 100 characters." }),
    )
    .min(2, { message: "You need at least two options." })
    .max(10, { message: "You can have a maximum of 10 options." }),
});

type PollForm = z.infer<typeof pollFormSchema>;

export function SuggestPollDialog() {
  const { user } = useUser();
  const suggestPoll = useMutation(api.polls.suggestPoll);
  const [open, setOpen] = useState(false);

  const form = useForm<PollForm>({
    resolver: zodResolver(pollFormSchema),
    defaultValues: {
      question: "",
      options: ["", ""],
    },
  });

  const handleSuggestPoll = async (values: PollForm) => {
    if (!user) return;
    try {
      await suggestPoll({
        question: values.question,
        options: values.options,
        suggestedBy: user.id,
      });
      form.reset();
      setOpen(false);
      toast.success(
        "🎉 Poll suggestion submitted successfully! You're a poll-star! 🌟",
      );
    } catch (error) {
      toast.error(
        "Oops! Poll suggestion hit a snag: " + (error as Error).message,
      );
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button>Suggest a Poll</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Got a burning question? 🔥</DialogTitle>
          <DialogDescription>
            Share your poll idea and let&apos;s see what the community thinks!
            Our mod squad will give it a quick once-over.
          </DialogDescription>
        </DialogHeader>
        <Form {...form}>
          <form
            onSubmit={form.handleSubmit(handleSuggestPoll)}
            className="space-y-4"
          >
            <FormField
              control={form.control}
              name="question"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>What&apos;s your question? 🤔</FormLabel>
                  <FormControl>
                    <Input
                      {...field}
                      placeholder="E.g., What's the best programming language?"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            {form.watch("options").map((_, index) => (
              <FormField
                key={index}
                control={form.control}
                name={`options.${index}`}
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Option {index + 1}</FormLabel>
                    <FormControl>
                      <Input
                        {...field}
                        placeholder={`Enter option ${index + 1}`}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            ))}
            <div className="flex space-x-2">
              <Button
                type="button"
                variant="outline"
                onClick={() =>
                  form.setValue("options", [...form.watch("options"), ""])
                }
              >
                <Plus className="mr-2 h-4 w-4" /> Add Option
              </Button>
              <Button
                type="button"
                variant="outline"
                onClick={() =>
                  form.setValue("options", form.watch("options").slice(0, -1))
                }
                disabled={form.watch("options").length <= 2}
              >
                <Trash2 className="mr-2 h-4 w-4" /> Remove Last Option
              </Button>
            </div>
            <DialogFooter>
              <Button type="submit">Suggest this poll idea! 🚀</Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
