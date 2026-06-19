import type { Organization, Permission, PermissionGroup, Role, RoleGroup, User } from "./permissions";

export const permissions: Permission[] = [
  {
    id: "perm-dashboard",
    key: "route.dashboard",
    label: "Dashboard",
    kind: "route",
    scope: "global",
    description: "Accès au tableau de bord."
  },
  {
    id: "perm-users-route",
    key: "route.users",
    label: "Utilisateurs",
    kind: "route",
    scope: "global",
    description: "Accès aux écrans utilisateurs."
  },
  {
    id: "perm-users-read",
    key: "api.users.read",
    label: "Lecture utilisateurs",
    kind: "api",
    scope: "global",
    description: "Lecture sécurisée des utilisateurs."
  },
  {
    id: "perm-users-write",
    key: "api.users.write",
    label: "Écriture utilisateurs",
    kind: "api",
    scope: "global",
    description: "Création et modification des utilisateurs."
  },
  {
    id: "perm-role-route",
    key: "route.roles",
    label: "Rôles",
    kind: "route",
    scope: "global",
    description: "Accès aux écrans de rôles."
  },
  {
    id: "perm-permission-route",
    key: "route.permissions",
    label: "Permissions",
    kind: "route",
    scope: "global",
    description: "Accès à la matrice de permissions."
  },
  {
    id: "perm-org-route",
    key: "route.organizations",
    label: "Organisations",
    kind: "route",
    scope: "organization",
    description: "Accès à la hiérarchie des organisations."
  },
  {
    id: "perm-component-theme",
    key: "component.theme.manage",
    label: "Thème SaaS",
    kind: "component",
    scope: "global",
    description: "Affichage du panneau de marque."
  }
];

export const permissionGroups: PermissionGroup[] = [
  {
    id: "pg-users-read",
    label: "Lecture identité",
    permissionKeys: ["route.users", "api.users.read"]
  },
  {
    id: "pg-users-admin",
    label: "Administration identité",
    permissionKeys: ["route.users", "api.users.read", "api.users.write"]
  },
  {
    id: "pg-governance",
    label: "Gouvernance accès",
    permissionKeys: ["route.roles", "route.permissions", "route.organizations"]
  }
];

export const organizations: Organization[] = [
  { id: "org-root", name: "Groupe Horizon", userCount: 128, status: "active" },
  { id: "org-finance", name: "Finance Cloud", parentId: "org-root", userCount: 48, status: "active" },
  { id: "org-care", name: "Care Suite", parentId: "org-root", userCount: 36, status: "watch" },
  { id: "org-field", name: "Field Ops", parentId: "org-root", userCount: 44, status: "active" }
];

export const roles: Role[] = [
  {
    id: "role-owner",
    label: "Owner plateforme",
    visibility: "public",
    permissionKeys: ["route.dashboard", "component.theme.manage"],
    permissionGroupIds: ["pg-users-admin", "pg-governance"]
  },
  {
    id: "role-org-admin",
    label: "Admin organisation",
    visibility: "private",
    organizationId: "org-finance",
    permissionKeys: ["route.dashboard"],
    permissionGroupIds: ["pg-users-admin", "pg-governance"]
  },
  {
    id: "role-support",
    label: "Support lecture",
    visibility: "public",
    permissionKeys: ["route.dashboard"],
    permissionGroupIds: ["pg-users-read"]
  }
];

export const roleGroups: RoleGroup[] = [
  { id: "rg-platform", label: "Plateforme", roleIds: ["role-owner"] },
  { id: "rg-support", label: "Support SaaS", roleIds: ["role-support"] }
];

export const users: User[] = [
  {
    id: "user-nadia",
    name: "Nadia K.",
    email: "nadia@horizon.test",
    status: "active",
    organizationIds: ["org-root"],
    roleIds: ["role-owner"],
    roleGroupIds: []
  },
  {
    id: "user-marc",
    name: "Marc D.",
    email: "marc@finance.test",
    status: "pending",
    organizationIds: ["org-finance"],
    roleIds: ["role-org-admin"],
    roleGroupIds: ["rg-support"]
  },
  {
    id: "user-sarah",
    name: "Sarah L.",
    email: "sarah@care.test",
    status: "active",
    organizationIds: ["org-care"],
    roleIds: ["role-support"],
    roleGroupIds: []
  },
  {
    id: "user-yanis",
    name: "Yanis M.",
    email: "yanis@field.test",
    status: "blocked",
    organizationIds: ["org-field"],
    roleIds: [],
    roleGroupIds: ["rg-support"]
  }
];
