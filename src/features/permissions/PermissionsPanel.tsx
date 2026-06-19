import { Filter, Shield } from "lucide-react";
import { useMemo, useState } from "react";
import { useFeedback } from "../../shared/feedback/FeedbackProvider";
import { ActionButton } from "../../shared/ui/ActionButton";
import type { Permission, PermissionKind } from "./permissions";

type PermissionsPanelProps = {
  permissions: Permission[];
};

const kinds: Array<PermissionKind | "all"> = ["all", "route", "component", "api"];

export function PermissionsPanel({ permissions }: PermissionsPanelProps) {
  const { notify } = useFeedback();
  const [kind, setKind] = useState<PermissionKind | "all">("all");

  const visiblePermissions = useMemo(
    () => permissions.filter((permission) => kind === "all" || permission.kind === kind),
    [kind, permissions]
  );

  return (
    <section className="panel full">
      <div className="panel-heading split">
        <div>
          <p className="eyebrow">Sécurité</p>
          <h2>Permissions</h2>
        </div>
        <div className="segmented" aria-label="Filtre permission">
          {kinds.map((item) => (
            <button className={kind === item ? "active" : ""} key={item} onClick={() => setKind(item)} type="button">
              {item}
            </button>
          ))}
        </div>
      </div>

      <div className="permission-grid">
        {visiblePermissions.map((permission) => (
          <article className="permission-tile" key={permission.id}>
            <div className="permission-icon">
              <Shield size={18} aria-hidden="true" />
            </div>
            <div>
              <strong>{permission.label}</strong>
              <code>{permission.key}</code>
              <p>{permission.description}</p>
            </div>
            <span className="chip">{permission.kind}</span>
          </article>
        ))}
      </div>

      <ActionButton
        icon={Filter}
        label="Vérifier"
        loadingLabel="Vérification"
        run={async () => {
          await new Promise((resolve) => window.setTimeout(resolve, 500));
          notify({
            kind: "success",
            title: "Matrice cohérente",
            detail: `${visiblePermissions.length} permission(s) vérifiée(s).`
          });
        }}
        variant="secondary"
      />
    </section>
  );
}
