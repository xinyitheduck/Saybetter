import { useCallback, useEffect, useState } from "react";
import {
  addSearchHistory,
  clearSearchHistory,
  loadSearchHistory,
  type SearchHistoryEntry,
} from "@/lib/search-history-storage";

export function useSearchHistory(refreshKey?: number | null) {
  const [entries, setEntries] = useState<SearchHistoryEntry[]>([]);

  const refresh = useCallback(() => {
    setEntries(loadSearchHistory());
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh, refreshKey]);

  function save(text: string, context: string) {
    setEntries(addSearchHistory(text, context));
  }

  function clearAll() {
    clearSearchHistory();
    setEntries([]);
  }

  return { entries, save, clearAll, refresh };
}
