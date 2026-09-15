"use client";

import { useEffect } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import { useSnippet } from "@/features/snippets/hooks/use-snippet";
import { useCodeEditorStore } from "@/app/store/useCodeEditorStore";
import { toast } from "@/components/ui/toast";

export default function SnippetEditLoader() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const { data: session } = useSession();
  const editId = searchParams.get("edit");

  const { data: snippet, isLoading, isError } = useSnippet(editId || "");
  const { setEditingSnippet, clearEditingSnippet, editingSnippet } =
    useCodeEditorStore();

  useEffect(() => {
    if (!editId) {
      if (editingSnippet) {
        clearEditingSnippet();
      }
      return;
    }

    if (isLoading) return;

    if (isError || !snippet) {
      toast.add({
        title: "Error",
        description: "Could not load snippet for editing.",
        type: "error",
      });
      clearEditingSnippet();
      router.replace("/code");
      return;
    }

    if (session?.user && snippet.userId !== session.user.id) {
      toast.add({
        title: "Unauthorized",
        description: "You are not authorized to edit this snippet.",
        type: "error",
      });
      clearEditingSnippet();
      router.replace("/code");
      return;
    }

    if (snippet && snippet.id === editId) {
      if (editingSnippet?.id !== snippet.id) {
        setEditingSnippet({
          id: snippet.id,
          title: snippet.title,
          language: snippet.language,
          code: snippet.code,
        });
      }
    }
  }, [
    editId,
    snippet,
    isLoading,
    isError,
    session,
    setEditingSnippet,
    clearEditingSnippet,
    router,
    editingSnippet?.id,
  ]);

  return null;
}

