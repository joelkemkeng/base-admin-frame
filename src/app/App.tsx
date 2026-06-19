import {
  Building2,
  LayoutDashboard,
  LogOut,
  Menu,
  Shield,
  ShieldCheck,
  Users,
  UserCog
} from "lucide-react";
import { useMemo, useState, type CSSProperties, type ReactNode } from "react";
import { AuthScreen } from "../features/auth/AuthScreen";
import { Dashboard } from "../features/dashboard/Dashboard";
import { OrganizationsPanel } from "../features/organizations/OrganizationsPanel";
import { permissions, permissionGroups, organizations, roleGroups, roles, users } from "../features/permissions/data";
import { canAccess, computeEffectivePermissions } from "../features/permissions/permissions";
import { PermissionsPanel } from "../features/permissions/PermissionsPanel";
import { RolesPanel } from "../features/roles/RolesPanel";
import { UsersPanel } from "../features/users/UsersPanel";
import { useFeedback } from "../shared/feedback/FeedbackProvider";
import { defaultTheme, type ThemeTokenSet } from "../shared/theme/theme";
import { ThemePanel } from "../shared/theme/ThemePanel";

type SectionId = "dashboard" | "users" | "roles" | "permissions" | "organizations";

const sections = [
  { id: "dashboard", label: "Dashboard", permission: "route.dashboard", icon: LayoutDashboard },
  { id: "users", label: "Utilisateurs", permission: "route.users", icon: Users },
  { id: "roles", label: "Rôles", permission: "route.roles", icon: UserCog },
  { id: "permissions", label: "Permissions", permission: "route.permissions", icon: Shield },
  { id: "organizations", label: "Organisations", permission: "route.organizations", icon: Building2 }
] satisfies Array<{ id: SectionId; label: string; permission: string; icon: typeof LayoutDashboard }>;

export function App() {
  const { notify } = useFeedback();
  const [authenticated, setAuthenticated] = useState(false);
  const [activeSection, setActiveSection] = useState<SectionId>("dashboard");
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [theme, setTheme] = useState<ThemeTokenSet>(defaultTheme);

  const currentUser = users[0];
  const effectivePermissions = useMemo(
    () => computeEffectivePermissions(currentUser, roles, roleGroups, permissionGroups),
    [currentUser]
  );

  const themeVars = {
    "--brand": theme.brand,
    "--brand-strong": theme.brandStrong,
    "--accent": theme.accent,
    "--surface": theme.surface
  } as CSSProperties;

  const openSection = (section: (typeof sections)[number]) => {
    if (!canAccess(effectivePermissions.keys, section.permission)) {
      notify({
        kind: "error",
        title: "Accès refusé",
        detail: `La permission ${section.permission} est requise.`
      });
      return;
    }
    setActiveSection(section.id);
    setMobileNavOpen(false);
  };

  if (!authenticated) {
    return (
      <div style={themeVars}>
        <AuthScreen onLogin={() => setAuthenticated(true)} />
      </div>
    );
  }

  const content = {
    dashboard: (
      <>
        <Dashboard organizations={organizations} permissions={permissions} users={users} />
        <div className="content-grid">
          {canAccess(effectivePermissions.keys, "component.theme.manage") ? (
            <ThemePanel theme={theme} onThemeChange={setTheme} />
          ) : null}
          <section className="panel">
            <div className="panel-heading">
              <div>
                <p className="eyebrow">Session</p>
                <h2>Permissions effectives</h2>
              </div>
              <ShieldCheck size={20} aria-hidden="true" />
            </div>
            <div className="permission-summary">
              {effectivePermissions.keys.slice(0, 8).map((key) => (
                <span className="chip" key={key}>
                  {key}
                </span>
              ))}
            </div>
          </section>
        </div>
      </>
    ),
    users: <UsersPanel organizations={organizations} roleGroups={roleGroups} roles={roles} users={users} />,
    roles: <RolesPanel organizations={organizations} permissionGroups={permissionGroups} roleGroups={roleGroups} roles={roles} />,
    permissions: <PermissionsPanel permissions={permissions} />,
    organizations: <OrganizationsPanel organizations={organizations} />
  } satisfies Record<SectionId, ReactNode>;

  return (
    <div className="app-shell" style={themeVars}>
      <aside className={`sidebar ${mobileNavOpen ? "open" : ""}`}>
        <div className="sidebar-brand">
          <div className="brand-logo" style={{ background: theme.brand }}>
            {theme.logoText}
          </div>
          <div>
            <strong>base-admin-frame</strong>
            <span>Admin SaaS</span>
          </div>
        </div>
        <nav aria-label="Navigation principale">
          {sections.map((section) => {
            const Icon = section.icon;
            const allowed = canAccess(effectivePermissions.keys, section.permission);
            return (
              <button
                className={activeSection === section.id ? "active" : ""}
                disabled={!allowed}
                key={section.id}
                onClick={() => openSection(section)}
                title={allowed ? section.label : `Permission requise: ${section.permission}`}
                type="button"
              >
                <Icon size={18} aria-hidden="true" />
                <span>{section.label}</span>
              </button>
            );
          })}
        </nav>
      </aside>

      <main className="workspace">
        <header className="topbar">
          <button
            className="icon-button menu-button"
            onClick={() => setMobileNavOpen((current) => !current)}
            title="Menu"
            type="button"
          >
            <Menu size={18} aria-hidden="true" />
          </button>
          <div>
            <p className="eyebrow">Utilisateur courant</p>
            <h1>{currentUser.name}</h1>
          </div>
          <div className="topbar-actions">
            <span className="security-mode">Permissions fines</span>
            <button
              className="icon-button"
              onClick={() => {
                notify({
                  kind: "info",
                  title: "Session fermée",
                  detail: "La session administrateur est revenue à l'écran de connexion."
                });
                setAuthenticated(false);
              }}
              title="Déconnexion"
              type="button"
            >
              <LogOut size={17} aria-hidden="true" />
            </button>
          </div>
        </header>
        <div className="workspace-content">{content[activeSection]}</div>
      </main>
    </div>
  );
}

