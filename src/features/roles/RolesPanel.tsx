import { Link2, Plus } from "lucide-react";
import { useFeedback } from "../../shared/feedback/FeedbackProvider";
import { ActionButton } from "../../shared/ui/ActionButton";
import type { Organization, PermissionGroup, Role, RoleGroup } from "../permissions/permissions";

type RolesPanelProps = {
  organizations: Organization[];
  permissionGroups: PermissionGroup[];
  roleGroups: RoleGroup[];
  roles: Role[];
};

export function RolesPanel({ organizations, permissionGroups, roleGroups, roles }: RolesPanelProps) {
  const { notify } = useFeedback();

  return (
    <div className="content-grid">
      <section className="panel wide">
        <div className="panel-heading split">
          <div>
            <p className="eyebrow">Accès</p>
            <h2>Rôles</h2>
          </div>
          <ActionButton
            icon={Plus}
            label="Créer"
            loadingLabel="Création"
            run={async () => {
              await new Promise((resolve) => window.setTimeout(resolve, 450));
              notify({
                kind: "success",
                title: "Rôle préparé",
                detail: "Le rôle est prêt à recevoir ses permissions."
              });
            }}
            variant="primary"
          />
        </div>

        <div className="role-list">
          {roles.map((role) => (
            <article className="role-row" key={role.id}>
              <div>
                <strong>{role.label}</strong>
                <span>
                  {role.visibility === "public"
                    ? "Public"
                    : organizations.find((org) => org.id === role.organizationId)?.name ?? "Privé"}
                </span>
              </div>
              <div className="chip-row">
                {role.permissionGroupIds.map((groupId) => (
                  <span className="chip" key={groupId}>
                    {permissionGroups.find((group) => group.id === groupId)?.label ?? groupId}
                  </span>
                ))}
                {role.permissionKeys.map((key) => (
                  <span className="chip muted" key={key}>
                    {key}
                  </span>
                ))}
              </div>
              <button
                className="icon-button"
                onClick={() =>
                  notify({
                    kind: "info",
                    title: "Associations ouvertes",
                    detail: `${role.label} peut être lié à des permissions ou groupes.`
                  })
                }
                title="Associer"
                type="button"
              >
                <Link2 size={16} aria-hidden="true" />
              </button>
            </article>
          ))}
        </div>
      </section>

      <section className="panel">
        <div className="panel-heading">
          <div>
            <p className="eyebrow">Regroupements</p>
            <h2>Groupes de rôles</h2>
          </div>
        </div>
        <div className="stack-list">
          {roleGroups.map((group) => (
            <article className="stack-row" key={group.id}>
              <strong>{group.label}</strong>
              <span>{group.roleIds.length} rôle(s)</span>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
