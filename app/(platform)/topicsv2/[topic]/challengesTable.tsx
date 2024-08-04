"use client";

import * as React from "react";

import { CheckBadgeIcon } from "@heroicons/react/24/outline";
import {
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getSortedRowModel,
  useReactTable,
  type ColumnDef,
  type ColumnFiltersState,
  type SortingState,
  type VisibilityState,
} from "@tanstack/react-table";
import { useQuery } from "convex/react";
import { MoreHorizontal } from "lucide-react";
import { useParams, useRouter } from "next/navigation";

import SVGIcon from "@/components/SVGIcon";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { topics } from "@/content/topics/topics";
import { api } from "@/convex/_generated/api";
import { Challenge as OriginalChallenge, TopicHandle } from "@/lib/types";
import { cn, topicFormattedNameMap, topicRoutingMap } from "@/lib/utils";

// Extend the existing Challenge type locally
type Challenge = OriginalChallenge & {
  isCompleted?: boolean;
};

export const columns: ColumnDef<Challenge>[] = [
  {
    accessorKey: "isCompletedBadge",
    enableHiding: false,
    header: "",
    cell: ({ row }) => (
      <div className="flex justify-center align-middle">
        {row.original.isCompleted ? (
          <CheckBadgeIcon height={24} width={24} className="text-primary" />
        ) : null}
      </div>
    ),
  },
  {
    accessorKey: "isCompleted",
    header: "Status",
    id: "status",
    cell: ({ row }) => (
      <div className="capitalize">
        {row.original.isCompleted ? "Completed" : "Incomplete"}
      </div>
    ),
  },
  {
    accessorKey: "topic",
    header: "Topic",
    cell: ({ row }) => {
      const topic = row.getValue("topic") as string;
      return <div>{topicFormattedNameMap[topic]}</div>;
    },
  },
  {
    accessorKey: "title",
    header: "Title",
    cell: ({ row }) => (
      <div className="capitalize">{row.getValue("title")}</div>
    ),
  },
  {
    accessorKey: "description",
    header: "Description",
    cell: ({ row }) => (
      <div className="capitalize">{row.getValue("description")}</div>
    ),
  },
  {
    accessorKey: "difficulty",
    header: "Difficulty",
    cell: ({ row }) => (
      <div className="capitalize">{row.getValue("difficulty")}</div>
    ),
  },
  {
    id: "actions",
    enableHiding: false,
    cell: ({ row }) => {
      const challenge = row.original;
      const challengeLink = `/topicsv2/${challenge.topic}/${challenge.handle}`;
      return (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="h-8 w-8 p-0">
              <span className="sr-only">Open menu</span>
              <MoreHorizontal className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuLabel>Actions</DropdownMenuLabel>
            <DropdownMenuItem
              className="cursor-pointer"
              onClick={(e) => {
                e.stopPropagation(); // Prevent row click event
                navigator.clipboard.writeText(challengeLink);
              }}
            >
              Copy challenge link
            </DropdownMenuItem>
            <DropdownMenuSeparator />
          </DropdownMenuContent>
        </DropdownMenu>
      );
    },
  },
];

export default function ChallengesTable({ data }: { data: Challenge[] }) {
  const { topic, challenge } = useParams<{
    topic: TopicHandle;
    challenge: string;
  }>();
  const router = useRouter();
  const [sorting, setSorting] = React.useState<SortingState>([]);
  const [columnFilters, setColumnFilters] = React.useState<ColumnFiltersState>(
    [],
  );
  const [selectedTopic, setSelectedTopic] = React.useState(
    topicRoutingMap[topic],
  );
  const [columnVisibility, setColumnVisibility] =
    React.useState<VisibilityState>({});
  const [rowSelection, setRowSelection] = React.useState({});
  const topicsMetadata = useQuery(api.challenges.getTopicsMetadata);

  const table = useReactTable({
    data,
    columns,
    onSortingChange: setSorting,
    onColumnFiltersChange: setColumnFilters,
    getCoreRowModel: getCoreRowModel(),
    // getPaginationRowModel: getPaginationRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    onRowSelectionChange: setRowSelection,
    state: {
      sorting,
      columnFilters,
      columnVisibility,
      rowSelection,
    },
  });

  function topicSelection(topic: string) {
    // Update url without refresh and convert url to lowercase lettering
    const newPath = `/topicsv2/${topic.toLowerCase()}`;
    window.history.replaceState(null, "null", newPath);
    if (topic) {
      setSelectedTopic(topic);
    }
    table.getColumn("topic")?.setFilterValue(topic.toLowerCase());
  }

  function resetFilters() {
    setSorting([]);
    setColumnFilters([]);
    setSelectedTopic("");
    table.getColumn("title")?.setFilterValue("");
    table.getColumn("topic")?.setFilterValue("");
  }

  React.useEffect(() => {
    table.getColumn("topic")?.setFilterValue(topic.toLowerCase());
  }, [table, topic]);

  return (
    <div className="h-full w-full">
      <div className="mb-4 flex w-full justify-center sm:mx-0 sm:justify-between">
        <Input
          placeholder="Search by challenge title..."
          value={(table.getColumn("title")?.getFilterValue() as string) ?? ""}
          onChange={(event) =>
            table.getColumn("title")?.setFilterValue(event.target.value)
          }
          className="max-w-sm"
        />
        <Button onClick={resetFilters} className="flex">
          Reset Filters
        </Button>
        <div className="lg:flex lg:w-full lg:items-start lg:gap-2 lg:px-6">
          {/* Desktop view */}
          <div className="hidden w-full lg:flex">
            <div className="flex flex-wrap gap-2">
              {topics.map((topic) => (
                <Button
                  key={topic.name}
                  variant="ghost"
                  className={cn(
                    "flex items-center gap-1 rounded-md px-4 py-2 transition-colors duration-300",
                    selectedTopic === topic.handle && "bg-primary text-white",
                  )}
                  onClick={() => topicSelection(topic.handle)}
                  aria-label={`Select ${topic.name}`}
                >
                  <SVGIcon name={topic.name} size={20} />
                  <div className="ml-1 text-xs">{topic.name}</div>
                </Button>
              ))}
            </div>
          </div>

          {/* Mobile view */}
          <div className="w-full px-6 pt-2 lg:hidden">
            <div className="mb-3 text-xl font-semibold">Select Topic</div>
            <Select value={selectedTopic} onValueChange={topicSelection}>
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Select a topic" />
              </SelectTrigger>
              <SelectContent>
                <SelectGroup>
                  <SelectLabel>Topics</SelectLabel>
                  {topics.map((topic) => (
                    <SelectItem key={topic.handle} value={topic.handle}>
                      {topic.name}
                    </SelectItem>
                  ))}
                </SelectGroup>
              </SelectContent>
            </Select>
          </div>
        </div>
        {/* <div className="hidden text-xs sm:flex sm:items-center">
          {topicsMetadata &&
            `${topicsMetadata[data[0].topic].challengesCount} ${data[0].topic} challenges`}
        </div> */}
      </div>

      <div className="mx-6 overflow-x-auto rounded-md border sm:mx-0">
        <Table>
          <TableHeader>
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow key={headerGroup.id}>
                {headerGroup.headers.map((header) => {
                  return (
                    <TableHead key={header.id}>
                      {header.isPlaceholder
                        ? null
                        : flexRender(
                            header.column.columnDef.header,
                            header.getContext(),
                          )}
                    </TableHead>
                  );
                })}
              </TableRow>
            ))}
          </TableHeader>
          <TableBody>
            {table.getRowModel().rows?.length ? (
              table.getRowModel().rows.map((row) => (
                <TableRow
                  key={row.id}
                  data-state={row.getIsSelected() && "selected"}
                  onClick={() =>
                    router.push(
                      `/topicsv2/${row.original.topic}/${row.original.handle}`,
                    )
                  }
                  className="cursor-pointer"
                >
                  {row.getVisibleCells().map((cell) => (
                    <TableCell key={cell.id}>
                      {flexRender(
                        cell.column.columnDef.cell,
                        cell.getContext(),
                      )}
                    </TableCell>
                  ))}
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell
                  colSpan={columns.length}
                  className="h-24 text-center"
                >
                  No results.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
