import { PropsWithChildren, useState } from "react";

import { useClerk } from "@clerk/nextjs";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "convex/react";
import { usePathname } from "next/navigation";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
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

const feedbackFormSchema = z.object({
  message: z
    .string()
    .min(12, { message: "Message must be at least 12 characters." })
    .max(5000, { message: "Message must be less than 5000 characters." }),
});
type FeedbackForm = z.infer<typeof feedbackFormSchema>;

const parseHandleFromPathname = (pathname: string) => {
  const parts = pathname.split("/").filter((part) => part !== "");

  const challengeHandle =
    parts.length > 2 && parts[0] === "topics" ? parts[2] : undefined;
  const resourceHandle =
    parts.length > 2 && parts[0] === "resources" ? parts[2] : undefined;
  const topicHandle =
    parts.length > 1 && parts[0] === "topics" ? parts[1] : undefined;

  return { challengeHandle, resourceHandle, topicHandle };
};

export const FeedbackDialog = ({ children }: PropsWithChildren) => {
  const pathname = usePathname();
  const sendFeedback = useMutation(api.feedback.sendFeedback);

  const [isError, setIsError] = useState(false);
  const [open, setOpen] = useState(false);

  const form = useForm<FeedbackForm>({
    resolver: zodResolver(feedbackFormSchema),
    defaultValues: { message: "" },
  });

  const { challengeHandle, resourceHandle, topicHandle } =
    parseHandleFromPathname(pathname);

  const handleChange = () => {
    if (isError) {
      setIsError(false);
    }
  };

  const handleFeedbackSubmit = async (values: FeedbackForm) => {
    try {
      await sendFeedback({
        challengeHandle,
        message: values.message,
        pathname,
        resourceHandle,
        topicHandle,
        userAgent: navigator.userAgent,
        windowDimensions: {
          height: window.innerHeight,
          width: window.innerWidth,
        },
      });

      form.reset();
      setOpen(false);
      toast.success("Feedback Submitted!", {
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
