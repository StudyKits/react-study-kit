import { PropsWithChildren, useState } from "react";

import { useClerk } from "@clerk/nextjs";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "convex/react";
import { usePathname } from "next/navigation";
import { useForm } from "react-hook-form";
import { z } from "zod";

import { api } from "@/convex/_generated/api";
import { Id } from "@/convex/_generated/dataModel";

import { Button } from "./ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "./ui/dialog";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "./ui/form";
import { Textarea } from "./ui/textarea";
import { useToast } from "./ui/use-toast";

const feedbackFormSchema = z.object({
  message: z
    .string()
    .min(12, { message: "Message must be at least 12 characters." })
    .max(5000, { message: "Message must be less than 5000 characters." }),
});
type FeedbackForm = z.infer<typeof feedbackFormSchema>;

export const FeedbackDialog = ({ children }: PropsWithChildren) => {
  const pathname = usePathname();
  const sendFeedback = useMutation(api.feedback.sendFeedback);
  const { toast } = useToast();
  const { user } = useClerk();

  const [isError, setIsError] = useState(false);
  const [open, setOpen] = useState(false);

  const form = useForm<FeedbackForm>({
    resolver: zodResolver(feedbackFormSchema),
    defaultValues: { message: "" },
  });

  const handleChange = () => {
    if (isError) {
      setIsError(false);
    }
  };

  const handleFeedbackSubmit = async (values: FeedbackForm) => {
    try {
      await sendFeedback({
        message: values.message,
        pathname,
        userId: user?.id as Id<"users"> | undefined,
        userAgent: navigator.userAgent,
        windowDimensions: {
          height: window.innerHeight,
          width: window.innerWidth,
        },
      });

      form.reset();
      setOpen(false);
      toast({
        title: "Feedback Submitted!",
        description:
          "Thank you for your feedback. We appreciate you taking the time to share your thoughts with us.",
      });
    } catch (error) {
      console.error(error);
      setIsError(true);
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Feedback</DialogTitle>
          <DialogDescription>Send us your feedback here!</DialogDescription>
        </DialogHeader>
        <Form {...form}>
          <form
            onChange={handleChange}
            onSubmit={form.handleSubmit(handleFeedbackSubmit)}
          >
            <FormField
              control={form.control}
              name="message"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Message</FormLabel>
                  <FormControl>
                    <Textarea
                      className="min-h-[200px]"
                      placeholder="Your feedback"
                      {...field}
                    />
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
