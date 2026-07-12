import { useCallback, useState } from "react";
import {
  createPhrase,
  isDuplicatePhrase,
  loadPhrases,
  persistPhrases,
  phraseFingerprint,
  type PhraseInput,
  type SavedPhrase,
} from "@/lib/phrasebook-storage";

export function usePhrasebook() {
  const [phrases, setPhrases] = useState<SavedPhrase[]>(() => loadPhrases());

  const savePhrase = useCallback((input: PhraseInput): boolean => {
    if (!input.english.trim()) return false;

    let saved = false;
    setPhrases((current) => {
      if (isDuplicatePhrase(current, input)) return current;
      const next = [createPhrase(input), ...current];
      persistPhrases(next);
      saved = true;
      return next;
    });
    return saved;
  }, []);

  const removePhrase = useCallback((id: string) => {
    setPhrases((current) => {
      const next = current.filter((phrase) => phrase.id !== id);
      persistPhrases(next);
      return next;
    });
  }, []);

  const isSaved = useCallback(
    (input: PhraseInput) => {
      const fingerprint = phraseFingerprint(input);
      return phrases.some((phrase) => phraseFingerprint(phrase) === fingerprint);
    },
    [phrases],
  );

  return { phrases, savePhrase, removePhrase, isSaved };
}
