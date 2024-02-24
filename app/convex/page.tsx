"use client";
import { useState } from "react";

import { useMutation, useQuery } from "convex/react";

import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { api } from "@/convex/_generated/api";

export default function ConvexPage() {
  const [newTaskInput, setNewTaskInput] = useState("");
  const createTask = useMutation(api.tasks.createTask);
  const readTasks = useQuery(api.tasks.get);
  const updateTask = useMutation(api.tasks.updateTask);
  const deleteTask = useMutation(api.tasks.deleteTask);

  const handleCreateTask = () => {
    createTask({ text: newTaskInput });
    setNewTaskInput("");
  };

  const handleRemoveTask = (id: any) => {
    deleteTask({ id: id });
  };

  const handleUpdateTask = (id: any, isCompleted: boolean) => {
    updateTask({ id: id, isCompleted: isCompleted });
  };

  return (
    <main className="flex flex-col p-24">
      <div className="mb-10 flex w-full max-w-sm items-center space-x-2">
        <Input
          type="string"
          placeholder="New Task"
          value={newTaskInput}
          onChange={(e) => setNewTaskInput(e.target.value)}
        />
        <Button type="submit" onClick={handleCreateTask}>
          Create Task
        </Button>
      </div>

      <div className="mb-10 flex flex-col">
        {readTasks?.map(({ _id, text, isCompleted }) => (
          <div key={_id} className="flex items-center space-x-5 p-2">
            <Checkbox
              id="terms"
              checked={isCompleted}
              onClick={() => handleUpdateTask(_id, !isCompleted)}
            />
            <label
              htmlFor="terms"
              className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
            >
              {text}
            </label>
            <Button
              variant={"destructive"}
              onClick={() => handleRemoveTask(_id)}
            >
              Remove
            </Button>
          </div>
        ))}
      </div>
    </main>
  );
}
