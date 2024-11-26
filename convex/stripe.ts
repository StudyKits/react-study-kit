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
    const user = await ctx.auth.getUserIdentity();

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

    return session.url!;
  },
});

export const fulfill = internalAction({
  args: { signature: v.string(), payload: v.string() },
  handler: async (ctx, args) => {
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

      const completedEvent = event.data.object as Stripe.Checkout.Session & {
        metadata: Metadata;
      };

      if (event.type === "checkout.session.completed") {
        const subscription = await stripe.subscriptions.retrieve(
          completedEvent.subscription as string,
        );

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
        const subscription = await stripe.subscriptions.retrieve(
          completedEvent.subscription as string,
        );

        await ctx.runMutation(internal.users.updateSubscriptionBySubId, {
          subscriptionId: subscription.id,
          subscriptionEnd: subscription.current_period_end * 1000,
        });
      }

      return { success: true };
    } catch (err) {
      console.error(err);
      return { success: false, error: (err as { message: string }).message };
    }
  },
});

export const createPortalLink = action({
  args: {},
  handler: async (ctx) => {
    const user = await getConvexUser(ctx);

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
