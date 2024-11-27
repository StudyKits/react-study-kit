"use client";

import { useClerk } from "@clerk/nextjs";

import ChallengesWithData from "@/components/ChallengesWithData";
import { useIsSubscribed } from "@/lib/hooks/useIsSubscribed";

import QuickLinks from "./components/Quicklinks";

export default function DashboardPage() {
  const { user } = useClerk();
  const { isSubscribed, isLoading } = useIsSubscribed();

  return (
    <div className="container mx-auto h-[calc(100vh-65px)] space-y-6 overflow-auto p-2">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">
            {user?.firstName ? `Welcome back, ${user.firstName}!` : "Welcome!"}
          </h1>
          <p className="mt-1 text-muted-foreground">
            Let&apos;s dive deeper into your learning adventure!
          </p>
          {isLoading ? (
            <p className="mt-2 text-sm text-gray-400">
              Loading subscription status...
            </p>
          ) : (
            <p
              className={`mt-2 text-sm ${isSubscribed ? "font-semibold text-green-600" : "text-red-600"}`}
            >
              {isSubscribed
                ? "🎉 Thank you for being a premium subscriber! Enjoy your exclusive content! 🎉"
                : "You are not subscribed. Consider upgrading to enjoy premium features."}
            </p>
          )}
        </div>
      </div>

      {/* <div className="rounded-xl bg-card p-2">
        <ChallengeProgress />
      </div> */}

      <div className="grid grid-cols-1 gap-2 md:grid-cols-2 lg:grid-cols-4">
        <QuickLinks />
      </div>

      <div>
        <ChallengesWithData />
      </div>

      {/* <div className="grid grid-cols-1 gap-2 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <Card className="h-full">
            <CardHeader>
              <CardTitle>Challenges</CardTitle>
            </CardHeader>
            <CardContent className=""></CardContent>
          </Card>
        </div> */}
      {/* <div>
          <Card className="h-full">
            <CardHeader>
              <CardTitle>Recent Activity</CardTitle>
            </CardHeader>
            <CardContent>
              <ActivityList />
            </CardContent>
          </Card>
        </div> */}
      {/* </div> */}
    </div>
  );
}
