"use client";

import { useEffect, useState } from "react";

import { Clock, Pause, Play, X } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

import { useTimer } from "./AppTimerContext";

export function AppTimer() {
  const { state, dispatch } = useTimer();
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  useEffect(() => {
    if (isClient && !state.isRunning && state.completed) {
      toast.dismiss("timer-completed");
      toast.success(`Your ${state.mode} timer has finished!`, {
        description: "Time to take a break or start a new session.",
        duration: 5000,
        id: "timer-completed",
      });
    }
  }, [isClient, state.isRunning, state.completed, state.mode]);

  const handleStartStop = () => {
    dispatch({ type: "START_STOP" });
  };

  const handleReset = () => {
    dispatch({ type: "RESET" });
  };

  const handleDismissCompleted = () => {
    dispatch({ type: "DISMISS_COMPLETED" });
  };

  const formatTime = (seconds: number) => {
    const minutes = Math.floor(Math.abs(seconds) / 60);
    const remainingSeconds = Math.abs(seconds) % 60;
    return `${minutes.toString().padStart(2, "0")}:${remainingSeconds.toString().padStart(2, "0")}`;
  };

  const setCountdownPreset = (minutes: number) => {
    dispatch({ type: "SET_COUNTDOWN_PRESET", payload: minutes });
  };

  return (
    <div className="flex items-center space-x-2">
      <div className="flex w-[150px] items-center space-x-2">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon" className="relative">
              <Clock className="h-4 w-4" />
              {isClient && state.isRunning && (
                <span className="absolute right-0 top-0 h-2 w-2 rounded-full bg-green-500" />
              )}
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem
              onClick={() => dispatch({ type: "SET_MODE", payload: "simple" })}
            >
              Simple Timer
            </DropdownMenuItem>
            <DropdownMenuItem
              onClick={() =>
                dispatch({ type: "SET_MODE", payload: "pomodoro" })
              }
            >
              Pomodoro Timer (25min)
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => setCountdownPreset(5)}>
              5 min Countdown
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => setCountdownPreset(10)}>
              10 min Countdown
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => setCountdownPreset(15)}>
              15 min Countdown
            </DropdownMenuItem>
            <DropdownMenuItem onClick={handleReset}>
              Reset Timer
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
        {isClient &&
          (state.isTimerVisible || state.isRunning || state.completed) && (
            <>
              <div className="text-sm font-medium tabular-nums">
                {formatTime(
                  state.mode === "pomodoro"
                    ? state.pomodoroTime - state.time
                    : state.time,
                )}
              </div>
              {state.completed ? (
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={handleDismissCompleted}
                  aria-label="Dismiss completed timer"
                >
                  <X className="h-4 w-4" />
                </Button>
              ) : (
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={handleStartStop}
                  aria-label={state.isRunning ? "Pause timer" : "Start timer"}
                >
                  {state.isRunning ? (
                    <Pause className="h-4 w-4" />
                  ) : (
                    <Play className="h-4 w-4" />
                  )}
                </Button>
              )}
            </>
          )}
      </div>
    </div>
  );
}
