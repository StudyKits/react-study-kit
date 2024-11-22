import { useCallback, useEffect, useState } from "react";

import { SignInButton } from "@clerk/nextjs";
import { useConvexAuth, useMutation, useQuery } from "convex/react";
import { Lock } from "lucide-react";
import { useParams } from "next/navigation";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { api } from "@/convex/_generated/api";
import { TopicHandle } from "@/lib/types";
import { debounce } from "@/lib/utils";

import TextEditor from "../TextEditor";

interface NotesProps {}

export default function Notes({}: NotesProps) {
  const { topic, challengeHandle } = useParams<{
    topic: TopicHandle;
    challengeHandle: string;
  }>();
  const { isAuthenticated } = useConvexAuth();

  const createNote = useMutation(api.notes.createNote);
  const getNotes = useQuery(
    api.notes.get,
    isAuthenticated ? undefined : "skip",
  );
  const updateNote = useMutation(api.notes.updateNote);
  const [userNote, setUserNote] = useState("");

  useEffect(() => {
    if (getNotes && getNotes.length > 0) {
      setUserNote(getNotes[0].text);
    }
  }, [getNotes, createNote]);

  const handleCreateorUpdateNote = (value: string) => {
    if (getNotes && getNotes.length > 0) {
      updateNote({ id: getNotes[0]._id, text: value });
    } else {
      createNote({ text: value, challengeName: challengeHandle });
    }
  };

  // eslint-disable-next-line react-hooks/exhaustive-deps
  const debouncedHandleCreateorUpdateNote = useCallback(
    debounce(handleCreateorUpdateNote, 3000),
    [handleCreateorUpdateNote],
  );

  return (
    <Card className="flex size-full items-center justify-center rounded-none border-none bg-card">
      {isAuthenticated ? (
        <TextEditor
          content={userNote}
          onChange={debouncedHandleCreateorUpdateNote}
        />
      ) : (
        <div className="flex items-center gap-2">
          <Lock />
          Please
          <SignInButton mode="modal">
            <Button
              variant={"ghost"}
              className="p-0 text-sm font-bold text-primary"
            >
              log in
            </Button>
          </SignInButton>
          to view your saved notes
        </div>
      )}
    </Card>
  );
}
