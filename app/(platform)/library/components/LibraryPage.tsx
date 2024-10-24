"use client";

import { useEffect, useState } from "react";

import { Code, List, MoreHorizontal } from "lucide-react";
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
import { topics } from "@/content/topics/topics";
import { TopicHandle } from "@/lib/types";
import { cn, topicRoutingMap } from "@/lib/utils";

import ChallengesWithData from "../components/ChallengesWithData";

export default function LibraryPage() {
  const router = useRouter();
  const { topic } = useParams<{ topic: TopicHandle }>();

  const [selectedTopic, setSelectedTopic] = useState(
    topicRoutingMap[topic] || "all",
  );

  const [playlists, setPlaylists] = useState<string[]>([]);
  const [newPlaylistName, setNewPlaylistName] = useState<string>("");
  const [isInputVisible, setIsInputVisible] = useState<boolean>(false);
  const [isDeleteConfirmVisible, setIsDeleteConfirmVisible] =
    useState<boolean>(false);
  const [playlistToDelete, setPlaylistToDelete] = useState<number | null>(null);

  const [isEditingPlaylist, setIsEditingPlaylist] = useState<boolean>(false);
  const [editingPlaylistIndex, setEditingPlaylistIndex] = useState<
    number | null
  >(null);
  const [editingPlaylistName, setEditingPlaylistName] = useState<string>("");

  function handleTopicSelection(topic: string) {
    setSelectedTopic(topic);
    updateURLParams(topic);
  }

  function updateURLParams(topic: string) {
    const newPath = topic !== "all" ? `/library/${topic}` : "/library";
    router.push(newPath);
  }

  function handleAddPlaylist() {
    if (newPlaylistName.trim() === "") {
      alert("Enter playlist name.");
      return;
    }
    setPlaylists([...playlists, newPlaylistName]);
    setNewPlaylistName("");
    setIsInputVisible(false);
  }

  function handleDeletePlaylist(index: number) {
    setPlaylistToDelete(index);
    setIsDeleteConfirmVisible(true);
  }

  function confirmDeletePlaylist() {
    if (playlistToDelete !== null) {
      const updatedPlaylists = playlists.filter(
        (_, i) => i !== playlistToDelete,
      );
      setPlaylists(updatedPlaylists);
    }
    setIsDeleteConfirmVisible(false);
    setPlaylistToDelete(null);
  }

  function handleEditPlaylist(index: number, name: string) {
    setEditingPlaylistIndex(index);
    setEditingPlaylistName(name);
    setIsEditingPlaylist(true);
  }

  function confirmEditPlaylist() {
    if (editingPlaylistIndex !== null) {
      const updatedPlaylists = [...playlists];
      updatedPlaylists[editingPlaylistIndex] = editingPlaylistName;
      setPlaylists(updatedPlaylists);
      setIsEditingPlaylist(false);
      setEditingPlaylistIndex(null);
      setEditingPlaylistName("");
    }
  }

  return (
    <div className="flex size-full flex-col gap-4 p-2 md:flex-row md:p-4">
      {/* Select Menu for Topics and Playlists on Mobile */}
      <div className="w-full md:w-1/4">
        <Select
          onValueChange={(value) => handleTopicSelection(value)}
          defaultValue={selectedTopic}
        >
          <SelectTrigger className="mb-2 mt-2 w-full md:hidden">
            <SelectValue placeholder="Select Topic or Playlist" />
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
            <SelectItem value="playlists" disabled>
              Your Playlists (Coming soon)
            </SelectItem>
            <SelectItem value="community" disabled>
              Community Playlists (Coming soon)
            </SelectItem>
          </SelectContent>
        </Select>

        {/* Desktop View - Topics and Playlists Panel */}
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

            {/* Playlists Section */}
            <div className="py-2">
              <h2 className="relative px-4 text-lg font-semibold tracking-tight">
                Your Playlists
              </h2>
              <div className="space-y-1 p-2">
                <Button
                  variant="ghost"
                  onClick={() => setIsInputVisible(!isInputVisible)} // 입력창 토글
                  className="w-full justify-start"
                >
                  + Add Playlist
                </Button>

                {isInputVisible && (
                  <div className="mt-2 flex items-center">
                    <input
                      type="text"
                      value={newPlaylistName}
                      onChange={(e) => setNewPlaylistName(e.target.value)}
                      placeholder="New playlist name"
                      className="w-full rounded-md border-gray-300 p-2 text-black"
                    />
                    <Button
                      variant="ghost"
                      onClick={handleAddPlaylist}
                      className="ml-2"
                    >
                      Add
                    </Button>
                  </div>
                )}

                {playlists.map((playlist, index) => (
                  <div key={index} className="flex items-center">
                    {isEditingPlaylist && editingPlaylistIndex === index ? (
                      // 이름 수정 중일 때 input 창 표시
                      <input
                        type="text"
                        value={editingPlaylistName}
                        onChange={(e) => setEditingPlaylistName(e.target.value)}
                        className="w-full rounded-md border-gray-300 p-2 text-black"
                      />
                    ) : (
                      <Button
                        variant="ghost"
                        className="w-full justify-start font-normal"
                      >
                        <List size={20} />
                        {playlist}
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
                            onClick={() => handleDeletePlaylist(index)}
                            className="cursor-pointer"
                          >
                            Delete
                          </DropdownMenuItem>
                          <DropdownMenuItem
                            onClick={() => handleEditPlaylist(index, playlist)} // 이름 변경 시작
                            className="cursor-pointer"
                          >
                            Change playlist name
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {isEditingPlaylist && (
              <div className="edit-buttons flex justify-center gap-5">
                <Button variant="outline" onClick={confirmEditPlaylist}>
                  Save
                </Button>
                <Button
                  variant="outline"
                  onClick={() => setIsEditingPlaylist(false)}
                >
                  Cancel
                </Button>
              </div>
            )}

            {/* Community Playlists Section */}
            <div className="py-2">
              <h2 className="relative px-4 text-lg font-semibold tracking-tight">
                Community Playlists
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
          setSelectedTopic={handleTopicSelection}
        />
      </CustomPanel>

      {isDeleteConfirmVisible && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50">
          <div className="rounded-md bg-white p-4 text-black shadow">
            <h2 className="text-lg font-semibold">Delete Confirmation</h2>
            <p>Are you sure you want to delete this playlist?</p>
            <div className="mt-4 flex justify-end">
              <Button
                variant="outline"
                onClick={confirmDeletePlaylist}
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
