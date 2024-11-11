"use client";

import { useEffect, useState } from "react";

import { Clock, Pause, Play, Timer as TimerIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

type TimerMode = "simple" | "pomodoro";

export function AppTimer() {
  const [time, setTime] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [mode, setMode] = useState<TimerMode>("simple");
  const [pomodoroTime, setPomodoroTime] = useState(25 * 60); // 25 minutes

  useEffect(() => {
    let interval: NodeJS.Timeout;

    if (isRunning) {
      interval = setInterval(() => {
        setTime((prevTime) => {
          if (mode === "pomodoro" && prevTime >= pomodoroTime) {
            setIsRunning(false);
            return 0;
          }
          return prevTime + 1;
        });
      }, 1000);
    }

    return () => clearInterval(interval);
  }, [isRunning, mode, pomodoroTime]);

  const handleStartStop = () => {
    setIsRunning(!isRunning);
  };

  const handleReset = () => {
    setTime(0);
    setIsRunning(false);
  };

  const formatTime = (seconds: number) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes.toString().padStart(2, "0")}:${remainingSeconds.toString().padStart(2, "0")}`;
  };

  return (
    <div className="flex items-center space-x-2">
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" size="icon" className="relative">
            {mode === "simple" ? (
              <Clock className="h-4 w-4" />
            ) : (
              <TimerIcon className="h-4 w-4" />
            )}
            {isRunning && (
              <span className="absolute right-0 top-0 h-2 w-2 rounded-full bg-green-500" />
            )}
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          <DropdownMenuItem onClick={() => setMode("simple")}>
            Simple Timer
          </DropdownMenuItem>
          <DropdownMenuItem
            onClick={() => {
              setMode("pomodoro");
              setTime(0);
            }}
          >
            Pomodoro Timer (25min)
          </DropdownMenuItem>
          <DropdownMenuItem onClick={handleReset}>Reset Timer</DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
      <div className="text-sm font-medium tabular-nums">
        {formatTime(mode === "pomodoro" ? pomodoroTime - time : time)}
      </div>
      <Button
        variant="ghost"
        size="icon"
        onClick={handleStartStop}
        aria-label={isRunning ? "Pause timer" : "Start timer"}
      >
        {isRunning ? (
          <Pause className="h-4 w-4" />
        ) : (
          <Play className="h-4 w-4" />
        )}
      </Button>
    </div>
  );
}
