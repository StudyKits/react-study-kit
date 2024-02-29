"use client";

import React from "react";

import { MDXProvider } from "@mdx-js/react";

import { Card, CardContent } from "@/components/ui/card";
import MDXSample from "@/mdx/sample.mdx";

export default function MDXSamplePage() {
  return (
    <MDXProvider>
      <div className="markdown-body p-8">
        <Card>
          <CardContent>
            <div className="p-2">
              <MDXSample />
            </div>
          </CardContent>
        </Card>
      </div>
    </MDXProvider>
  );
}
