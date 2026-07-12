import { useState } from "react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import {
  cardActionButtonActiveClass,
  cardActionButtonClass,
} from "@/components/card-action-button-styles";

export function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      type="button"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(text);
          setCopied(true);
          toast.success("Copied");
          setTimeout(() => setCopied(false), 1400);
        } catch {
          toast.error("Copy failed");
        }
      }}
      className={cn(cardActionButtonClass, copied && cardActionButtonActiveClass)}
      aria-label="Copy to clipboard"
    >
      {copied ? "⧉ Copied!" : "⧉ Copy"}
    </button>
  );
}
