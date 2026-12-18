import { useQuery } from "@tanstack/react-query";
import { apiFetch } from "../api/client";

export function useFollows() {
  return useQuery({
    queryKey: ["follows"],
    queryFn: async ({ signal }): Promise<string[]> => {
      const res = await apiFetch("/users/me/follows", { signal });
      return res.json();
    },
  });
}
