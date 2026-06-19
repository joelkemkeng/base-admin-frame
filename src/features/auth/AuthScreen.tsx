import { KeyRound, LogIn, Mail } from "lucide-react";
import { ActionButton } from "../../shared/ui/ActionButton";
import { useFeedback } from "../../shared/feedback/FeedbackProvider";

type AuthScreenProps = {
  onLogin: () => void;
};

export function AuthScreen({ onLogin }: AuthScreenProps) {
  const { notify } = useFeedback();

  return (
    <main className="auth-screen">
      <section className="auth-panel">
        <div className="auth-brand">
          <div className="brand-logo">BA</div>
          <div>
            <p className="eyebrow">Administration</p>
            <h1>base-admin-frame</h1>
          </div>
        </div>

        <form
          className="auth-form"
          onSubmit={(event) => {
            event.preventDefault();
          }}
        >
          <label>
            Email
            <input autoComplete="email" defaultValue="admin@horizon.test" type="email" />
          </label>
          <label>
            Mot de passe
            <input autoComplete="current-password" defaultValue="demo-admin" type="password" />
          </label>

          <ActionButton
            icon={LogIn}
            label="Connexion"
            loadingLabel="Connexion"
            run={async () => {
              await new Promise((resolve) => window.setTimeout(resolve, 650));
              notify({
                kind: "success",
                title: "Session ouverte",
                detail: "Accès administrateur chargé avec permissions effectives."
              });
              onLogin();
            }}
            variant="primary"
          />

          <ActionButton
            icon={Mail}
            label="Mot de passe oublié"
            loadingLabel="Envoi"
            run={async () => {
              await new Promise((resolve) => window.setTimeout(resolve, 500));
              notify({
                kind: "info",
                title: "Lien envoyé",
                detail: "Un lien de réinitialisation a été préparé pour cet email."
              });
            }}
            variant="ghost"
          />
        </form>

        <div className="auth-security">
          <KeyRound size={18} aria-hidden="true" />
          <span>Bearer token · permissions route/composant/API</span>
        </div>
      </section>
    </main>
  );
}
