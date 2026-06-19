import { describe, expect, it } from "vitest";
import { computeEffectivePermissions, type PermissionGroup, type Role, type RoleGroup, type User } from "./permissions";

describe("computeEffectivePermissions", () => {
  it("fusionne les permissions directes et héritées par groupe de rôles", () => {
    const roles: Role[] = [
      {
        id: "role-admin",
        label: "Admin",
        visibility: "public",
        permissionKeys: ["route.dashboard"],
        permissionGroupIds: ["group-users"]
      },
      {
        id: "role-audit",
        label: "Auditeur",
        visibility: "public",
        permissionKeys: ["route.permissions"],
        permissionGroupIds: []
      }
    ];

    const roleGroups: RoleGroup[] = [
      { id: "group-core", label: "Core", roleIds: ["role-audit"] }
    ];

    const permissionGroups: PermissionGroup[] = [
      { id: "group-users", label: "Utilisateurs", permissionKeys: ["route.users", "api.users.read"] }
    ];

    const user: User = {
      id: "user-1",
      name: "Nadia",
      email: "nadia@example.test",
      status: "active",
      organizationIds: ["org-root"],
      roleIds: ["role-admin"],
      roleGroupIds: ["group-core"]
    };

    const result = computeEffectivePermissions(user, roles, roleGroups, permissionGroups);

    expect(result.keys).toEqual([
      "api.users.read",
      "route.dashboard",
      "route.permissions",
      "route.users"
    ]);
    expect(result.sources["route.permissions"]).toEqual(["Auditeur"]);
  });
});
