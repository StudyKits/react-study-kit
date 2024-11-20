"use client";

import { Download } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";

interface DownloadButtonProps {
  content: string;
  filename: string;
}

export default function DownloadButton({
  content,
  filename,
}: DownloadButtonProps) {
  const handleDownload = () => {
    const element = document.createElement("a");
    const file = new Blob([content], { type: "text/markdown" });
    element.href = URL.createObjectURL(file);
    element.download = filename;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);

    toast.message("Cheat Sheet Downloaded", {
      description: `${filename} has been downloaded successfully.`,
    });
  };

  return (
    <Button onClick={handleDownload} className="inline-flex items-center">
      <Download className="mr-2 h-4 w-4" />
      Download Cheat Sheet
    </Button>
  );
}
