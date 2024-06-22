import React from "react";

import { type TimerTab, usePomodoroTimer } from "@/lib/hooks/usePomodoroTimer";

import { Button } from "./ui/button";
import { Card, CardContent } from "./ui/card";
import { Input } from "./ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";

export default function PomodoroTimer(
  props: ReturnType<typeof usePomodoroTimer>,
) {
  const {
    countdownEditValue,
    countdownStep,
    handleCountdownPresetClick,
    handleCountdownTimeDisplayBlur,
    handleCountdownTimeDisplayChange,
    handleCountdownTimeDisplayClick,
    handleCountdownTimeDisplayKeyDown,
    handlePomodoroPresetClick,
    handleResetClick,
    handleStartClick,
    handleTabChange,
    isEditingCountdown,
    isTimerStarted,
    pomodoroStep,
    timeDisplay,
    timerTab,
  } = props;

  return (
    <Tabs onValueChange={handleTabChange} value={timerTab}>
      <TabsList>
        <TabsTrigger value={"countdown" as TimerTab}>Countdown</TabsTrigger>
        <TabsTrigger value={"pomodoro" as TimerTab}>Pomodoro</TabsTrigger>
      </TabsList>
      <TabsContent value="countdown">
        <Card>
          <CardContent className="px-5 py-4">
            <div className="flex flex-col items-center space-y-4">
              <div className="flex justify-center space-x-2">
                <Button
                  onClick={handleCountdownPresetClick("15-min")}
                  variant={countdownStep === "15-min" ? "secondary" : "ghost"}
                >
                  15 min
                </Button>
                <Button
                  onClick={handleCountdownPresetClick("30-min")}
                  variant={countdownStep === "30-min" ? "secondary" : "ghost"}
                >
                  30 min
                </Button>
                <Button
                  onClick={handleCountdownPresetClick("45-min")}
                  variant={countdownStep === "45-min" ? "secondary" : "ghost"}
                >
                  45 min
                </Button>
                <Button
                  onClick={handleCountdownPresetClick("60-min")}
                  variant={countdownStep === "60-min" ? "secondary" : "ghost"}
                >
                  60 min
                </Button>
              </div>
              <div
                className="flex h-16 w-44 items-center justify-center"
                onClick={handleCountdownTimeDisplayClick}
              >
                {isEditingCountdown ? (
                  <Input
                    autoFocus
                    className="h-auto w-full border-0 px-0 py-0 text-center text-6xl font-semibold"
                    maxLength={5}
                    onBlur={handleCountdownTimeDisplayBlur}
                    onChange={handleCountdownTimeDisplayChange}
                    onKeyDown={handleCountdownTimeDisplayKeyDown}
                    type="text"
                    value={countdownEditValue}
                  />
                ) : (
                  <span className="text-6xl font-semibold">{timeDisplay}</span>
                )}
              </div>
              <div className="space-x-2">
                <Button
                  onClick={handleStartClick}
                  variant={isTimerStarted ? "secondary" : "ghost"}
                >
                  {!isTimerStarted ? "Start" : "Pause"}
                </Button>
                <Button onClick={handleResetClick} variant="ghost">
                  Reset
                </Button>
                <Button
                  onClick={handleCountdownTimeDisplayClick}
                  variant="ghost"
                >
                  Edit
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </TabsContent>
      <TabsContent value="pomodoro">
        <Card>
          <CardContent className="px-5 py-4">
            <div className="flex flex-col items-center space-y-4">
              <div className="flex justify-center space-x-2">
                <Button
                  onClick={handlePomodoroPresetClick("pomodoro-1")}
                  variant={
                    pomodoroStep.includes("pomodoro") ? "secondary" : "ghost"
                  }
                >
                  Pomodoro
                </Button>
                <Button
                  onClick={handlePomodoroPresetClick("short-break-1")}
                  variant={
                    pomodoroStep.includes("short") ? "secondary" : "ghost"
                  }
                >
                  Short Break
                </Button>
                <Button
                  onClick={handlePomodoroPresetClick("long-break")}
                  variant={
                    pomodoroStep === "long-break" ? "secondary" : "ghost"
                  }
                >
                  Long Break
                </Button>
              </div>
              <div className="flex h-16 w-44 items-center justify-center">
                <span className="text-6xl font-semibold">{timeDisplay}</span>
              </div>
              <div className="space-x-2">
                <Button
                  onClick={handleStartClick}
                  variant={isTimerStarted ? "secondary" : "ghost"}
                >
                  {!isTimerStarted ? "Start" : "Pause"}
                </Button>
                <Button onClick={handleResetClick} variant="ghost">
                  Reset
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </TabsContent>
    </Tabs>
  );
}
