import { Card } from "@/components/ui/card";
import Whiteboard from "@/components/Whiteboard";

interface WhiteboardProps {
  header?: boolean;
}

export default function WhiteboardPanel({ header }: WhiteboardProps) {
  return (
    <Card className="flex size-full flex-col rounded-none border-none bg-card">
      {header && (
        <div className="flex h-[42px] items-center space-x-2 border-b-2 px-4 py-2 text-sm">
          Whiteboard
        </div>
      )}
      <Whiteboard />
    </Card>
  );
}
