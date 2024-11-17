"use client";

import React, { createContext, useContext, useEffect, useReducer } from "react";

type TimerMode = "simple" | "pomodoro" | "countdown";

interface TimerState {
  time: number;
  isRunning: boolean;
  mode: TimerMode;
  pomodoroTime: number;
  countdownTime: number;
  isTimerVisible: boolean;
}

type TimerAction =
  | { type: "START_STOP" }
  | { type: "RESET" }
  | { type: "SET_MODE"; payload: TimerMode }
  | { type: "SET_COUNTDOWN_PRESET"; payload: number }
  | { type: "TICK" };

const initialState: TimerState = {
  time: 0,
  isRunning: false,
  mode: "simple",
  pomodoroTime: 25 * 60,
  countdownTime: 0,
  isTimerVisible: false,
};

function timerReducer(state: TimerState, action: TimerAction): TimerState {
  let newState: TimerState;
  switch (action.type) {
    case "START_STOP":
      newState = {
        ...state,
        isRunning: !state.isRunning,
        isTimerVisible: true,
        time:
          !state.isRunning && state.mode === "countdown" && state.time === 0
            ? state.countdownTime
            : state.time,
      };
      break;
    case "RESET":
      newState = {
        ...state,
        time: 0,
        isRunning: false,
        isTimerVisible: false,
      };
      break;
    case "SET_MODE":
      newState = {
        ...state,
        mode: action.payload,
        time: action.payload === "pomodoro" ? state.pomodoroTime : 0,
        isTimerVisible: true,
      };
      break;
    case "SET_COUNTDOWN_PRESET":
      newState = {
        ...state,
        mode: "countdown",
        countdownTime: action.payload * 60,
        time: action.payload * 60,
        isTimerVisible: true,
        isRunning: false,
      };
      break;
    case "TICK":
      if (state.mode === "pomodoro" && state.time >= state.pomodoroTime) {
        newState = { ...state, isRunning: false, time: 0 };
      } else if (state.mode === "countdown" && state.time <= 0) {
        newState = { ...state, isRunning: false, time: 0 };
      } else {
        newState = {
          ...state,
          time: state.mode === "countdown" ? state.time - 1 : state.time + 1,
        };
      }
      break;
    default:
      return state;
  }
  localStorage.setItem("timerState", JSON.stringify(newState));
  return newState;
}

const TimerContext = createContext<
  | {
      state: TimerState;
      dispatch: React.Dispatch<TimerAction>;
    }
  | undefined
>(undefined);

export function TimerProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(timerReducer, initialState, () => {
    if (typeof window !== "undefined") {
      const savedState = localStorage.getItem("timerState");
      return savedState ? JSON.parse(savedState) : initialState;
    }
    return initialState;
  });

  useEffect(() => {
    let interval: NodeJS.Timeout;

    if (state.isRunning) {
      interval = setInterval(() => {
        dispatch({ type: "TICK" });
      }, 1000);
    }

    return () => clearInterval(interval);
  }, [state.isRunning]);

  return (
    <TimerContext.Provider value={{ state, dispatch }}>
      {children}
    </TimerContext.Provider>
  );
}

export function useTimer() {
  const context = useContext(TimerContext);
  if (context === undefined) {
    throw new Error("useTimer must be used within a TimerProvider");
  }
  return context;
}
