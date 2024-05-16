import { usePaginatedQuery, useQuery } from "convex/react";
import { format } from "date-fns";

import { api } from "@/convex/_generated/api";

import { Button } from "./ui/button";
import { Card } from "./ui/card";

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
    <div>
      {activities?.map((activity) => {
        const date = new Date(activity._creationTime);

        return (
          <Card className="my-4 p-4" key={activity._id}>
            {`${format(date, "MMM d h:m a")} - ${activity.details}`}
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
