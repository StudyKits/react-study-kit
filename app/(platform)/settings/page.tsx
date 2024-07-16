"use client";

import { useState } from "react";

import { UserProfile } from "@clerk/nextjs";
import Link from "next/link";

import { Button } from "@/components/ui/button";

const categories = [
  { id: "general", name: "General" },
  { id: "account", name: "Account" },
  { id: "activity", name: "Activity" },
  { id: "billing", name: "Billing" },
  { id: "referrals", name: "Referrals" },
  { id: "notifications", name: "Notifications" },
];

const General = () => <div>General information for user</div>;

const Account = () => <UserProfile path="/settings" routing="path" />;

const Activity = () => <div>Coming soon!</div>;

const Billing = () => (
  <div className="flex flex-col">
    <h1>Coming soon!</h1>
    <Button asChild variant={"link"} className="w-52">
      <Link
        href="https://billing.stripe.com/p/login/test_8wMbLs0SEcij3IIcMM"
        target="_blank"
      >
        Manage your subscription
      </Link>
    </Button>
  </div>
);

const Referrals = () => <div>Coming soon!</div>;

const Notifications = () => <div>Coming soon!</div>;

export default function SettingsPage() {
  const [activeCategory, setActiveCategory] = useState("general");

  const renderContent = () => {
    switch (activeCategory) {
      case "account":
        return <Account />;
      case "activity":
        return <Activity />;
      case "billing":
        return <Billing />;
      case "referrals":
        return <Referrals />;
      case "notifications":
        return <Notifications />;
      default:
        return <General />;
    }
  };

  const featureFlag = true;
  if (featureFlag) {
    return null;
  }

  return (
    <div className="flex h-screen w-full flex-col">
      <main className="flex min-h-[calc(100vh_-_theme(spacing.16))] flex-1 flex-col gap-4 bg-muted/40 p-4 md:gap-8 md:p-10">
        <div className="mx-auto grid w-full gap-2">
          <h1 className="text-3xl font-semibold">Settings</h1>
        </div>
        <div className="mx-auto grid w-full items-start gap-6 md:grid-cols-[180px_1fr] lg:grid-cols-[250px_1fr]">
          <nav className="grid gap-4 text-sm text-muted-foreground">
            {categories.map((category) => (
              <a
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className={`cursor-pointer ${activeCategory === category.id ? "font-semibold text-primary" : ""}`}
              >
                {category.name}
              </a>
            ))}
          </nav>
          <div className="grid gap-6">{renderContent()}</div>
        </div>
      </main>
    </div>
  );
}
