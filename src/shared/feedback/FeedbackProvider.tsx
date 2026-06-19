import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";
import { CheckCircle2, Info, TriangleAlert, X } from "lucide-react";

export type FeedbackKind = "success" | "error" | "info";

export type FeedbackMessage = {
  id: string;
  kind: FeedbackKind;
  title: string;
  detail: string;
};

type FeedbackContextValue = {
  notify: (message: Omit<FeedbackMessage, "id">) => void;
};

const FeedbackContext = createContext<FeedbackContextValue | undefined>(undefined);

const iconByKind = {
  success: CheckCircle2,
  error: TriangleAlert,
  info: Info
};

function createFeedbackId() {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }
  return `feedback-${Date.now()}-${Math.random().toString(36).slice(2)}`;
}

export function FeedbackProvider({ children }: { children: ReactNode }) {
  const [messages, setMessages] = useState<FeedbackMessage[]>([]);

  const dismiss = useCallback((id: string) => {
    setMessages((current) => current.filter((message) => message.id !== id));
  }, []);

  const notify = useCallback((message: Omit<FeedbackMessage, "id">) => {
    const id = createFeedbackId();
    const nextMessage = { ...message, id };
    setMessages((current) => [nextMessage, ...current].slice(0, 4));
    window.setTimeout(() => dismiss(id), 5200);
  }, [dismiss]);

  const value = useMemo(() => ({ notify }), [notify]);

  return (
    <FeedbackContext.Provider value={value}>
      {children}
      <div className="toast-region" role="status" aria-live="polite">
        {messages.map((message) => {
          const Icon = iconByKind[message.kind];
          return (
            <section className={`toast toast-${message.kind}`} key={message.id}>
              <Icon size={18} aria-hidden="true" />
              <div>
                <strong>{message.title}</strong>
                <p>{message.detail}</p>
              </div>
              <button
                className="icon-button ghost"
                onClick={() => dismiss(message.id)}
                title="Fermer"
                type="button"
              >
                <X size={16} aria-hidden="true" />
              </button>
            </section>
          );
        })}
      </div>
    </FeedbackContext.Provider>
  );
}

export function useFeedback() {
  const context = useContext(FeedbackContext);
  if (!context) {
    throw new Error("useFeedback must be used inside FeedbackProvider");
  }
  return context;
}
