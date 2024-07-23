import { usePaginatedQuery, useQuery } from "convex/react";
import { format } from "date-fns";

import { api } from "@/convex/_generated/api";

import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { cn } from "@/lib/utils";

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

  return (
    <div
      className={cn(activities.length > 3 && "max-h-[1000px] overflow-auto")}
    >
      {activities?.map((activity) => {
        const date = new Date(activity._creationTime);

        return (
          <Card className="my-4 w-[310px] p-4 pt-3" key={activity._id}>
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
      })}

      {status === "CanLoadMore" && (
        <Button onClick={handleLoadMoreClick} variant="outline">
          Load More
        </Button>
      )}
    </div>
  );
};
