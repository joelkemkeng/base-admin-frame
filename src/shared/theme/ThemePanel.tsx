import { Paintbrush, ShieldCheck } from "lucide-react";
import { ActionButton } from "../ui/ActionButton";
import { useFeedback } from "../feedback/FeedbackProvider";
import { themePresets, type ThemeTokenSet } from "./theme";

type ThemePanelProps = {
  theme: ThemeTokenSet;
  onThemeChange: (theme: ThemeTokenSet) => void;
};

export function ThemePanel({ theme, onThemeChange }: ThemePanelProps) {
  const { notify } = useFeedback();

  return (
    <section className="panel theme-panel">
      <div className="panel-heading">
        <div>
          <p className="eyebrow">Marque</p>
          <h2>Thème SaaS</h2>
        </div>
        <ShieldCheck size={20} aria-hidden="true" />
      </div>

      <div className="brand-preview">
        <div className="brand-logo" style={{ background: theme.brand }}>
          {theme.logoText}
        </div>
        <div>
          <strong>base-admin-frame</strong>
          <span>Charte active</span>
        </div>
      </div>

      <div className="swatch-row" aria-label="Palettes">
        {themePresets.map((preset) => (
          <button
            className="swatch"
            key={`${preset.brand}-${preset.accent}`}
            onClick={() => {
              onThemeChange(preset);
              notify({
                kind: "success",
                title: "Thème appliqué",
                detail: `Palette ${preset.logoText} active.`
              });
            }}
            style={{ background: `linear-gradient(135deg, ${preset.brand}, ${preset.accent})` }}
            title={`Palette ${preset.logoText}`}
            type="button"
          />
        ))}
      </div>

      <ActionButton
        icon={Paintbrush}
        label="Publier"
        loadingLabel="Publication"
        run={async () => {
          await new Promise((resolve) => window.setTimeout(resolve, 550));
          notify({
            kind: "success",
            title: "Charte sauvegardée",
            detail: "Les tokens de thème sont prêts pour les applications SaaS."
          });
        }}
        variant="primary"
      />
    </section>
  );
}
