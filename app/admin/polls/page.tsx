"use client";

import { useState } from "react";

import { useUser } from "@clerk/nextjs";
import { useMutation, useQuery } from "convex/react";
import { Code, Edit, Trash2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import { api } from "../../../convex/_generated/api";
import { Id } from "../../../convex/_generated/dataModel";

export default function AdminPollsPage() {
  const { user } = useUser();
  const polls =
    useQuery(api.polls.getAllPolls, { userId: user?.id || "" }) || [];
  const createPoll = useMutation(api.polls.createPoll);
  const deletePoll = useMutation(api.polls.deletePoll);
  const editPoll = useMutation(api.polls.editPoll);

  const [newPoll, setNewPoll] = useState({
    question: "",
    options: ["", ""],
    startAt: "",
    endAt: "",
  });

  const [editingPoll, setEditingPoll] = useState<null | {
    id: Id<"polls">;
    question: string;
    options: string[];
    startAt: string;
    endAt: string;
  }>(null);

  const [embedCode, setEmbedCode] = useState<string | null>(null);

  const handleCreatePoll = async () => {
    await createPoll({
      question: newPoll.question,
      options: newPoll.options.filter((option) => option.trim() !== ""),
      startAt: new Date(newPoll.startAt).getTime(),
      endAt: new Date(newPoll.endAt).getTime(),
    });
    setNewPoll({ question: "", options: ["", ""], startAt: "", endAt: "" });
  };

  const handleDeletePoll = async (id: Id<"polls">) => {
    if (window.confirm("Are you sure you want to delete this poll?")) {
      await deletePoll({ id });
    }
  };

  const handleEditPoll = async () => {
    if (editingPoll) {
      await editPoll({
        id: editingPoll.id,
        question: editingPoll.question,
        options: editingPoll.options.filter((option) => option.trim() !== ""),
        startAt: new Date(editingPoll.startAt).getTime(),
        endAt: new Date(editingPoll.endAt).getTime(),
      });
      setEditingPoll(null);
    }
  };

  const generateEmbedCode = (pollId: Id<"polls">) => {
    const embedCode = `<iframe src="${window.location.origin}/embed/polls/${pollId}" width="100%" height="400" frameborder="0"></iframe>`;
    setEmbedCode(embedCode);
  };

  return (
    <div className="container mx-auto py-8">
      <h1 className="mb-8 text-3xl font-bold">Admin: Manage Polls</h1>
      {user && (
        <p className="mb-4">
          Logged in as: {user.primaryEmailAddress?.emailAddress}
        </p>
      )}

      <Card className="mb-8">
        <CardHeader>
          <CardTitle>Create New Poll</CardTitle>
          <CardDescription>Add a new poll to the system</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div>
              <Label htmlFor="question">Question</Label>
              <Input
                id="question"
                value={newPoll.question}
                onChange={(e) =>
                  setNewPoll((prev) => ({ ...prev, question: e.target.value }))
                }
                placeholder="Enter poll question"
              />
            </div>
            {newPoll.options.map((option, index) => (
              <div key={index}>
                <Label htmlFor={`option-${index}`}>Option {index + 1}</Label>
                <Input
                  id={`option-${index}`}
                  value={option}
                  onChange={(e) =>
                    setNewPoll((prev) => ({
                      ...prev,
                      options: prev.options.map((o, i) =>
                        i === index ? e.target.value : o,
                      ),
                    }))
                  }
                  placeholder={`Enter option ${index + 1}`}
                />
              </div>
            ))}
            <Button
              onClick={() =>
                setNewPoll((prev) => ({
                  ...prev,
                  options: [...prev.options, ""],
                }))
              }
            >
              Add Option
            </Button>
            <div>
              <Label htmlFor="startAt">Start Date</Label>
              <Input
                id="startAt"
                type="datetime-local"
                value={newPoll.startAt}
                onChange={(e) =>
                  setNewPoll((prev) => ({ ...prev, startAt: e.target.value }))
                }
              />
            </div>
            <div>
              <Label htmlFor="endAt">End Date</Label>
              <Input
                id="endAt"
                type="datetime-local"
                value={newPoll.endAt}
                onChange={(e) =>
                  setNewPoll((prev) => ({ ...prev, endAt: e.target.value }))
                }
              />
            </div>
          </div>
        </CardContent>
        <CardFooter>
          <Button onClick={handleCreatePoll}>Create Poll</Button>
        </CardFooter>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>All Polls</CardTitle>
          <CardDescription>Manage existing polls</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Question</TableHead>
                <TableHead>Options</TableHead>
                <TableHead>Start Date</TableHead>
                <TableHead>End Date</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {polls.map((poll) => (
                <TableRow key={poll._id}>
                  <TableCell>{poll.question}</TableCell>
                  <TableCell>{poll.options.join(", ")}</TableCell>
                  <TableCell>
                    {new Date(poll.startAt).toLocaleString()}
                  </TableCell>
                  <TableCell>{new Date(poll.endAt).toLocaleString()}</TableCell>
                  <TableCell>
                    {poll.isScheduled
                      ? "Scheduled"
                      : poll.isActive
                        ? "Active"
                        : "Expired"}
                  </TableCell>
                  <TableCell>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => handleDeletePoll(poll._id)}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() =>
                        setEditingPoll({
                          id: poll._id,
                          question: poll.question,
                          options: poll.options,
                          startAt: new Date(poll.startAt)
                            .toISOString()
                            .slice(0, 16),
                          endAt: new Date(poll.endAt)
                            .toISOString()
                            .slice(0, 16),
                        })
                      }
                    >
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => generateEmbedCode(poll._id)}
                    >
                      <Code className="h-4 w-4" />
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <Dialog
        open={editingPoll !== null}
        onOpenChange={(open) => !open && setEditingPoll(null)}
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Edit Poll</DialogTitle>
            <DialogDescription>Make changes to the poll</DialogDescription>
          </DialogHeader>
          {editingPoll && (
            <div className="space-y-4">
              <div>
                <Label htmlFor="edit-question">Question</Label>
                <Input
                  id="edit-question"
                  value={editingPoll.question}
                  onChange={(e) =>
                    setEditingPoll((prev) =>
                      prev ? { ...prev, question: e.target.value } : null,
                    )
                  }
                />
              </div>
              {editingPoll.options.map((option, index) => (
                <div key={index}>
                  <Label htmlFor={`edit-option-${index}`}>
                    Option {index + 1}
                  </Label>
                  <Input
                    id={`edit-option-${index}`}
                    value={option}
                    onChange={(e) =>
                      setEditingPoll((prev) =>
                        prev
                          ? {
                              ...prev,
                              options: prev.options.map((o, i) =>
                                i === index ? e.target.value : o,
                              ),
                            }
                          : null,
                      )
                    }
                  />
                </div>
              ))}
              <Button
                onClick={() =>
                  setEditingPoll((prev) =>
                    prev ? { ...prev, options: [...prev.options, ""] } : null,
                  )
                }
              >
                Add Option
              </Button>
              <div>
                <Label htmlFor="edit-startAt">Start Date</Label>
                <Input
                  id="edit-startAt"
                  type="datetime-local"
                  value={editingPoll.startAt}
                  onChange={(e) =>
                    setEditingPoll((prev) =>
                      prev ? { ...prev, startAt: e.target.value } : null,
                    )
                  }
                />
              </div>
              <div>
                <Label htmlFor="edit-endAt">End Date</Label>
                <Input
                  id="edit-endAt"
                  type="datetime-local"
                  value={editingPoll.endAt}
                  onChange={(e) =>
                    setEditingPoll((prev) =>
                      prev ? { ...prev, endAt: e.target.value } : null,
                    )
                  }
                />
              </div>
            </div>
          )}
          <DialogFooter>
            <Button onClick={handleEditPoll}>Save Changes</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog
        open={embedCode !== null}
        onOpenChange={(open) => !open && setEmbedCode(null)}
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Embed Code</DialogTitle>
            <DialogDescription>
              Copy this code to embed the poll on your website
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <Input value={embedCode || ""} readOnly />
            <Button
              onClick={() => {
                navigator.clipboard.writeText(embedCode || "");
                alert("Embed code copied to clipboard!");
              }}
            >
              Copy to Clipboard
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
