import { Building2, GitBranch, Plus } from "lucide-react";
import { useFeedback } from "../../shared/feedback/FeedbackProvider";
import { ActionButton } from "../../shared/ui/ActionButton";
import type { Organization } from "../permissions/permissions";

type OrganizationsPanelProps = {
  organizations: Organization[];
};

function childrenOf(organizations: Organization[], parentId?: string) {
  return organizations.filter((organization) => organization.parentId === parentId);
}

export function OrganizationsPanel({ organizations }: OrganizationsPanelProps) {
  const { notify } = useFeedback();
  const roots = childrenOf(organizations);

  const renderNode = (organization: Organization, depth = 0) => (
    <article className="org-node" key={organization.id} style={{ marginLeft: depth * 18 }}>
      <div className="org-main">
        {depth === 0 ? <Building2 size={18} aria-hidden="true" /> : <GitBranch size={18} aria-hidden="true" />}
        <div>
          <strong>{organization.name}</strong>
          <span>{organization.userCount} utilisateur(s)</span>
        </div>
      </div>
      <span className={`status status-${organization.status}`}>{organization.status}</span>
      {childrenOf(organizations, organization.id).map((child) => renderNode(child, depth + 1))}
    </article>
  );

  return (
    <section className="panel full">
      <div className="panel-heading split">
        <div>
          <p className="eyebrow">Structure</p>
          <h2>Organisations</h2>
        </div>
        <ActionButton
          icon={Plus}
          label="Ajouter"
          loadingLabel="Création"
          run={async () => {
            await new Promise((resolve) => window.setTimeout(resolve, 450));
            notify({
              kind: "info",
              title: "Organisation préparée",
              detail: "La nouvelle organisation sera rattachée après validation."
            });
          }}
          variant="primary"
        />
      </div>

      <div className="org-tree">{roots.map((organization) => renderNode(organization))}</div>
    </section>
  );
}
