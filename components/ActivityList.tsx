import { usePaginatedQuery } from "convex/react";
import { format } from "date-fns";

import { api } from "@/convex/_generated/api";

import { Button } from "./ui/button";
import { Card } from "./ui/card";

const COMING_SOON = true;

export const ActivityList = () => {
  const {
    loadMore,
    results: activities,
    status,
  } = usePaginatedQuery(
    api.activities.getActivities,
    {},
    { initialNumItems: 10 },
  );

  const handleLoadMoreClick = () => {
    loadMore(10);
  };

  if (COMING_SOON) {
    return (
      <div className="flex size-full items-center justify-center">
        <p className="text-lg text-muted-foreground">Coming Soon</p>
      </div>
    );
  }

  return (
    <div className="size-full overflow-auto">
      {activities?.length === 0 ? (
        <p className="text-sm text-muted-foreground">No activity yet</p>
      ) : (
        activities?.map((activity) => {
          const date = new Date(activity._creationTime);

          return (
            <Card className="my-4 size-full p-4 pt-3" key={activity._id}>
              <div>
                <span className="text-xs text-muted-foreground">
                  {format(date, "MMM d, h:mm a")}
                </span>
              </div>
              <div>
                <span className="text-sm">{activity.details}</span>
              </div>
            </Card>
          );
        })
      )}

      {status === "CanLoadMore" && (
        <Button onClick={handleLoadMoreClick} variant="outline">
          Load More
        </Button>
      )}
    </div>
  );
};
