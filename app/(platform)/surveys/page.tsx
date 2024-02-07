"use client";

import { Button } from "@/components/ui/button";
import { UploadButton, UploadFileResponse } from "@xixixao/uploadstuff/react";
import "@xixixao/uploadstuff/react/styles.css";
import { useMutation } from "convex/react";
import Image from "next/image";
import { useState } from "react";
import { api } from "../../../convex/_generated/api";

export default function SurveysPage() {
  const generateUploadUrl = useMutation(api.files.generateUploadUrl);
  const [imageA, setImageA] = useState("");
  const [imageB, setImageB] = useState("");

  return (
    <div className="mt-16">
      <h1 className="text-4xl font-bold mb-8">Create a Survey</h1>

      <p className="text-lg max-w-md mb-8">
        Create a survey so users can vote on a topic.
      </p>

      <form className="grid grid-cols-2 gap-8">
        <div>
          <h2>Test Image A</h2>
          {imageA && (
            <Image
              width="200"
              height="200"
              alt="Test Image A"
              src={`${process.env.NEXT_PUBLIC_CONVEX_URL}/api/storage/${imageA}`}
            />
          )}
          <UploadButton
            uploadUrl={generateUploadUrl}
            fileTypes={["image/*"]}
            onUploadComplete={async (uploaded: UploadFileResponse[]) => {
              setImageA((uploaded[0].response as any).storageId);
            }}
            onUploadError={(error: unknown) => {
              alert(`ERROR! ${error}`);
            }}
          />
        </div>
        <div>
          <h2>Test Image B</h2>
          {imageB && (
            <Image
              width="200"
              height="200"
              alt="Test Image A"
              src={`${process.env.NEXT_PUBLIC_CONVEX_URL}/api/storage/${imageA}`}
            />
          )}
          <UploadButton
            uploadUrl={generateUploadUrl}
            fileTypes={["image/*"]}
            onUploadComplete={async (uploaded: UploadFileResponse[]) => {
              setImageB((uploaded[0].response as any).storageId);
            }}
            onUploadError={(error: unknown) => {
              alert(`ERROR! ${error}`);
            }}
          />
        </div>

        <Button>Create Survey Test</Button>
      </form>
    </div>
  );
}
