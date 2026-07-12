import { useState } from "react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import type { PhraseInput } from "@/lib/phrasebook-storage";
import {
  cardActionButtonActiveClass,
  cardActionButtonClass,
} from "@/components/card-action-button-styles";

type SaveButtonProps = {
  phrase: PhraseInput;
  isSaved: boolean;
  onSave: (phrase: PhraseInput) => boolean;
};

export function SaveButton({ phrase, isSaved, onSave }: SaveButtonProps) {
  const [justSaved, setJustSaved] = useState(false);
  const saved = isSaved || justSaved;

  return (
    <button
      type="button"
      onClick={() => {
        if (saved) {
          toast("Already in your phrasebook");
          return;
        }
        const ok = onSave(phrase);
        if (ok) {
          setJustSaved(true);
          toast.success("Saved to phrasebook");
        } else {
          toast("Already in your phrasebook");
        }
      }}
      className={cn(cardActionButtonClass, saved && cardActionButtonActiveClass)}
      aria-label={saved ? "Saved to phrasebook" : "Save to phrasebook"}
    >
      {saved ? "♡ Saved" : "♡ Save"}
    </button>
  );
}
