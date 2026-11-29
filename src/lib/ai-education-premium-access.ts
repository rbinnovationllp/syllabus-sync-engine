export type AiEducationPremiumAccess =
  | { state: "school_member"; orgId: string; role: string; canManage: boolean; isSuperAdmin: boolean }
  | { state: "platform_super_admin"; orgId: null; role: null; canManage: false; isSuperAdmin: true }
  | { state: "no_school"; orgId: null; role: null; canManage: false; isSuperAdmin: false };

const schoolAdminRoles = new Set(["admin", "super_admin", "owner"]);

export async function resolveAiEducationPremiumAccess(
  db: any,
  userId: string,
): Promise<AiEducationPremiumAccess> {
  const [rolesResult, membershipResult] = await Promise.all([
    db.from("user_roles").select("role").eq("user_id", userId),
    db.from("org_members").select("org_id,role").eq("user_id", userId).limit(1).maybeSingle(),
  ]);
  if (rolesResult.error) throw new Error("Account access could not be checked. Please try again.");
  if (membershipResult.error) throw new Error("School membership could not be checked. Please try again.");
  const roles = (rolesResult.data ?? []).map((row: { role: string }) => row.role);
  const isSuperAdmin = roles.includes("super_admin");
  const member = membershipResult.data as { org_id: string; role: string } | null;
  if (member?.org_id) {
    return {
      state: "school_member",
      orgId: member.org_id,
      role: member.role,
      canManage: schoolAdminRoles.has(member.role),
      isSuperAdmin,
    };
  }
  if (isSuperAdmin) {
    return { state: "platform_super_admin", orgId: null, role: null, canManage: false, isSuperAdmin: true };
  }
  return { state: "no_school", orgId: null, role: null, canManage: false, isSuperAdmin: false };
}
