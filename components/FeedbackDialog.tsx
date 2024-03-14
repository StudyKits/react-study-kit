import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";

import { Button } from "./ui/button";
import {
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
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

export const FeedbackDialog = () => {
  const form = useForm<FeedbackForm>({
    resolver: zodResolver(feedbackFormSchema),
    defaultValues: { message: "" },
  });

  const handleFeedbackSubmit = (values: FeedbackForm) => {
    console.log("Feedback:", values);
  };

  return (
    <DialogContent>
      <DialogHeader>
        <DialogTitle>Feedback</DialogTitle>
        <DialogDescription>Send us your feedback here!</DialogDescription>
      </DialogHeader>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(handleFeedbackSubmit)}>
          <FormField
            control={form.control}
            name="message"
            render={({ field }) => (
              <FormItem>
                <FormControl>
                  <Textarea
                    className="min-h-[200px]"
                    placeholder="Message"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <DialogFooter className="mt-4 sm:justify-between">
            <DialogClose>
              <Button variant="secondary">Cancel</Button>
            </DialogClose>
            <Button type="submit">Submit</Button>
          </DialogFooter>
        </form>
      </Form>
    </DialogContent>
  );
};
