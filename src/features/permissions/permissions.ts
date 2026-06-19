export type PermissionKind = "route" | "component" | "api";
export type PermissionScope = "global" | "organization";
export type RoleVisibility = "public" | "private";
export type UserStatus = "active" | "pending" | "blocked";

export type Permission = {
  id: string;
  key: string;
  label: string;
  kind: PermissionKind;
  scope: PermissionScope;
  description: string;
};

export type PermissionGroup = {
  id: string;
  label: string;
  permissionKeys: string[];
};

export type Role = {
  id: string;
  label: string;
  visibility: RoleVisibility;
  organizationId?: string;
  permissionKeys: string[];
  permissionGroupIds: string[];
};

export type RoleGroup = {
  id: string;
  label: string;
  roleIds: string[];
};

export type Organization = {
  id: string;
  name: string;
  parentId?: string;
  userCount: number;
  status: "active" | "watch";
};

export type User = {
  id: string;
  name: string;
  email: string;
  status: UserStatus;
  organizationIds: string[];
  roleIds: string[];
  roleGroupIds: string[];
};

export type EffectivePermissionResult = {
  keys: string[];
  sources: Record<string, string[]>;
};

export function computeEffectivePermissions(
  user: User,
  roles: Role[],
  roleGroups: RoleGroup[],
  permissionGroups: PermissionGroup[]
): EffectivePermissionResult {
  const keys = new Set<string>();
  const sources = new Map<string, Set<string>>();
  const rolesById = new Map(roles.map((role) => [role.id, role]));
  const roleGroupRoles = new Set<string>();

  user.roleGroupIds.forEach((groupId) => {
    const group = roleGroups.find((item) => item.id === groupId);
    group?.roleIds.forEach((roleId) => roleGroupRoles.add(roleId));
  });

  const assignedRoleIds = new Set([...user.roleIds, ...roleGroupRoles]);

  const addSource = (permissionKey: string, source: string) => {
    keys.add(permissionKey);
    const current = sources.get(permissionKey) ?? new Set<string>();
    current.add(source);
    sources.set(permissionKey, current);
  };

  assignedRoleIds.forEach((roleId) => {
    const role = rolesById.get(roleId);
    if (!role) return;

    role.permissionKeys.forEach((permissionKey) => addSource(permissionKey, role.label));

    role.permissionGroupIds.forEach((groupId) => {
      const group = permissionGroups.find((item) => item.id === groupId);
      group?.permissionKeys.forEach((permissionKey) =>
        addSource(permissionKey, `${role.label} / ${group.label}`)
      );
    });
  });

  return {
    keys: Array.from(keys).sort(),
    sources: Object.fromEntries(
      Array.from(sources.entries()).map(([permissionKey, sourceSet]) => [
        permissionKey,
        Array.from(sourceSet).sort()
      ])
    )
  };
}

export function canAccess(permissionKeys: string[], requiredPermission: string) {
  return permissionKeys.includes(requiredPermission);
}
