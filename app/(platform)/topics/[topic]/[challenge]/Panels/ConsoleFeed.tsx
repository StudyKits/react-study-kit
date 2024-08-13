import { useState } from "react";

import { useSandpackConsole } from "@codesandbox/sandpack-react";
import { Console } from "console-feed";
import { Trash2Icon } from "lucide-react";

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

const tailwindCdnLog =
  "cdn.tailwindcss.com should not be used in production. To use Tailwind CSS in production, install it as a PostCSS plugin or use the Tailwind CLI: https://tailwindcss.com/docs/installation";

const ConsoleFeed: React.FC<ConsoleFeedProps> = () => {
  const { logs, reset } = useSandpackConsole({ resetOnPreviewRestart: true });
  const [searchKeyword, setSearchKeyword] = useState<string>("");
  const [filterType, setFilterType] = useState<Methods>("all");

  // Filter out the tailwindCdnLog
  const filteredLogs = logs.filter(
    (log: any) =>
      !log.data.some(
        (entry: any) =>
          typeof entry === "string" && entry.includes(tailwindCdnLog),
      ),
  );

  return (
    <Card className="flex h-full flex-col">
      <div className="flex items-center gap-2 border border-b-secondary">
        <Tooltip>
          <TooltipTrigger asChild>
            <Button variant="ghost" size="xs" onClick={reset}>
              <Trash2Icon size={"20"} />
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
            <SelectValue placeholder="Log levels" />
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
      <div className="h-full overflow-auto">
        <Console
          filter={filterType !== "all" ? [filterType] : undefined}
          searchKeywords={searchKeyword}
          logs={filteredLogs as any}
          variant="dark"
        />
      </div>
    </Card>
  );
};

export default ConsoleFeed;
