import { useEffect, useState } from "react";

import { Card } from "@/components/ui/card";
import Whiteboard from "@/components/Whiteboard";

import Loading from "../Loading";

interface WhiteboardProps {}

export default function WhiteboardPanel({}: WhiteboardProps) {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setTimeout(() => {
      setLoading(false);
    }, 500);
  }, []);

  return (
    <Card className="flex h-full items-center justify-center rounded-lg">
      {loading ? <Loading title="whiteboard" /> : <Whiteboard />}
    </Card>
  );
}
