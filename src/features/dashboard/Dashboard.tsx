import { Activity, Building2, ShieldCheck, Users } from "lucide-react";
import type { Organization, Permission, User } from "../permissions/permissions";

type DashboardProps = {
  organizations: Organization[];
  permissions: Permission[];
  users: User[];
};

export function Dashboard({ organizations, permissions, users }: DashboardProps) {
  const activeUsers = users.filter((user) => user.status === "active").length;
  const protectedSurfaces = permissions.filter((permission) => permission.kind !== "api").length;

  return (
    <div className="page-grid">
      <section className="metric-panel">
        <Users size={22} aria-hidden="true" />
        <div>
          <span>Utilisateurs</span>
          <strong>{users.length}</strong>
          <small>{activeUsers} actifs</small>
        </div>
      </section>
      <section className="metric-panel">
        <Building2 size={22} aria-hidden="true" />
        <div>
          <span>Organisations</span>
          <strong>{organizations.length}</strong>
          <small>{organizations.reduce((sum, org) => sum + org.userCount, 0)} comptes</small>
        </div>
      </section>
      <section className="metric-panel">
        <ShieldCheck size={22} aria-hidden="true" />
        <div>
          <span>Permissions</span>
          <strong>{permissions.length}</strong>
          <small>{protectedSurfaces} surfaces UI</small>
        </div>
      </section>
      <section className="metric-panel">
        <Activity size={22} aria-hidden="true" />
        <div>
          <span>Santé accès</span>
          <strong>Stable</strong>
          <small>0 conflit bloquant</small>
        </div>
      </section>

      <section className="panel wide">
        <div className="panel-heading">
          <div>
            <p className="eyebrow">Organisations</p>
            <h2>Répartition utilisateurs</h2>
          </div>
        </div>
        <div className="bar-list">
          {organizations.map((organization) => (
            <div className="bar-row" key={organization.id}>
              <span>{organization.name}</span>
              <div className="bar-track">
                <div
                  className="bar-value"
                  style={{ width: `${Math.max(12, organization.userCount / 1.4)}%` }}
                />
              </div>
              <strong>{organization.userCount}</strong>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
