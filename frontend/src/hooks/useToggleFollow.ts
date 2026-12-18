import { useMutation, useQueryClient } from "@tanstack/react-query";
import { apiFetch } from "../api/client";

export function useToggleFollow() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (userId: string): Promise<string[]> => {
      const res = await apiFetch(`/users/${userId}/follow`, {
        method: "POST",
      });
      return res.json();
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["follows"] }),
  });
}
