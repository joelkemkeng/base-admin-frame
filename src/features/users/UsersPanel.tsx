import { Plus, RefreshCcw, ShieldCheck } from "lucide-react";
import { useMemo, useState } from "react";
import { useFeedback } from "../../shared/feedback/FeedbackProvider";
import { ActionButton } from "../../shared/ui/ActionButton";
import type { Organization, Role, RoleGroup, User } from "../permissions/permissions";

type UsersPanelProps = {
  organizations: Organization[];
  roles: Role[];
  roleGroups: RoleGroup[];
  users: User[];
};

const pageSize = 3;

export function UsersPanel({ organizations, roles, roleGroups, users }: UsersPanelProps) {
  const { notify } = useFeedback();
  const [page, setPage] = useState(1);
  const [query, setQuery] = useState("");

  const filteredUsers = useMemo(
    () => users.filter((user) => `${user.name} ${user.email}`.toLowerCase().includes(query.toLowerCase())),
    [query, users]
  );
  const pageCount = Math.max(1, Math.ceil(filteredUsers.length / pageSize));
  const visibleUsers = filteredUsers.slice((page - 1) * pageSize, page * pageSize);

  return (
    <section className="panel full">
      <div className="panel-heading split">
        <div>
          <p className="eyebrow">Identité</p>
          <h2>Utilisateurs</h2>
        </div>
        <div className="toolbar">
          <input
            aria-label="Recherche utilisateur"
            onChange={(event) => {
              setQuery(event.target.value);
              setPage(1);
            }}
            placeholder="Rechercher"
            type="search"
            value={query}
          />
          <ActionButton
            icon={Plus}
            label="Inviter"
            loadingLabel="Invitation"
            run={async () => {
              await new Promise((resolve) => window.setTimeout(resolve, 450));
              notify({
                kind: "success",
                title: "Invitation préparée",
                detail: "Le formulaire d'invitation est prêt pour validation."
              });
            }}
            variant="primary"
          />
        </div>
      </div>

      <div className="table-scroll">
        <table>
          <thead>
            <tr>
              <th>Nom</th>
              <th>Organisation</th>
              <th>Rôles</th>
              <th>Statut</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {visibleUsers.map((user) => (
              <tr key={user.id}>
                <td data-label="Nom">
                  <strong>{user.name}</strong>
                  <span>{user.email}</span>
                </td>
                <td data-label="Organisation">{organizations.find((org) => org.id === user.organizationIds[0])?.name ?? "—"}</td>
                <td data-label="Rôles">
                  {[...user.roleIds, ...user.roleGroupIds]
                    .map((id) => roles.find((role) => role.id === id)?.label ?? roleGroups.find((group) => group.id === id)?.label)
                    .filter(Boolean)
                    .join(", ") || "—"}
                </td>
                <td data-label="Statut">
                  <span className={`status status-${user.status}`}>{user.status}</span>
                </td>
                <td data-label="Action">
                  <button
                    className="icon-button"
                    onClick={() =>
                      notify({
                        kind: "info",
                        title: "Permissions utilisateur",
                        detail: `${user.name} est prêt pour l'inspection des droits.`
                      })
                    }
                    title="Inspecter"
                    type="button"
                  >
                    <ShieldCheck size={16} aria-hidden="true" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="pagination">
        <span>
          Page {page} / {pageCount}
        </span>
        <div>
          <button disabled={page === 1} onClick={() => setPage((current) => Math.max(1, current - 1))} type="button">
            Précédent
          </button>
          <button disabled={page === pageCount} onClick={() => setPage((current) => Math.min(pageCount, current + 1))} type="button">
            Suivant
          </button>
        </div>
        <ActionButton
          icon={RefreshCcw}
          label="Actualiser"
          loadingLabel="Chargement"
          run={async () => {
            await new Promise((resolve) => window.setTimeout(resolve, 500));
            notify({
              kind: "success",
              title: "Liste actualisée",
              detail: "Les utilisateurs affichés sont à jour."
            });
          }}
          variant="ghost"
        />
      </div>
    </section>
  );
}
