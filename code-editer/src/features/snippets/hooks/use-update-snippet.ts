import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateSnippet } from "@/services/snippet-service";
import { snippetKeys } from "../query-keys";
import { toast } from "@/components/ui/toast";

export function useUpdateSnippet() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      snippetId,
      title,
      code,
    }: {
      snippetId: string;
      title?: string;
      code?: string;
    }) => updateSnippet(snippetId, { title, code }),
    onSuccess: (updatedSnippet) => {
      queryClient.invalidateQueries({
        queryKey: snippetKeys.lists(),
      });
      queryClient.invalidateQueries({
        queryKey: snippetKeys.detail(updatedSnippet.id),
      });

      toast.add({
        title: "Snippet Updated!",
        description: "Your code snippet has been updated successfully.",
        type: "success",
      });
    },
    onError: (error) => {
      toast.add({
        title: "Error",
        description:
          error instanceof Error ? error.message : "Failed to update snippet.",
        type: "error",
      });
    },
  });
}
