"use client";

import {
  AwaitedReactNode,
  JSXElementConstructor,
  ReactElement,
  ReactNode,
  ReactPortal,
  useState,
} from "react";

import { useMutation, useQuery } from "convex/react";
import { Code, List, MoreHorizontal } from "lucide-react";
import { useParams, useRouter } from "next/navigation";

import CustomPanel from "@/components/CustomPanel";
import { Hint } from "@/components/Hint";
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
import { topics } from "@/content/topics/topics";
import { api } from "@/convex/_generated/api";
import { Id } from "@/convex/_generated/dataModel";
import { TopicHandle } from "@/lib/types";
import { cn, topicRoutingMap } from "@/lib/utils";

import ChallengesWithData from "../components/ChallengesWithData";

export default function LibraryPage() {
  const router = useRouter();
  const { topic } = useParams<{ topic: TopicHandle }>();

  const convexUser = useQuery(api.users.current);
  const isAuthenticated = !!convexUser;

  const [selectedTopic, setSelectedTopic] = useState(
    topicRoutingMap[topic] || "all",
  );
  const [selectedstudylist, setSelectedstudylist] = useState<string | null>(
    null,
  ); // 선택된 플레이리스트 상태 추가
  const studylists = useQuery(api.studylist.getStudylists) || [];
  const userstudylists = studylists.filter(
    (studylist: { userId: string }) => studylist.userId === convexUser?._id,
  );
  const createStudylist = useMutation(api.studylist.createStudylist);
  const deleteStudylist = useMutation(api.studylist.deleteStudylist);
  const editStudylist = useMutation(api.studylist.editStudylist);

  const [newstudylistName, setNewstudylistName] = useState("");
  const [isInputVisible, setIsInputVisible] = useState(false);
  const [isEditingstudylist, setIsEditingstudylist] = useState(false);
  const [editingstudylistIndex, setEditingstudylistIndex] = useState<
    string | null
  >(null);
  const [editingstudylistName, setEditingstudylistName] = useState<string>("");
  const [isDeleteConfirmVisible, setIsDeleteConfirmVisible] = useState(false);
  const [studylistIdToDelete, setstudylistIdToDelete] = useState<string | null>(
    null,
  );

  function handleTopicSelection(topic: string) {
    setSelectedTopic(topic);
    setSelectedstudylist(null); // 주제를 선택할 때 플레이리스트 초기화
    updateURLParams(topic);
  }

  function handlestudylistSelection(studylistId: string) {
    setSelectedstudylist(studylistId); // 선택된 플레이리스트 업데이트
    setSelectedTopic("all"); // 주제를 'studylist'로 설정
  }

  function updateURLParams(topic: string) {
    const newPath = topic !== "all" ? `/library/${topic}` : "/library";
    router.push(newPath);
  }

  function handleAddstudylist() {
    if (newstudylistName.trim() === "") {
      alert("Enter studylist name.");
      return;
    }

    // Convex에 studylist 저장
    createStudylist({ studylistName: newstudylistName })
      .then(() => {
        // 성공적으로 저장되면 상태 업데이트
        setNewstudylistName("");
        setIsInputVisible(false);
      })
      .catch((error) => {
        console.error("studylist 생성 실패:", error);
      });
  }

  function handledeleteStudylist(studylistId: string) {
    setstudylistIdToDelete(studylistId);
    setIsDeleteConfirmVisible(true);
  }

  function handleeditStudylist(studylistId: string, name: string) {
    setEditingstudylistName(name);
    setIsEditingstudylist(true);
    setEditingstudylistIndex(studylistId);
  }

  function confirmdeleteStudylist() {
    if (studylistIdToDelete) {
      deleteStudylist({ id: studylistIdToDelete as Id<"studylist"> })
        .then(() => {
          setIsDeleteConfirmVisible(false);
          setstudylistIdToDelete(null);
        })
        .catch((error) => {
          console.error(error);
        });
    }
  }

  function confirmeditStudylist() {
    if (editingstudylistIndex) {
      editStudylist({
        id: editingstudylistIndex as Id<"studylist">,
        studylistName: editingstudylistName,
      })
        .then(() => {
          setIsEditingstudylist(false);
          setEditingstudylistIndex(null);
          setEditingstudylistName("");
        })
        .catch((error) => {
          console.error(error);
        });
    }
  }

  console.log(selectedstudylist);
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
            <div className="py-2">
              <div className="flex w-full items-center">
                <h2 className="relative mr-auto px-4 text-lg font-semibold tracking-tight">
                  Your Studylists
                </h2>
                <Hint description={"Create new studylist"} sideOffset={10}>
                  <Button
                    variant="ghost"
                    onClick={() => setIsInputVisible(!isInputVisible)} // 입력창 토글
                    className="mr-2 justify-start"
                    disabled={!isAuthenticated}
                  >
                    <div className="flex items-center gap-3">+</div>
                  </Button>
                </Hint>
              </div>
              <div className="space-y-1 p-2">
                {isInputVisible && (
                  <div className="mt-2 flex items-center">
                    <input
                      type="text"
                      value={newstudylistName}
                      onChange={(e) => setNewstudylistName(e.target.value)}
                      placeholder="New studylist name"
                      className="w-full rounded-md border-gray-300 p-2 text-black"
                    />
                    <Button onClick={handleAddstudylist} className="ml-2">
                      Add
                    </Button>
                  </div>
                )}

                <div className="studylists">
                  {userstudylists.map(
                    (studylist: { _id: string; studylistName: string }) => (
                      <div key={studylist._id} className="flex items-center">
                        {isEditingstudylist &&
                        editingstudylistIndex === studylist._id ? (
                          <input
                            type="text"
                            value={editingstudylistName}
                            onChange={(e) =>
                              setEditingstudylistName(e.target.value)
                            }
                            className="w-full rounded-md border-gray-300 p-2 text-black"
                          />
                        ) : (
                          <Button
                            key={studylist._id}
                            variant="ghost"
                            onClick={() =>
                              handlestudylistSelection(studylist._id)
                            }
                            className="w-full justify-start font-normal"
                          >
                            {studylist.studylistName}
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
                                  handledeleteStudylist(studylist._id)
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

            {isEditingstudylist && (
              <div className="edit-buttons flex justify-center gap-5">
                <Button variant="outline" onClick={confirmeditStudylist}>
                  Save
                </Button>
                <Button
                  variant="outline"
                  onClick={() => setIsEditingstudylist(false)}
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
                    className="w-full justify-start font-normal"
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
          selectedstudylist={selectedstudylist}
          setSelectedTopic={handleTopicSelection}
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
