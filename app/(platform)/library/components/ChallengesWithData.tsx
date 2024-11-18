"use client";

import {
  AwaitedReactNode,
  JSXElementConstructor,
  Key,
  ReactElement,
  ReactNode,
  ReactPortal,
  useEffect,
  useMemo,
  useState,
} from "react";

import { CheckBadgeIcon, LockClosedIcon } from "@heroicons/react/24/outline";
import { useMutation, useQuery } from "convex/react";
import { MoreHorizontal } from "lucide-react";
import { useRouter } from "next/navigation";

import SVGIcon from "@/components/SVGIcon";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { challengesList } from "@/content/challenges/challengesList";
import { api } from "@/convex/_generated/api";
import { Id } from "@/convex/_generated/dataModel";
import { Challenge as OriginalChallenge } from "@/lib/types";
import { cn } from "@/lib/utils";

type Challenge = OriginalChallenge & {
  isCompleted?: boolean;
};

interface ChallengesWithDataProps {
  selectedTopic: string | null;
  selectedStudylist: string | null;
  studylists: any[];
}

export default function ChallengesWithData(
  { selectedTopic, selectedStudylist, studylists }: ChallengesWithDataProps = {
    selectedTopic: null,
    selectedStudylist: null,
    studylists: [],
  },
) {
  const convexUser = useQuery(api.users.current);
  const isAuthenticated = !!convexUser;

  const data: Challenge[] = useMemo(
    () =>
      challengesList?.map<Challenge>((challenge) => ({
        id: challenge.id,
        description: challenge.description,
        difficulty: challenge.difficulty,
        handle: challenge.handle,
        title: challenge.title,
        topic: challenge.topic,
        lastUpdated: challenge.lastUpdated,
        tags: challenge.tags,
        accessLevel: challenge.accessLevel,
        status: challenge.status,
        isCompleted:
          convexUser?.completedChallenges?.[
            `${challenge.topic}/${challenge.handle}`
          ] || false,
      })) || [],
    [challengesList, convexUser],
  );

  const router = useRouter();
  const [search, setSearch] = useState("");
  const [filteredData, setFilteredData] = useState(data);
  const [filterByCompletion, setFilterByCompletion] = useState<
    "all" | "completed" | "notCompleted"
  >("all");

  const addToStudylist = useMutation(api.studylist.addToStudylist);
  const removeFromStudylist = useMutation(api.studylist.removeFromStudylist);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedChallenge, setSelectedChallenge] = useState<Challenge | null>(
    null,
  );

  const openModal = (challenge: Challenge) => {
    if (!isAuthenticated) {
      alert("Please log in to add challenges to your study list.");
      return;
    }
    setSelectedChallenge(challenge);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedChallenge(null);
  };

  const handleAddToStudylist = async (studylistId: Id<"studylist">) => {
    if (selectedChallenge && isAuthenticated) {
      await addToStudylist({
        studylistId: studylistId,
        challengeHandle: selectedChallenge.handle,
      });
      closeModal();
    }
  };

  const handleRemoveFromStudylist = async (challenge: Challenge) => {
    if (selectedStudylist && isAuthenticated) {
      await removeFromStudylist({
        studylistId: selectedStudylist as Id<"studylist">,
        challengeHandle: challenge.handle,
      });
    }
  };

  useEffect(() => {
    const selectedStudylistChallenges =
      studylists?.find((studylist) => studylist._id === selectedStudylist)
        ?.studylistChallenges || [];

    setFilteredData(
      data.filter(
        (challenge: Challenge) =>
          (challenge.title.toLowerCase().includes(search.toLowerCase()) ||
            challenge.tags?.some((tag) =>
              tag.toLowerCase().includes(search.toLowerCase()),
            )) &&
          (selectedTopic === "all" || challenge.topic === selectedTopic) &&
          (filterByCompletion === "all" ||
            (filterByCompletion === "completed" && challenge.isCompleted) ||
            (filterByCompletion === "notCompleted" &&
              !challenge.isCompleted)) &&
          (!selectedStudylist ||
            selectedStudylistChallenges.includes(challenge.handle)),
      ),
    );
  }, [
    data,
    search,
    selectedTopic,
    filterByCompletion,
    selectedStudylist,
    studylists,
  ]);

  function handleSearch(event: React.ChangeEvent<HTMLInputElement>) {
    setSearch(event.target.value);
  }

  function toggleFilterByCompletion(value: "completed" | "notCompleted") {
    setFilterByCompletion((prev) => (prev === value ? "all" : value));
  }

  if (convexUser === undefined) {
    return <div>Loading...</div>;
  }

  return (
    <div className="flex size-full flex-col">
      {isModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50"
          onClick={closeModal}
        >
          <div
            className="relative w-96 rounded-lg bg-white p-6 shadow-lg"
            onClick={(e) => e.stopPropagation()}
          >
            <h2 className="mb-4 text-lg font-bold text-black">
              Select a studylist
            </h2>
            <div className="flex flex-col gap-2">
              {studylists
                ?.filter((studylist) => studylist.userId === convexUser?._id)
                .map(
                  (studylist: {
                    _id: Key | null | undefined;
                    studylistName:
                      | string
                      | number
                      | bigint
                      | boolean
                      | ReactElement<any, string | JSXElementConstructor<any>>
                      | Iterable<ReactNode>
                      | ReactPortal
                      | Promise<AwaitedReactNode>
                      | null
                      | undefined;
                  }) => (
                    <Button
                      key={studylist._id}
                      onClick={() => handleAddToStudylist(studylist._id as any)}
                      className="w-full"
                    >
                      {studylist.studylistName}
                    </Button>
                  ),
                )}
            </div>
            <Button onClick={closeModal} variant="outline" className="mt-4">
              Close
            </Button>
          </div>
        </div>
      )}
      <div className="flex flex-col gap-4 p-4">
        <div className="flex flex-col justify-between gap-4 lg:flex-row">
          <Input
            placeholder="Search by challenge title or tag..."
            value={search}
            onChange={handleSearch}
            className="max-w-sm bg-transparent"
          />
          <ToggleGroup variant="outline" type="single">
            <ToggleGroupItem
              value="completed"
              aria-label="Show completed challenges"
              onClick={() => toggleFilterByCompletion("completed")}
              disabled={!isAuthenticated}
            >
              Completed
            </ToggleGroupItem>
            <ToggleGroupItem
              value="notCompleted"
              aria-label="Show not completed challenges"
              onClick={() => toggleFilterByCompletion("notCompleted")}
              disabled={!isAuthenticated}
            >
              Not Completed
            </ToggleGroupItem>
          </ToggleGroup>
        </div>

        {!isAuthenticated && (
          <p className="text-center text-gray-500">
            Log in to track your progress and see completed challenges!
          </p>
        )}
      </div>

      <div className="p-4 text-lg font-semibold">
        {filteredData.length} challenges found
      </div>

      <div className="flex-grow overflow-auto p-4">
        <div className="grid gap-4">
          {filteredData.length ? (
            filteredData.map((challenge: Challenge) => (
              <div
                key={challenge.id}
                onClick={(e) => {
                  if (challenge.accessLevel === "premium" && !isAuthenticated) {
                    e.preventDefault();
                    return;
                  }
                  router.push(
                    `/library/${challenge.topic}/${challenge.handle}`,
                  );
                }}
                className={cn(
                  "relative flex h-32 cursor-pointer rounded-lg border bg-transparent p-4 hover:bg-secondary",
                  challenge.accessLevel === "premium" &&
                    !isAuthenticated &&
                    "opacity-75",
                  challenge.accessLevel === "premium" &&
                    !isAuthenticated &&
                    "cursor-not-allowed",
                )}
              >
                {challenge.accessLevel === "premium" && !isAuthenticated && (
                  <div
                    className="absolute inset-0 z-10 flex items-center justify-center rounded-lg bg-background/80 backdrop-blur-[1px]"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <div className="flex flex-col items-center gap-2">
                      <LockClosedIcon className="h-6 w-6 text-primary" />
                      <span className="text-sm font-semibold text-primary">
                        Premium Challenge
                      </span>
                    </div>
                  </div>
                )}
                <div className="flex w-12 items-start pt-1">
                  {challenge.isCompleted ? (
                    <CheckBadgeIcon
                      height={30}
                      width={30}
                      className="text-primary"
                    />
                  ) : (
                    <div className="w-10"></div>
                  )}
                </div>
                <div className="flex flex-1 flex-col justify-between">
                  <div>
                    <h3 className="line-clamp-1 text-lg font-bold">
                      {challenge.title}
                    </h3>
                    <p className="line-clamp-2 text-sm text-gray-400">
                      {challenge.description}
                    </p>
                  </div>
                  <div className="flex items-center gap-4">
                    <SVGIcon name={challenge.topic} size={20} />
                    <Badge
                      variant={challenge.difficulty as any}
                      className={cn("capitalize")}
                    >
                      {challenge.difficulty}
                    </Badge>
                    {challenge.tags &&
                      challenge.tags.map((tag, index) => (
                        <Badge
                          key={index}
                          variant="outline"
                          className="text-xs"
                        >
                          {tag}
                        </Badge>
                      ))}
                  </div>
                </div>
                <div className="flex items-start">
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost">
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuLabel>Actions</DropdownMenuLabel>
                      <DropdownMenuItem
                        className="cursor-pointer"
                        onClick={(e) => {
                          e.stopPropagation();
                          navigator.clipboard.writeText(
                            `/library/${challenge.topic}/${challenge.handle}`,
                          );
                        }}
                      >
                        Copy challenge link
                      </DropdownMenuItem>
                      {selectedStudylist ? (
                        <DropdownMenuItem
                          className="cursor-pointer"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleRemoveFromStudylist(challenge);
                          }}
                        >
                          Remove from my Studylist
                        </DropdownMenuItem>
                      ) : (
                        <DropdownMenuItem
                          className="cursor-pointer"
                          onClick={(e) => {
                            e.stopPropagation();
                            openModal(challenge);
                          }}
                        >
                          Add to my Studylist
                        </DropdownMenuItem>
                      )}
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
              </div>
            ))
          ) : (
            <p className="text-center">No results.</p>
          )}
        </div>
      </div>
    </div>
  );
}
