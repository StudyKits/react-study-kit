import {
  ChangeEvent,
  KeyboardEvent,
  KeyboardEventHandler,
  useEffect,
  useRef,
  useState,
} from "react";

import { useCountdown } from "usehooks-ts";

import { useToast } from "@/components/ui/use-toast";

import { ONE_MINUTE_IN_SEC, ONE_SECOND_IN_MS } from "../constants";

export type TimerTab = "countdown" | "pomodoro";

type CountdownStep = `${15 | 30 | 45 | 60}-min` | "custom";
type PomodoroStep =
  | `pomodoro-${1 | 2 | 3 | 4}`
  | `short-break-${1 | 2 | 3}`
  | "long-break";

const countdownPreset: Record<CountdownStep, number> = {
  "15-min": 15 * ONE_MINUTE_IN_SEC,
  "30-min": 30 * ONE_MINUTE_IN_SEC,
  "45-min": 45 * ONE_MINUTE_IN_SEC,
  "60-min": 60 * ONE_MINUTE_IN_SEC,
  custom: 0,
};

const POMODORO_TIME = 25 * ONE_MINUTE_IN_SEC;
const SHORT_BREAK_TIME = 5 * ONE_MINUTE_IN_SEC;
const LONG_BREAK_TIME = 30 * ONE_MINUTE_IN_SEC;

const pomodoroPreset: Record<PomodoroStep, number> = {
  "pomodoro-1": POMODORO_TIME,
  "short-break-1": SHORT_BREAK_TIME,
  "pomodoro-2": POMODORO_TIME,
  "short-break-2": SHORT_BREAK_TIME,
  "pomodoro-3": POMODORO_TIME,
  "short-break-3": SHORT_BREAK_TIME,
  "pomodoro-4": POMODORO_TIME,
  "long-break": LONG_BREAK_TIME,
};

const pomodoroStepTransitions: Record<PomodoroStep, PomodoroStep> = {
  "pomodoro-1": "short-break-1",
  "short-break-1": "pomodoro-2",
  "pomodoro-2": "short-break-2",
  "short-break-2": "pomodoro-3",
  "pomodoro-3": "short-break-3",
  "short-break-3": "pomodoro-4",
  "pomodoro-4": "long-break",
  "long-break": "pomodoro-1",
};

const convertTimeStringToSeconds = (time: string) => {
  const [minutes, seconds] = time.split(":").map(Number);
  return minutes * 60 + seconds;
};

const formatTime = (seconds: number) => {
  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = seconds % 60;
  const formattedMinutes = String(minutes).padStart(2, "0");
  const formattedSeconds = String(remainingSeconds).padStart(2, "0");
  return `${formattedMinutes}:${formattedSeconds}`;
};

export const usePomodoroTimer = () => {
  const { toast } = useToast();

  const audioRef = useRef<HTMLAudioElement | null>(null);

  const [timerTab, setTimerTab] = useState<TimerTab>("countdown");
  const [countdownStep, setCountdownStep] = useState<CountdownStep>("15-min");
  const [pomodoroStep, setPomodoroStep] = useState<PomodoroStep>("pomodoro-1");
  const [isTimerStarted, setIsTimerStarted] = useState(false);
  const [isEditingCountdown, setIsEditingCountdown] = useState(false);
  const [countdownEditValue, setCountdownEditValue] = useState("");

  const countdownEditTime = convertTimeStringToSeconds(countdownEditValue);

  const timerLength =
    timerTab === "countdown"
      ? countdownStep === "custom"
        ? countdownEditTime
        : countdownPreset[countdownStep]
      : pomodoroPreset[pomodoroStep];

  const [count, { resetCountdown, startCountdown, stopCountdown }] =
    useCountdown({
      countStart: timerLength,
      intervalMs: ONE_SECOND_IN_MS,
    });

  const timeDisplay = formatTime(count);

  const handleTabChange = (value: string) => {
    setTimerTab(value as TimerTab);
    setIsTimerStarted(false);
  };

  const handleCountdownPresetClick = (countdownStep: CountdownStep) => () => {
    setCountdownStep(countdownStep);
    setIsTimerStarted(false);
  };

  const handlePomodoroPresetClick = (pomodoroStep: PomodoroStep) => () => {
    setPomodoroStep(pomodoroStep);
    setIsTimerStarted(false);
  };

  const handleStartClick = () => {
    if (!isTimerStarted) {
      setIsTimerStarted(true);
      startCountdown();
    } else {
      setIsTimerStarted(false);
      stopCountdown();
    }
  };

  const handleResetClick = () => {
    setIsTimerStarted(false);
    resetCountdown();
  };

  const handleCountdownTimeDisplayClick = () => {
    if (timerTab === "countdown") {
      setCountdownEditValue(timeDisplay);
      setIsEditingCountdown(true);
      setIsTimerStarted(false);
      stopCountdown();
    }
  };

  const handleCountdownTimeDisplayBlur = () => {
    setCountdownStep("custom");
    setIsEditingCountdown(false);
    resetCountdown();
  };

  const handleCountdownTimeDisplayKeyDown = (
    event: KeyboardEvent<HTMLInputElement>,
  ) => {
    if (event.key === "Enter") {
      setCountdownStep("custom");
      setIsEditingCountdown(false);
      resetCountdown();
    }
  };

  const handleCountdownTimeDisplayChange = (
    e: ChangeEvent<HTMLInputElement>,
  ) => {
    let { value } = e.target;

    const sanitizedValue = value.replace(/[^\d:]/g, "");

    if (sanitizedValue.length > 2 && !sanitizedValue.includes(":")) {
      value = sanitizedValue.slice(0, 2) + ":" + sanitizedValue.slice(2);
    } else {
      value = sanitizedValue;
    }

    setCountdownEditValue(value.substring(0, 5));
  };

  useEffect(() => {
    if (count === 0) {
      audioRef.current?.play().catch(console.error);

      if (timerTab === "countdown") {
        toast({
          title: "Countdown Complete!",
          description:
            "Your countdown has finished! Take a moment to wrap up or prepare for what's next.",
        });
        setIsTimerStarted(false);
        resetCountdown();
      } else if (timerTab === "pomodoro") {
        setPomodoroStep((pomodoroStep) => {
          const prevStep = pomodoroStep;
          const nextStep = pomodoroStepTransitions[pomodoroStep];

          switch (prevStep) {
            case "long-break":
              toast({
                title: "Long Break Finished!",
                description:
                  "Feeling refreshed? Let's dive back into productivity. Click on the timer in the sidebar to begin your next Pomodoro!",
              });
              break;
            default:
            case "pomodoro-1":
            case "pomodoro-2":
            case "pomodoro-3":
            case "pomodoro-4":
              if (nextStep === "long-break") {
                toast({
                  title: "Pomodoro Complete!",
                  description:
                    "Great job! Time to take a 5-minute break and recharge.",
                });
              } else {
                toast({
                  title: "Pomodoro Complete!",
                  description:
                    "Great job! Time to take a 30-minute break and recharge.",
                });
              }
              break;
            case "short-break-1":
            case "short-break-2":
            case "short-break-3":
              toast({
                title: "Break's Over!",
                description:
                  "Ready for another round of focused work? Click on the timer in the sidebar to begin your next Pomodoro!",
              });
          }

          return nextStep;
        });
      }
    }
    /* eslint-disable-next-line react-hooks/exhaustive-deps -- There's currently a bug within the
     * `useCountdown` hook where `resetCountdown()` and `startCountdown()` are recreated every time
     * we call either `startCountdown()` or `resetCountdown()`, so we can't add either into the
     * dependency array. */
  }, [count, timerTab, toast]);

  useEffect(() => {
    resetCountdown();

    // Timer should start immediately once the Pomodoro timer transitions from "pomodoro" to
    // "*-break".
    if (
      timerTab === "pomodoro" &&
      isTimerStarted &&
      !pomodoroStep.includes("pomodoro")
    ) {
      startCountdown();
      return;
    }

    setIsTimerStarted(false);
    /* eslint-disable-next-line react-hooks/exhaustive-deps -- There's currently a bug within the
     * `useCountdown` hook where `resetCountdown()` and `startCountdown()` are recreated every time
     * we call either `startCountdown()` or `resetCountdown()`, so we can't add either into the
     * dependency array. */
  }, [countdownStep, pomodoroStep, timerTab]);

  useEffect(() => {
    return () => {
      stopCountdown();
    };
  }, [stopCountdown]);

  useEffect(() => {
    audioRef.current = new Audio("timer-finish.wav");
    audioRef.current.volume = 0.75;
  }, []);

  return {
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
  } as const;
};
