import { Card } from "@/components/ui/card";
import Whiteboard from "@/components/Whiteboard";

interface WhiteboardProps {}

export default function WhiteboardPanel({}: WhiteboardProps) {
  return (
    <Card className="flex size-full items-center justify-center rounded-lg">
      <Whiteboard />
    </Card>
  );
}
