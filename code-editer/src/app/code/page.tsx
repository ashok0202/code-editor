import React, { Suspense } from "react";
import EditorPanel from "../(root)/_components/EditorPanel";
import Header from "../(root)/_components/Header";
import OutputPanel from "../(root)/_components/OutputPanel";
import ResizableEditorLayout from "../(root)/_components/ResizableEditorLayout";
import SnippetEditLoader from "./_components/SnippetEditLoader";

export const metadata = {
  title: "CodeRecall | Interactive Code Editor & Playground",
  description:
    "Interactive online code editor with real-time multi-language cloud compilation.",
};

export default function CodePage() {
  return (
    <div className="min-h-screen bg-[#070B14] text-white">
      <div className="max-w-[1800px] mx-auto p-4">
        <Suspense fallback={null}>
          <SnippetEditLoader />
        </Suspense>
        <Header />
        <ResizableEditorLayout
          editor={<EditorPanel />}
          output={<OutputPanel />}
        />
      </div>
    </div>
  );
}

