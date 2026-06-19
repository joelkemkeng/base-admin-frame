import { Loader2, type LucideIcon } from "lucide-react";
import { useState, type ButtonHTMLAttributes, type ReactNode } from "react";

type ActionButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  icon?: LucideIcon;
  label: ReactNode;
  loadingLabel?: string;
  variant?: "primary" | "secondary" | "ghost" | "danger";
  run?: () => Promise<void> | void;
};

export function ActionButton({
  icon: Icon,
  label,
  loadingLabel = "Traitement",
  variant = "secondary",
  run,
  disabled,
  onClick,
  ...props
}: ActionButtonProps) {
  const [loading, setLoading] = useState(false);

  const handleClick: ButtonHTMLAttributes<HTMLButtonElement>["onClick"] = async (event) => {
    onClick?.(event);
    if (event.defaultPrevented || !run) return;

    try {
      setLoading(true);
      await run();
    } finally {
      setLoading(false);
    }
  };

  return (
    <button
      className={`action-button ${variant}`}
      disabled={disabled || loading}
      onClick={handleClick}
      type="button"
      {...props}
    >
      {loading ? <Loader2 className="spin" size={16} aria-hidden="true" /> : Icon ? <Icon size={16} aria-hidden="true" /> : null}
      <span>{loading ? loadingLabel : label}</span>
    </button>
  );
}
