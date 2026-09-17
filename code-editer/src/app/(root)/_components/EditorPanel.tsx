"use client";
import React, { useEffect, useState } from "react";
import { defineMonacoThemes, LANGUAGE_CONFIG } from "../_constants";
import useMounted from "@/app/hooks/useMounted";
import { useCodeEditorStore } from "@/app/store/useCodeEditorStore";
import {
  Edit3,
  RotateCcwIcon,
  Save,
  ShareIcon,
  TypeIcon,
  X,
} from "lucide-react";
import { motion } from "framer-motion";
import Image from "next/image";
import { Editor } from "@monaco-editor/react";
import { EditorPanelSkeleton } from "./EditorPanelSkeleton";
import ShareSnippetDialog from "./ShareSnippetDialog";
import { useRouter } from "next/navigation";

const EditorPanel: React.FC = () => {
  const router = useRouter();
  const [isShareDialogOpen, setIsShareDialogOpen] = useState(false);
  const {
    language,
    theme,
    fontSize,
    editor,
    setFontSize,
    setEditor,
    editingSnippet,
    clearEditingSnippet,
  } = useCodeEditorStore();

  const mounted = useMounted();

  useEffect(() => {
    if (!editor) return;

    if (editingSnippet) {
      if (editor.getValue() !== editingSnippet.code) {
        editor.setValue(editingSnippet.code);
      }

      return;
    }

    const savedCode = localStorage.getItem(`editor-code-${language}`);

    const defaultCode = LANGUAGE_CONFIG[language]?.defaultCode ?? "";

    const nextCode = savedCode !== null ? savedCode : defaultCode;

    if (editor.getValue() !== nextCode) {
      editor.setValue(nextCode);
    }
  }, [language, editor, editingSnippet]);

  useEffect(() => {
    const savedFontSize = localStorage.getItem("editor-font-size");
    if (savedFontSize) setFontSize(Number.parseInt(savedFontSize));
  }, [setFontSize]);

  const handleRefresh = () => {
    if (editingSnippet) {
      if (editor) editor.setValue(editingSnippet.code);
      return;
    }
    const defaultCode = LANGUAGE_CONFIG[language].defaultCode;
    if (editor) editor.setValue(defaultCode);
    localStorage.removeItem(`editor-code-${language}`);
  };

  const handleEditorChange = (value: string | undefined) => {
    if (value === undefined) return;

    if (editingSnippet) return;

    localStorage.setItem(`editor-code-${language}`, value);
  };

  const handleFontSizeChange = (newSize: number) => {
    const size = Math.min(Math.max(newSize, 12), 24);
    setFontSize(size);
    localStorage.setItem("editor-font-size", size.toString());
  };

  if (!mounted) return null;
  return (
    <div className="relative">
      <div className="relative bg-[#12121a]/90 backdrop-blur rounded-xl border border-white/5 p-3 sm:p-6">
        {/* Editing Banner */}
        {editingSnippet && (
          <div className="mb-4 px-4 py-3 rounded-xl bg-linear-to-r from-amber-500/15 via-orange-500/10 to-transparent border border-amber-500/30 flex items-center justify-between gap-3 text-xs sm:text-sm text-amber-300 shadow-md">
            <div className="flex items-center gap-2.5 font-medium truncate">
              <div className="p-1.5 rounded-lg bg-amber-500/20 text-amber-400 shrink-0">
                <Edit3 className="w-4 h-4" />
              </div>
              <span className="text-gray-400">Editing Snippet:</span>
              <strong className="text-white font-bold truncate">
                {editingSnippet.title}
              </strong>
            </div>
            <button
              onClick={() => {
                clearEditingSnippet();
                router.push("/code");
              }}
              className="px-3 py-1.5 bg-amber-500/20 hover:bg-amber-500/30 text-amber-200 rounded-lg text-xs font-semibold transition-all shrink-0 flex items-center gap-1.5 cursor-pointer border border-amber-500/30"
              title="Cancel editing mode"
            >
              <X className="w-3.5 h-3.5" />
              <span>Cancel Edit</span>
            </button>
          </div>
        )}

        {/* Header */}
        <div className="flex items-center justify-between gap-2 sm:gap-4 mb-3 sm:mb-4">
          <div className="flex items-center gap-2 sm:gap-3">
            <div className="flex items-center justify-center w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-[#1e1e2e] ring-1 ring-white/5 shrink-0">
              <Image
                src={"/" + language + ".png"}
                alt="Logo"
                width={24}
                height={24}
                className="w-4 h-4 sm:w-6 sm:h-6 object-contain"
              />
            </div>
            <div>
              <h2 className="text-xs sm:text-sm font-medium text-white">
                {editingSnippet ? "Editing Snippet Code" : "Code Editor"}
              </h2>
              <p className="text-[10px] sm:text-xs text-gray-500 hidden sm:block">
                {editingSnippet
                  ? "Update snippet code and save changes"
                  : "Write and execute your code"}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-1.5 sm:gap-3">
            {/* Font Size Slider */}
            <div
              title="Font Size"
              className="flex items-center gap-1.5 sm:gap-3 px-2 sm:px-3 py-1.5 sm:py-2 bg-[#1e1e2e] rounded-lg ring-1 ring-white/5"
            >
              <TypeIcon className="size-3.5 sm:size-4 text-gray-400 shrink-0" />
              <div className="flex items-center gap-1.5 sm:gap-3">
                <input
                  type="range"
                  min="12"
                  max="24"
                  value={fontSize}
                  onChange={(e) =>
                    handleFontSizeChange(Number.parseInt(e.target.value))
                  }
                  className="w-12 sm:w-20 h-1 bg-gray-600 rounded-lg cursor-pointer"
                />
                <span className="text-xs sm:text-sm font-medium text-gray-400 min-w-5 sm:min-w-8 text-center">
                  {fontSize}
                </span>
              </div>
            </div>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleRefresh}
              className="p-2 bg-[#1e1e2e] hover:bg-[#2a2a3a] rounded-lg ring-1 ring-white/5 transition-colors"
              aria-label="Reset code"
              title={editingSnippet ? "Reset to snippet code" : "Reset code"}
            >
              <RotateCcwIcon className="size-3.5 sm:size-4 text-gray-400" />
            </motion.button>

            {/* Share / Update Button */}
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setIsShareDialogOpen(true)}
              title={editingSnippet ? "Update Snippet" : "Share Snippet"}
              className={`inline-flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-4 py-1.5 sm:py-2 rounded-lg overflow-hidden opacity-90 hover:opacity-100 transition-opacity cursor-pointer ${
                editingSnippet
                  ? "bg-linear-to-r from-amber-600 via-orange-600 to-amber-500 shadow-md shadow-amber-600/20"
                  : "bg-linear-to-r from-blue-500 to-blue-600"
              }`}
            >
              {editingSnippet ? (
                <Save className="size-3.5 sm:size-4 text-white" />
              ) : (
                <ShareIcon className="size-3.5 sm:size-4 text-white" />
              )}
              <span className="text-xs sm:text-sm font-medium text-white hidden sm:inline">
                {editingSnippet ? "Update" : "Share"}
              </span>
            </motion.button>
          </div>
        </div>

        <div className="relative group rounded-xl overflow-hidden ring-1 ring-white/5 h-112.5 sm:h-150">
          {true && (
            <Editor
              key={language}
              height="100%"
              language={
                LANGUAGE_CONFIG[language]?.monacoLanguage ?? "javascript"
              }
              onChange={handleEditorChange}
              theme={theme}
              beforeMount={defineMonacoThemes}
              onMount={(editor) => setEditor(editor)}
              options={{
                minimap: { enabled: false },
                fontSize,
                automaticLayout: true,
                scrollBeyondLastLine: false,
                padding: { top: 16, bottom: 16 },
                renderWhitespace: "selection",
                fontFamily: '"Fira Code", "Cascadia Code", Consolas, monospace',
                fontLigatures: true,
                cursorBlinking: "smooth",
                smoothScrolling: true,
                contextmenu: true,
                renderLineHighlight: "all",
                lineHeight: 1.6,
                letterSpacing: 0.5,
                roundedSelection: true,
                scrollbar: {
                  verticalScrollbarSize: 8,
                  horizontalScrollbarSize: 8,
                },
              }}
            />
          )}

          {false && <EditorPanelSkeleton />}
        </div>
      </div>
      {isShareDialogOpen && (
        <ShareSnippetDialog
          open={isShareDialogOpen}
          onClose={() => setIsShareDialogOpen(false)}
        />
      )}
    </div>
  );
};

export default EditorPanel;
