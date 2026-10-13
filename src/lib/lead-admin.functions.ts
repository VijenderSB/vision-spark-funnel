import { createServerFn } from "@tanstack/react-start";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";

export const listAdminEnquiries = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    const role = await context.supabase.rpc("has_role", { _user_id: context.userId, _role: "admin" });
    if (role.error || !role.data) throw new Error("Forbidden");
    const result = await context.supabase.from("lead_enquiries")
      .select("id, name, age, mobile, city, topic, message, source_path, created_at")
      .order("created_at", { ascending: false }).limit(100);
    if (result.error) throw new Error("Could not load enquiries.");
    return result.data;
  });