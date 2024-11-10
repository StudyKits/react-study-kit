"use client";

import { useEffect, useState } from "react";

import { useMutation, useQuery } from "convex/react";
import { Code, List, MoreHorizontal, PlusIcon } from "lucide-react";
import { useParams, useRouter } from "next/navigation";

import CustomPanel from "@/components/CustomPanel";
import SVGIcon from "@/components/SVGIcon";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { topics } from "@/content/topics/topics";
import { api } from "@/convex/_generated/api";
import { Id } from "@/convex/_generated/dataModel";
import { cn } from "@/lib/utils";

import ChallengesWithData from "../components/ChallengesWithData";

export default function LibraryPage() {
  const router = useRouter();
  const topic = useParams()?.topic as string;

  const convexUser = useQuery(api.users.current);
  const isAuthenticated = !!convexUser;

  const studylists = useQuery(api.studylist.getStudylists) || [];
  const userStudylists = studylists.filter(
    (studylist: { userId: string }) => studylist.userId === convexUser?._id,
  );
  const createStudylist = useMutation(api.studylist.createStudylist);
  const deleteStudylist = useMutation(api.studylist.deleteStudylist);
  const editStudylist = useMutation(api.studylist.editStudylist);

  const [newStudylistName, setNewStudylistName] = useState("");
  const [isInputVisible, setIsInputVisible] = useState(false);
  const [isEditingStudylist, setIsEditingStudylist] = useState(false);
  const [editingStudylistIndex, setEditingStudylistIndex] = useState<
    string | null
  >(null);
  const [editingStudylistName, setEditStudylistName] = useState<string>("");
  const [isDeleteConfirmVisible, setIsDeleteConfirmVisible] = useState(false);
  const [studylistIdToDelete, setStudylistIdToDelete] = useState<string | null>(
    null,
  );

  const [selectedTopic, setSelectedTopic] = useState("all");
  const [selectedStudylist, setSelectedStudylist] = useState<string | null>(
    null,
  );

  useEffect(() => {
    // Run only on initial load
    if (topic) {
      if (isTopic(topic)) {
        setSelectedTopic(topic);
        setSelectedStudylist(null);
      } else {
        setSelectedStudylist(topic);
        setSelectedTopic("all");
      }
      // Clear the URL to `/library` without any parameters
      router.replace("/library");
    }
  }, [topic, router]);

  function isTopic(topic: string) {
    return topics.some((t) => t.handle === topic);
  }

  function handleTopicSelection(selectedTopic: string) {
    setSelectedTopic(selectedTopic);
    setSelectedStudylist(null); // Clear studylist selection
  }

  function handleStudylistSelection(studylistId: string) {
    setSelectedStudylist(studylistId);
    setSelectedTopic("all"); // Clear topic selection
  }

  function handleAddstudylist() {
    if (newStudylistName.trim() === "") {
      alert("Enter Studylist name.");
      return;
    }

    createStudylist({ studylistName: newStudylistName })
      .then(() => {
        setNewStudylistName("");
        setIsInputVisible(false);
      })
      .catch((error) => {
        console.error("Failed to create Studylist:", error);
      });
  }

  function handleDeleteStudylist(studylistId: string) {
    setStudylistIdToDelete(studylistId);
    setIsDeleteConfirmVisible(true);
  }

  function handleeditStudylist(studylistId: string, name: string) {
    setEditStudylistName(name);
    setIsEditingStudylist(true);
    setEditingStudylistIndex(studylistId);
  }

  function confirmdeleteStudylist() {
    if (studylistIdToDelete) {
      deleteStudylist({ id: studylistIdToDelete as Id<"studylist"> })
        .then(() => {
          setIsDeleteConfirmVisible(false);
          setStudylistIdToDelete(null);
        })
        .catch((error) => {
          console.error(error);
        });
    }
  }

  function confirmeditStudylist() {
    if (editingStudylistIndex) {
      editStudylist({
        id: editingStudylistIndex as Id<"studylist">,
        studylistName: editingStudylistName,
      })
        .then(() => {
          setIsEditingStudylist(false);
          setEditingStudylistIndex(null);
          setEditStudylistName("");
        })
        .catch((error) => {
          console.error(error);
        });
    }
  }

  return (
    <div className="flex size-full flex-col gap-4 p-2 md:flex-row md:p-4">
      {/* Select Menu for Topics and studylists on Mobile */}
      <div className="w-full md:w-1/4">
        <Select
          onValueChange={(value) => handleTopicSelection(value)}
          defaultValue={selectedTopic}
        >
          <SelectTrigger className="mb-2 mt-2 w-full md:hidden">
            <SelectValue placeholder="Select Topic or studylist" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">
              <div className="flex">
                <Code size={20} className="mr-2" />
                All
              </div>
            </SelectItem>
            {topics.map((topic) => (
              <SelectItem key={topic.handle} value={topic.handle}>
                <div className="flex">
                  <SVGIcon name={topic.name} size={20} className="mr-2" />
                  {topic.name}
                </div>
              </SelectItem>
            ))}
            <SelectItem value="studylists" disabled>
              Your studylists (Coming soon)
            </SelectItem>
            <SelectItem value="community" disabled>
              Community studylists (Coming soon)
            </SelectItem>
          </SelectContent>
        </Select>

        {/* Desktop View - Topics and studylists Panel */}
        <CustomPanel title="Library" className="hidden md:block">
          <div className="space-y-4 py-4">
            <div className="px-3 py-2">
              <h2 className="mb-2 px-4 text-lg font-semibold tracking-tight">
                Topics
              </h2>
              <div className="space-y-1">
                <Button
                  variant="ghost"
                  className={cn(
                    "w-full justify-start gap-2",
                    selectedTopic === "all" &&
                      selectedStudylist === null &&
                      "border border-primary text-primary",
                  )}
                  onClick={() => handleTopicSelection("all")}
                >
                  <Code size={20} />
                  All
                </Button>
                {topics.map((topic) => (
                  <Button
                    key={topic.name}
                    variant="ghost"
                    className={cn(
                      "w-full justify-start gap-2",
                      selectedTopic === topic.handle &&
                        "border border-primary text-primary",
                    )}
                    onClick={() => handleTopicSelection(topic.handle)}
                    aria-label={`Select ${topic.name}`}
                  >
                    <SVGIcon name={topic.name} size={20} />
                    {topic.name}
                  </Button>
                ))}
              </div>
            </div>

            {/* studylists Section */}
            {isAuthenticated && (
              <div className="py-2">
                <div className="flex w-full items-center">
                  <h2 className="relative mr-auto px-4 text-lg font-semibold tracking-tight">
                    Your Studylists
                  </h2>
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <div className="cursor-help">
                        <Button
                          variant="ghost"
                          onClick={() => setIsInputVisible(!isInputVisible)}
                          disabled={!isAuthenticated}
                        >
                          <PlusIcon />
                        </Button>
                      </div>
                    </TooltipTrigger>
                    <TooltipContent>
                      <p>Create new studylist</p>
                      {!isAuthenticated && (
                        <p>*Must be logged in to mark complete</p>
                      )}
                    </TooltipContent>
                  </Tooltip>
                </div>
                <div className="space-y-1 p-2">
                  {isInputVisible && (
                    <div className="mt-2 flex items-center">
                      <input
                        type="text"
                        value={newStudylistName}
                        onChange={(e) => setNewStudylistName(e.target.value)}
                        placeholder="New studylist name"
                        className="w-full rounded-md border-gray-300 p-2 text-black"
                      />
                      <Button onClick={handleAddstudylist} className="ml-2">
                        Add
                      </Button>
                    </div>
                  )}

                  <div className="studylists">
                    {userStudylists.map(
                      (studylist: { _id: string; studylistName: string }) => (
                        <div key={studylist._id} className="flex items-center">
                          {isEditingStudylist &&
                          editingStudylistIndex === studylist._id ? (
                            <input
                              type="text"
                              value={editingStudylistName}
                              onChange={(e) =>
                                setEditStudylistName(e.target.value)
                              }
                              className="w-full rounded-md border-gray-300 p-2 text-black"
                            />
                          ) : (
                            <Button
                              key={studylist._id}
                              variant="ghost"
                              onClick={() =>
                                handleStudylistSelection(studylist._id)
                              }
                              className={cn(
                                "w-full justify-start gap-2",
                                selectedStudylist === studylist._id &&
                                  "border border-primary text-primary",
                              )}
                            >
                              <List size={20} /> {studylist.studylistName}
                            </Button>
                          )}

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
                                  onClick={() =>
                                    handleDeleteStudylist(studylist._id)
                                  }
                                  className="cursor-pointer"
                                >
                                  Delete
                                </DropdownMenuItem>
                                <DropdownMenuItem
                                  onClick={() =>
                                    handleeditStudylist(
                                      studylist._id,
                                      studylist.studylistName,
                                    )
                                  }
                                  className="cursor-pointer"
                                >
                                  Change studylist name
                                </DropdownMenuItem>
                              </DropdownMenuContent>
                            </DropdownMenu>
                          </div>
                        </div>
                      ),
                    )}
                  </div>
                </div>
              </div>
            )}

            {isEditingStudylist && (
              <div className="edit-buttons flex justify-center gap-5">
                <Button variant="outline" onClick={confirmeditStudylist}>
                  Save
                </Button>
                <Button
                  variant="outline"
                  onClick={() => setIsEditingStudylist(false)}
                >
                  Cancel
                </Button>
              </div>
            )}

            {/* Community studylists Section */}
            <div className="py-2">
              <h2 className="relative px-4 text-lg font-semibold tracking-tight">
                Community Studylists
              </h2>
              <div className="space-y-1 p-2">
                {[...Array(4)].map((_, index) => (
                  <Button
                    key={index}
                    variant="ghost"
                    className="w-full justify-start gap-2 font-normal"
                    disabled
                  >
                    <List size={20} />
                    Coming soon
                  </Button>
                ))}
              </div>
            </div>
          </div>
        </CustomPanel>
      </div>

      {/* Challenges Panel */}
      <CustomPanel
        title="Challenges"
        className="w-full overflow-hidden md:w-3/4"
      >
        <ChallengesWithData
          selectedTopic={selectedTopic}
          selectedStudylist={selectedStudylist}
          studylists={studylists}
        />
      </CustomPanel>

      {isDeleteConfirmVisible && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50">
          <div className="rounded-md bg-white p-4 text-black shadow">
            <h2 className="text-lg font-semibold">Delete Confirmation</h2>
            <p>Are you sure you want to delete this studylist?</p>
            <div className="mt-4 flex justify-end">
              <Button
                variant="outline"
                onClick={confirmdeleteStudylist}
                className="mr-2 text-white"
              >
                Yes
              </Button>
              <Button
                variant="outline"
                onClick={() => setIsDeleteConfirmVisible(false)}
                className="text-white"
              >
                No
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
