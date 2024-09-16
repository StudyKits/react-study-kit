"use client";

import React, { useEffect, useRef, useState } from "react";

import {
  ChevronLeft,
  ChevronRight,
  Clock,
  RotateCcw,
  Shuffle,
  Star,
  Trophy,
  Zap,
} from "lucide-react";
import Confetti from "react-confetti";
import { DndProvider, useDrag, useDrop } from "react-dnd";
import { HTML5Backend } from "react-dnd-html5-backend";
import { useWindowSize } from "react-use";
import { Toaster, toast } from "sonner";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface CodePiece {
  id: number;
  code: string;
}

interface Puzzle {
  id: number;
  title: string;
  description: string;
  code: string[];
  completed: boolean;
  time: number;
  bestTime: number | null;
}

interface CodeBlockProps {
  piece: CodePiece;
  index: number;
  moveCodePiece: (dragIndex: number, hoverIndex: number) => void;
}

const CodeBlock: React.FC<CodeBlockProps> = ({
  piece,
  index,
  moveCodePiece,
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const [{ isDragging }, drag] = useDrag({
    type: "CODE_PIECE",
    item: { index },
    collect: (monitor) => ({
      isDragging: monitor.isDragging(),
    }),
  });

  const [, drop] = useDrop({
    accept: "CODE_PIECE",
    hover(item: { index: number }) {
      if (item.index !== index) {
        moveCodePiece(item.index, index);
        item.index = index;
      }
    },
  });

  drag(drop(ref));

  return (
    <div
      ref={ref}
      className={`rounded mb-2 cursor-move bg-secondary p-2 text-secondary-foreground ${
        isDragging ? "opacity-50" : ""
      } transition-all duration-200 hover:shadow-md`}
    >
      <pre className="overflow-x-auto text-sm md:text-base">
        <code>{piece.code}</code>
      </pre>
    </div>
  );
};

const initialPuzzles: Record<string, Puzzle[]> = {
  junior: [
    {
      id: 1,
      title: "Simple Welcome Component",
      description:
        "Create a basic React component that displays a welcome message.",
      code: [
        "import React from 'react';",
        "function Welcome() {",
        "  return (",
        "    <div>",
        "      <h1>Welcome to React!</h1>",
        "    </div>",
        "  );",
        "}",
        "export default Welcome;",
      ],
      completed: false,
      time: 0,
      bestTime: null,
    },
    {
      id: 2,
      title: "Button Click Counter",
      description:
        "Create a component with a button that counts the number of clicks.",
      code: [
        "import React, { useState } from 'react';",
        "function ClickCounter() {",
        "  const [count, setCount] = useState(0);",
        "  return (",
        "    <div>",
        "      <p>Clicks: {count}</p>",
        "      <button onClick={() => setCount(count + 1)}>",
        "        Click me",
        "      </button>",
        "    </div>",
        "  );",
        "}",
        "export default ClickCounter;",
      ],
      completed: false,
      time: 0,
      bestTime: null,
    },
  ],
  mid: [
    {
      id: 1,
      title: "Todo List",
      description:
        "Create a simple todo list component with add and remove functionality.",
      code: [
        "import React, { useState } from 'react';",
        "function TodoList() {",
        "  const [todos, setTodos] = useState([]);",
        "  const [input, setInput] = useState('');",
        "  const addTodo = () => {",
        "    if (input) {",
        "      setTodos([...todos, input]);",
        "      setInput('');",
        "    }",
        "  };",
        "  const removeTodo = (index) => {",
        "    setTodos(todos.filter((_, i) => i !== index));",
        "  };",
        "  return (",
        "    <div>",
        "      <input",
        "        value={input}",
        "        onChange={(e) => setInput(e.target.value)}",
        "      />",
        "      <button onClick={addTodo}>Add Todo</button>",
        "      <ul>",
        "        {todos.map((todo, index) => (",
        "          <li key={index}>",
        "            {todo}",
        "            <button onClick={() => removeTodo(index)}>Remove</button>",
        "          </li>",
        "        ))}",
        "      </ul>",
        "    </div>",
        "  );",
        "}",
        "export default TodoList;",
      ],
      completed: false,
      time: 0,
      bestTime: null,
    },
    {
      id: 2,
      title: "Fetch and Display Data",
      description:
        "Create a component that fetches data from an API and displays it.",
      code: [
        "import React, { useState, useEffect } from 'react';",
        "function DataFetcher() {",
        "  const [data, setData] = useState(null);",
        "  const [loading, setLoading] = useState(true);",
        "  useEffect(() => {",
        "    fetch('https://api.example.com/data')",
        "      .then(response => response.json())",
        "      .then(data => {",
        "        setData(data);",
        "        setLoading(false);",
        "      });",
        "  }, []);",
        "  if (loading) return <div>Loading...</div>;",
        "  return (",
        "    <div>",
        "      <h1>Data:</h1>",
        "      <pre>{JSON.stringify(data, null, 2)}</pre>",
        "    </div>",
        "  );",
        "}",
        "export default DataFetcher;",
      ],
      completed: false,
      time: 0,
      bestTime: null,
    },
  ],
  senior: [
    {
      id: 1,
      title: "Custom Hook for API Calls",
      description:
        "Create a custom hook for making API calls with loading and error states.",
      code: [
        "import { useState, useEffect } from 'react';",
        "function useFetch(url) {",
        "  const [data, setData] = useState(null);",
        "  const [loading, setLoading] = useState(true);",
        "  const [error, setError] = useState(null);",
        "  useEffect(() => {",
        "    async function fetchData() {",
        "      try {",
        "        const response = await fetch(url);",
        "        const json = await response.json();",
        "        setData(json);",
        "      } catch (error) {",
        "        setError(error);",
        "      } finally {",
        "        setLoading(false);",
        "      }",
        "    }",
        "    fetchData();",
        "  }, [url]);",
        "  return { data, loading, error };",
        "}",
        "export default useFetch;",
      ],
      completed: false,
      time: 0,
      bestTime: null,
    },
    {
      id: 2,
      title: "Context API with Reducer",
      description:
        "Implement a theme switcher using Context API and useReducer.",
      code: [
        "import React, { createContext, useContext, useReducer } from 'react';",
        "const ThemeContext = createContext();",
        "const themeReducer = (state, action) => {",
        "  switch (action.type) {",
        "    case 'TOGGLE_THEME':",
        "      return state === 'light' ? 'dark' : 'light';",
        "    default:",
        "      return state;",
        "  }",
        "};",
        "export const ThemeProvider = ({ children }) => {",
        "  const [theme, dispatch] = useReducer(themeReducer, 'light');",
        "  return (",
        "    <ThemeContext.Provider value={{ theme, dispatch }}>",
        "      {children}",
        "    </ThemeContext.Provider>",
        "  );",
        "};",
        "export const useTheme = () => useContext(ThemeContext);",
        "function ThemeSwitcher() {",
        "  const { theme, dispatch } = useTheme();",
        "  return (",
        "    <button onClick={() => dispatch({ type: 'TOGGLE_THEME' })}>",
        "      Switch to {theme === 'light' ? 'dark' : 'light'} theme",
        "    </button>",
        "  );",
        "}",
        "export default ThemeSwitcher;",
      ],
      completed: false,
      time: 0,
      bestTime: null,
    },
  ],
};

export default function ReactPuzzlePro() {
  const [level, setLevel] = useState<"junior" | "mid" | "senior">("junior");
  const [puzzles, setPuzzles] = useState(initialPuzzles);
  const [currentPuzzleIndex, setCurrentPuzzleIndex] = useState(0);
  const [codePieces, setCodePieces] = useState<CodePiece[]>([]);
  const [isStarted, setIsStarted] = useState(false);
  const [attempts, setAttempts] = useState(3);
  const [showConfetti, setShowConfetti] = useState(false);
  const [streak, setStreak] = useState(0);
  const [score, setScore] = useState(0);
  const { width, height } = useWindowSize();

  const currentPuzzle = puzzles[level][currentPuzzleIndex];

  useEffect(() => {
    const shuffledPuzzles = [...puzzles[level]].sort(() => Math.random() - 0.5);
    setPuzzles((prevPuzzles) => ({
      ...prevPuzzles,
      [level]: shuffledPuzzles,
    }));
    setCurrentPuzzleIndex(0);
    setIsStarted(false);
    setAttempts(3);
    resetTimer();
  }, [level]);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isStarted && !currentPuzzle.completed) {
      interval = setInterval(() => {
        setPuzzles((prevPuzzles) => ({
          ...prevPuzzles,
          [level]: prevPuzzles[level].map((puzzle, index) =>
            index === currentPuzzleIndex
              ? { ...puzzle, time: puzzle.time + 1 }
              : puzzle,
          ),
        }));
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isStarted, currentPuzzleIndex, level, currentPuzzle.completed]);

  const moveCodePiece = (dragIndex: number, hoverIndex: number) => {
    const draggedPiece = codePieces[dragIndex];
    const newCodePieces = [...codePieces];
    newCodePieces.splice(dragIndex, 1);
    newCodePieces.splice(hoverIndex, 0, draggedPiece);
    setCodePieces(newCodePieces);
  };

  const checkSolution = () => {
    const isCorrect = codePieces.every(
      (piece, index) => piece.code === currentPuzzle.code[index],
    );
    if (isCorrect) {
      const timeBonus = Math.max(0, 300 - currentPuzzle.time) * 10;
      const attemptsBonus = attempts * 500;
      const levelMultiplier = level === "junior" ? 1 : level === "mid" ? 2 : 3;
      const newScore =
        score + (1000 + timeBonus + attemptsBonus) * levelMultiplier;

      toast.success("Congratulations! Your solution is correct!");
      setPuzzles((prevPuzzles) => ({
        ...prevPuzzles,
        [level]: prevPuzzles[level].map((puzzle, index) =>
          index === currentPuzzleIndex
            ? {
                ...puzzle,
                completed: true,
                bestTime:
                  puzzle.bestTime === null
                    ? puzzle.time
                    : Math.min(puzzle.time, puzzle.bestTime),
              }
            : puzzle,
        ),
      }));
      setIsStarted(false);
      setShowConfetti(true);
      setTimeout(() => setShowConfetti(false), 5000);
      setStreak((prevStreak) => prevStreak + 1);
      setScore(newScore);

      if (streak + 1 === 3) {
        toast.success("You're on fire! 3 puzzles solved in a row!", {
          icon: <Zap className="h-5 w-5 text-yellow-400" />,
        });
      }
    } else {
      toast.error(
        `Oops! That's not quite right. ${attempts - 1} attempts left.`,
      );
      setAttempts((prevAttempts) => prevAttempts - 1);
      setStreak(0);
      if (attempts === 1) {
        setIsStarted(false);
        setAttempts(3);
      }
    }
  };

  const handleLevelChange = (newLevel: "junior" | "mid" | "senior") => {
    setLevel(newLevel);
  };

  const resetPuzzle = () => {
    setCodePieces(
      currentPuzzle.code
        .map((code, index) => ({ id: index, code }))
        .sort(() => Math.random() - 0.5),
    );
    setAttempts(3);
  };

  const startPuzzle = () => {
    resetPuzzle();
    setIsStarted(true);
    resetTimer();
  };

  const resetTimer = () => {
    setPuzzles((prevPuzzles) => ({
      ...prevPuzzles,
      [level]: prevPuzzles[level].map((puzzle, index) =>
        index === currentPuzzleIndex ? { ...puzzle, time: 0 } : puzzle,
      ),
    }));
  };

  const formatTime = (seconds: number) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes}:${remainingSeconds.toString().padStart(2, "0")}`;
  };

  const navigatePuzzle = (direction: "prev" | "next") => {
    const newIndex =
      direction === "prev"
        ? (currentPuzzleIndex - 1 + puzzles[level].length) %
          puzzles[level].length
        : (currentPuzzleIndex + 1) % puzzles[level].length;
    setCurrentPuzzleIndex(newIndex);
    setIsStarted(false);
    setAttempts(3);
    resetTimer();
  };

  const shuffleCodePieces = () => {
    setCodePieces((prevPieces) =>
      [...prevPieces].sort(() => Math.random() - 0.5),
    );
  };

  const progress =
    (puzzles[level].filter((puzzle) => puzzle.completed).length /
      puzzles[level].length) *
    100;

  return (
    <DndProvider backend={HTML5Backend}>
      <div className="flex h-full items-center justify-center bg-background p-4">
        <Card className="mx-auto flex size-full max-w-4xl flex-col bg-gradient-to-br from-primary/10 to-secondary/10 shadow-lg md:h-full">
          <CardHeader className="bg-primary/20 py-4">
            <CardTitle className="flex flex-col items-center justify-between gap-4 text-xl font-bold text-primary md:flex-row md:text-2xl">
              <span>ReactPuzzle Pro</span>
              <div className="flex items-center space-x-4">
                <div className="flex items-center">
                  <Trophy className="mr-1 h-5 w-5 text-yellow-400" />
                  <span>{score}</span>
                </div>
                <div className="flex items-center">
                  <Zap className="mr-1 h-5 w-5 text-orange-400" />
                  <span>{streak}</span>
                </div>
              </div>
            </CardTitle>
          </CardHeader>
          <CardContent className="flex flex-grow flex-col overflow-hidden p-4">
            <div className="mb-4 flex flex-col items-center justify-between gap-4 sm:flex-row">
              <Select onValueChange={handleLevelChange} value={level}>
                <SelectTrigger className="w-full bg-secondary text-secondary-foreground sm:w-[180px]">
                  <SelectValue placeholder="Select difficulty" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="junior">Junior</SelectItem>
                  <SelectItem value="mid">Mid-level</SelectItem>
                  <SelectItem value="senior">Senior</SelectItem>
                </SelectContent>
              </Select>
              <div className="flex items-center space-x-2">
                <div className="flex items-center text-lg font-semibold text-primary">
                  <Clock className="mr-2" />
                  {formatTime(currentPuzzle.time)}
                </div>
                <Button onClick={resetTimer} size="icon" variant="outline">
                  <RotateCcw className="h-4 w-4" />
                </Button>
              </div>
            </div>
            <Progress value={progress} className="mb-4" />
            <div className="mb-4 flex items-center justify-between">
              <Button
                onClick={() => navigatePuzzle("prev")}
                variant="outline"
                size="icon"
              >
                <ChevronLeft className="h-4 w-4" />
              </Button>
              <h2 className="text-lg font-bold text-primary md:text-xl">
                {currentPuzzle.title}
              </h2>
              <Button
                onClick={() => navigatePuzzle("next")}
                variant="outline"
                size="icon"
              >
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
            <p className="mb-4 text-sm text-muted-foreground md:text-base">
              {currentPuzzle.description}
            </p>
            {currentPuzzle.completed && (
              <p className="mb-4 flex items-center text-green-600">
                <Star className="mr-2 h-5 w-5 text-yellow-400" />
                Best Time: {formatTime(currentPuzzle.bestTime!)}
              </p>
            )}
            {!isStarted ? (
              <Button
                onClick={startPuzzle}
                className="mb-4 w-full bg-primary text-primary-foreground hover:bg-primary/90"
              >
                {currentPuzzle.completed ? "Retry Puzzle" : "Start Puzzle"}
              </Button>
            ) : (
              <div className="flex flex-grow flex-col overflow-hidden">
                <div className="mb-2 flex items-center justify-between">
                  <p className="text-sm text-muted-foreground md:text-base">
                    Drag and drop the code pieces:
                  </p>
                  <Button
                    onClick={shuffleCodePieces}
                    size="sm"
                    variant="outline"
                  >
                    <Shuffle className="mr-2 h-4 w-4" />
                    Shuffle
                  </Button>
                </div>
                <div className="flex-grow overflow-y-auto">
                  {codePieces.map((piece, index) => (
                    <CodeBlock
                      key={piece.id}
                      piece={piece}
                      index={index}
                      moveCodePiece={moveCodePiece}
                    />
                  ))}
                </div>
              </div>
            )}
          </CardContent>
          <CardFooter className="bg-primary/20 p-4">
            {isStarted && (
              <Button
                onClick={checkSolution}
                className="w-full bg-secondary text-secondary-foreground hover:bg-secondary/90"
              >
                Check Solution ({attempts} attempts left)
              </Button>
            )}
          </CardFooter>
        </Card>
      </div>
      <Toaster />
      {showConfetti && (
        <Confetti width={width} height={height} recycle={false} />
      )}
    </DndProvider>
  );
}
