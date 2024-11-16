import { useState } from "react";

import { useSandpackConsole } from "@codesandbox/sandpack-react";
import { Console } from "console-feed";
import { CircleSlash2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";

type Methods =
  | "all"
  | "log"
  | "debug"
  | "info"
  | "warn"
  | "error"
  | "table"
  | "clear"
  | "time"
  | "timeEnd"
  | "count"
  | "assert";

interface ConsoleFeedProps {}

const excludedErrorMessages = [
  "cdn.tailwindcss.com should not be used in production. To use Tailwind CSS in production, install it as a PostCSS plugin or use the Tailwind CLI: https://tailwindcss.com/docs/installation",
  "Download the React DevTools for a better development experience: https://reactjs.org/link/react-devtools",
];

const ConsoleFeed: React.FC<ConsoleFeedProps> = () => {
  const { logs, reset } = useSandpackConsole({ resetOnPreviewRestart: true });
  const [searchKeyword, setSearchKeyword] = useState<string>("");
  const [filterType, setFilterType] = useState<Methods>("all");

  console.log(logs);

  // Filter out logs that contain any of the excluded error messages
  const filteredLogs = logs.filter((log: any) =>
    log.data.every(
      (entry: any) =>
        typeof entry !== "string" || !excludedErrorMessages.includes(entry),
    ),
  );

  return (
    <Card className="flex h-full flex-col rounded-none">
      <div className="flex items-center gap-2 p-1">
        <Tooltip>
          <TooltipTrigger asChild>
            <Button variant="ghost" size="xs" onClick={reset}>
              <CircleSlash2 size={"15"} />
            </Button>
          </TooltipTrigger>
          <TooltipContent>Clear all logs</TooltipContent>
        </Tooltip>
        <Input
          placeholder="Filter"
          className="flex-auto"
          onChange={(e) => setSearchKeyword(e.target.value)}
        />
        <Select
          onValueChange={(value: string) => setFilterType(value as Methods)}
        >
          <SelectTrigger>
            <SelectValue placeholder="Log levels" className="w-auto" />
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              <SelectItem value="all">All</SelectItem>
              <SelectItem value="info">Info</SelectItem>
              <SelectItem value="warn">Warnings</SelectItem>
              <SelectItem value="error">Errors</SelectItem>
            </SelectGroup>
          </SelectContent>
        </Select>
      </div>
      <div className="h-full overflow-auto border-primary p-2">
        <Console
          filter={filterType !== "all" ? [filterType] : undefined}
          searchKeywords={searchKeyword}
          logs={filteredLogs as any}
          variant="dark"
        />
      </div>
      <div>Bottom</div>
    </Card>
  );
};

export default ConsoleFeed;
