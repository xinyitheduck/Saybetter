import { cn } from "@/lib/utils";
import {
  cardActionButtonActiveClass,
  cardActionButtonClass,
} from "@/components/card-action-button-styles";

type AdjustButtonProps = {
  onClick: () => void;
  loading?: boolean;
  disabled?: boolean;
};

export function AdjustButton({ onClick, loading, disabled }: AdjustButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={loading || disabled}
      className={cn(
        cardActionButtonClass,
        (loading || disabled) && cardActionButtonActiveClass,
      )}
      aria-label="Adjust phrase"
    >
      {loading ? "Adjusting..." : "◯ Adjust"}
    </button>
  );
}
