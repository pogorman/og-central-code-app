import { useState, useCallback } from "react";

interface UseEntityMutationResult<TArgs extends unknown[]> {
  execute: (...args: TArgs) => Promise<void>;
  isLoading: boolean;
  error: string | null;
}

export function useEntityMutation<TArgs extends unknown[]>(
  mutationFn: (...args: TArgs) => Promise<unknown>,
  onSuccess?: () => void
): UseEntityMutationResult<TArgs> {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const execute = useCallback(
    async (...args: TArgs) => {
      setIsLoading(true);
      setError(null);
      try {
        await mutationFn(...args);
        onSuccess?.();
      } catch (err) {
        const message =
          err instanceof Error ? err.message : "Operation failed";
        setError(message);
        throw err;
      } finally {
        setIsLoading(false);
      }
    },
    [mutationFn, onSuccess]
  );

  return { execute, isLoading, error };
}
