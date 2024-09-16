import { PropsWithChildren, useState } from "react";

import { useClerk } from "@clerk/nextjs";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQuery } from "convex/react";
import { usePathname } from "next/navigation";
import { useForm } from "react-hook-form";
import { SiDiscord, SiReddit } from "react-icons/si";
import { toast } from "sonner";
import { z } from "zod";

import { api } from "@/convex/_generated/api";
import { joinDiscord, joinReddit } from "@/lib/constants";
import { cn } from "@/lib/utils";

import { Hint } from "./Hint";
import { Button } from "./ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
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
      <DialogContent>
        <DialogTitle>We’d love to hear from you!</DialogTitle>
        <DialogDescription>
          Your thoughts fuel our progress! Share what you think, the good, the
          bad, and the awesome!
        </DialogDescription>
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
                  <FormLabel>What&apos;s on your mind? 🤔</FormLabel>
                  <FormControl>
                    <Textarea
                      className="min-h-[200px]"
                      placeholder="I'm having a hard time finding the feedback button. Where is it?"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <DialogFooter className="mt-4 items-baseline sm:justify-between">
              <div className="flex gap-4">
                <p>You can also roast 🔥 us on: </p>
                <a
                  href={joinDiscord}
                  target="_blank"
                  className={cn(
                    "flex items-center gap-3 text-sm font-semibold text-gray-400 hover:text-primary hover:no-underline",
                  )}
                >
                  <Hint description={"Discord Community"} sideOffset={15}>
                    <div className="flex items-center gap-3">
                      <SiDiscord className="h-7 w-7" />
                    </div>
                  </Hint>
                </a>
                <a
                  href={joinReddit}
                  target="_blank"
                  className={cn(
                    "flex items-center gap-3 text-sm font-semibold text-gray-400 hover:text-primary hover:no-underline",
                  )}
                >
                  <Hint description={"Reddit Community"} sideOffset={15}>
                    <div className="flex items-center gap-3">
                      <SiReddit className="h-7 w-7" />
                    </div>
                  </Hint>
                </a>
              </div>
              <Button disabled={isError} type="submit">
                {isError ? "Error!" : "Send It! 🚀"}
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
};
