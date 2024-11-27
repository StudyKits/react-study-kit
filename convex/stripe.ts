"use node";

import { v } from "convex/values";
import Stripe from "stripe";

import { internal } from "./_generated/api";
import { action, internalAction } from "./_generated/server";
import { getConvexUser } from "./util";

type Metadata = {
  userId: string;
  priceId: string;
};

export const pay = action({
  args: { priceId: v.string() },
  handler: async (ctx, args) => {
    console.log("Starting payment process for priceId:", args.priceId);
    const user = await ctx.auth.getUserIdentity();
    console.log("User details:", user);

    if (!user) {
      throw new Error("you must be logged in to subscribe");
    }

    if (!user.emailVerified) {
      throw new Error("you must have a verified email to subscribe");
    }

    const domain = process.env.HOSTING_URL ?? "http://localhost:4000";
    const stripe = new Stripe(process.env.STRIPE_KEY!, {
      apiVersion: "2024-04-10",
    });
    const session = await stripe.checkout.sessions.create({
      line_items: [{ price: args.priceId, quantity: 1 }],
      customer_email: user.email,
      metadata: {
        userId: user.subject,
        priceId: args.priceId,
      },
      mode: "subscription",
      success_url: `${domain}/dashboard`,
      cancel_url: `${domain}`,
      automatic_tax: { enabled: true },
      allow_promotion_codes: true,
    });
    console.log("Stripe session created:", session);

    return session.url!;
  },
});

export const fulfill = internalAction({
  args: { signature: v.string(), payload: v.string() },
  handler: async (ctx, args) => {
    console.log("Webhook received - Processing payment fulfillment");
    console.log("Webhook payload:", args.payload);

    const stripe = new Stripe(process.env.STRIPE_KEY!, {
      apiVersion: "2024-04-10",
    });

    const webhookSecret = process.env.STRIPE_WEBHOOKS_SECRET!;
    try {
      const event = stripe.webhooks.constructEvent(
        args.payload,
        args.signature,
        webhookSecret,
      );
      console.log("Webhook event type:", event.type);
      console.log("Event data:", event.data.object);

      const completedEvent = event.data.object as Stripe.Checkout.Session & {
        metadata: Metadata;
      };

      if (event.type === "checkout.session.completed") {
        console.log("Processing completed checkout session");
        const subscription = await stripe.subscriptions.retrieve(
          completedEvent.subscription as string,
        );
        console.log("Retrieved subscription details:", subscription);

        const userId = completedEvent.metadata.userId;

        await ctx.runMutation(internal.users.updateSubscription, {
          userId,
          priceId: completedEvent.metadata.priceId,
          stripeCustomerId: subscription.customer as string,
          subscriptionId: subscription.id,
          subscriptionEnd: subscription.current_period_end * 1000,
        });
      }

      if (event.type === "invoice.payment_succeeded") {
        console.log("Processing successful invoice payment");
        const subscription = await stripe.subscriptions.retrieve(
          completedEvent.subscription as string,
        );
        console.log("Updated subscription details:", subscription);

        await ctx.runMutation(internal.users.updateSubscriptionBySubId, {
          subscriptionId: subscription.id,
          subscriptionEnd: subscription.current_period_end * 1000,
        });
      }

      return { success: true };
    } catch (err) {
      console.error("Webhook processing error:", err);
      return { success: false, error: (err as { message: string }).message };
    }
  },
});

export const createPortalLink = action({
  args: {},
  handler: async (ctx) => {
    console.log("Creating portal link");
    const user = await getConvexUser(ctx);
    console.log("User details for portal:", user);

    if (!user?.stripeCustomerId) {
      throw new Error("No Stripe customer ID found");
    }

    const stripe = new Stripe(process.env.STRIPE_KEY!, {
      apiVersion: "2024-04-10",
    });

    const { url } = await stripe.billingPortal.sessions.create({
      customer: user.stripeCustomerId as string,
      return_url: process.env.NEXT_PUBLIC_URL, // Your site's URL
    });

    return url;
  },
});
