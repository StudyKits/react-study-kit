import {
  Code2,
  Eye,
  FileText,
  FolderTree,
  Lightbulb,
  ListTodo,
  Pencil,
  Save,
  StickyNote,
  Terminal,
  TestTube2,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { TabContentType } from "@/lib/types";

interface AddTabPanelProps {
  containerWidth: number;
  onAddTab: (contentType: TabContentType) => void;
}

export function AddTabPanel({ containerWidth, onAddTab }: AddTabPanelProps) {
  return (
    <Card className="flex size-full flex-col overflow-auto rounded-none border-none bg-card">
      <CardHeader>
        <CardTitle>Add a new tab</CardTitle>
      </CardHeader>
      <CardContent>
        {containerWidth < 400 ? (
          <div className="w-full space-y-2">
            <Button
              variant="outline"
              className="w-full justify-start"
              onClick={() => onAddTab("editor")}
            >
              <Code2 className="mr-2 size-4" />
              Editor
            </Button>
            <Button
              variant="outline"
              className="w-full justify-start"
              onClick={() => onAddTab("preview")}
            >
              <Eye className="mr-2 size-4" />
              Preview
            </Button>
            <Button
              variant="outline"
              className="w-full justify-start"
              onClick={() => onAddTab("console")}
            >
              <Terminal className="mr-2 size-4" />
              Console
            </Button>
            <Button
              variant="outline"
              className="w-full justify-start"
              onClick={() => onAddTab("whiteboard")}
            >
              <Pencil className="mr-2 size-4" />
              Whiteboard
            </Button>
            <Button
              variant="outline"
              className="w-full justify-start"
              onClick={() => onAddTab("description")}
            >
              <FileText className="mr-2 size-4" />
              Description
            </Button>
            <Button
              variant="outline"
              className="w-full justify-start"
              onClick={() => onAddTab("solutions")}
            >
              <Lightbulb className="mr-2 size-4" />
              Solutions
            </Button>
            <Button
              variant="outline"
              className="w-full justify-start"
              onClick={() => onAddTab("notes")}
            >
              <StickyNote className="mr-2 size-4" />
              Notes
            </Button>
            <Button
              variant="outline"
              className="w-full justify-start"
              onClick={() => onAddTab("challenges")}
            >
              <ListTodo className="mr-2 size-4" />
              Challenges
            </Button>
            <Button
              variant="outline"
              className="w-full justify-start"
              onClick={() => onAddTab("file-explorer")}
            >
              <FolderTree className="mr-2 size-4" />
              File Explorer
            </Button>
            <Button
              variant="outline"
              className="w-full justify-start"
              onClick={() => onAddTab("saved-code")}
            >
              <Save className="mr-2 size-4" />
              Saved Code
            </Button>
            <Button
              variant="outline"
              className="w-full justify-start"
              onClick={() => onAddTab("tests")}
            >
              <TestTube2 className="mr-2 size-4" />
              Tests
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
            <Button
              variant="outline"
              className="flex gap-2 p-4"
              onClick={() => onAddTab("editor")}
            >
              <Code2 className="size-4" />
              Editor
            </Button>
            <Button
              variant="outline"
              className="flex gap-2 p-4"
              onClick={() => onAddTab("preview")}
            >
              <Eye className="size-4" />
              Preview
            </Button>
            <Button
              variant="outline"
              className="flex gap-2 p-4"
              onClick={() => onAddTab("console")}
            >
              <Terminal className="size-4" />
              Console
            </Button>
            <Button
              variant="outline"
              className="flex gap-2 p-4"
              onClick={() => onAddTab("whiteboard")}
            >
              <Pencil className="size-4" />
              Whiteboard
            </Button>
            <Button
              variant="outline"
              className="flex gap-2 p-4"
              onClick={() => onAddTab("description")}
            >
              <FileText className="size-4" />
              Description
            </Button>
            <Button
              variant="outline"
              className="flex gap-2 p-4"
              onClick={() => onAddTab("solutions")}
            >
              <Lightbulb className="size-4" />
              Solutions
            </Button>
            <Button
              variant="outline"
              className="flex gap-2 p-4"
              onClick={() => onAddTab("notes")}
            >
              <StickyNote className="size-4" />
              Notes
            </Button>
            <Button
              variant="outline"
              className="flex gap-2 p-4"
              onClick={() => onAddTab("challenges")}
            >
              <ListTodo className="size-4" />
              Challenges
            </Button>
            <Button
              variant="outline"
              className="flex gap-2 p-4"
              onClick={() => onAddTab("file-explorer")}
            >
              <FolderTree className="size-4" />
              File Explorer
            </Button>
            <Button
              variant="outline"
              className="flex gap-2 p-4"
              onClick={() => onAddTab("saved-code")}
            >
              <Save className="size-4" />
              Saved Code
            </Button>
            <Button
              variant="outline"
              className="flex gap-2 p-4"
              onClick={() => onAddTab("tests")}
            >
              <TestTube2 className="size-4" />
              Tests
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
