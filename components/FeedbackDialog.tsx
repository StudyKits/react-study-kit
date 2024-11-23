import { PropsWithChildren, useState } from "react";

import { useClerk } from "@clerk/nextjs";
import { zodResolver } from "@hookform/resolvers/zod";
import { DiscordLogoIcon } from "@radix-ui/react-icons";
import { useMutation } from "convex/react";
import { Send } from "lucide-react";
import { usePathname } from "next/navigation";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";

import { api } from "@/convex/_generated/api";
import { joinDiscord } from "@/lib/constants";

import { Button } from "./ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "./ui/dialog";
import { Form, FormControl, FormField, FormItem, FormMessage } from "./ui/form";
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
  const { user } = useClerk();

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
        status: "New",
        date: new Date().toISOString(),
        userEmail: user?.primaryEmailAddress?.emailAddress,
      });

      form.reset();
      setOpen(false);
      toast.success("Thanks for your feedback! 🎉 You're awesome!");
    } catch (error) {
      console.error(error);
      setIsError(true);
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="z-[102] sm:max-w-[500px]">
        <DialogTitle>Share Your Feedback</DialogTitle>
        <DialogDescription className="mb-4">
          Help us make ReactStudyKit better for you! Whether it&apos;s a bug,
          suggestion, or something you love - we&apos;re all ears.
        </DialogDescription>
        <Form {...form}>
          <form
            onChange={handleChange}
            onSubmit={form.handleSubmit(handleFeedbackSubmit)}
            className="space-y-4"
          >
            <FormField
              control={form.control}
              name="message"
              render={({ field }) => (
                <FormItem>
                  <FormControl>
                    <Textarea
                      className="min-h-[150px] resize-none"
                      placeholder="Tell us what's working well or what we could improve..."
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <DiscordLogoIcon className="h-5 w-5 text-[#5865F2]" />
                <a
                  href={joinDiscord}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm hover:underline"
                >
                  Join our community
                </a>
              </div>
              <Button type="submit">
                Send Feedback
                <Send className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
};
