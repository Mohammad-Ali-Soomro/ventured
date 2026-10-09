import { cookies } from "next/headers";
import { createClient } from "@/lib/supabase/server";

export interface CurrentUser {
  id: string;
  name: string;
  email: string;
  role: "owner" | "executive" | "operator";
}

export async function getCurrentUser(): Promise<CurrentUser> {
  const cookieStore = await cookies();
  const demoSession = cookieStore.get("ventured_demo_session")?.value;

  if (demoSession) {
    if (demoSession.startsWith("moses")) {
      return {
        id: "00000000-0000-0000-0000-000000000001",
        name: "Moses (CEO)",
        email: "moses@example.com",
        role: "owner",
      };
    }
    if (demoSession.startsWith("sarah")) {
      return {
        id: "00000000-0000-0000-0000-000000000002",
        name: "Sarah Vance",
        email: "sarah@example.com",
        role: "executive",
      };
    }
    if (demoSession.startsWith("alex")) {
      return {
        id: "00000000-0000-0000-0000-000000000003",
        name: "Alex Mercer",
        email: "alex@example.com",
        role: "operator",
      };
    }
  }

  try {
    const supabase = await createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (user) {
      const { data: profile } = await supabase
        .from("profiles")
        .select("id, full_name, role")
        .eq("id", user.id)
        .single();

      if (profile) {
        return {
          id: profile.id,
          name: profile.full_name,
          email: user.email || "",
          role: profile.role as "owner" | "executive" | "operator",
        };
      }
    }
  } catch {
    // Default fallback to Moses (owner)
  }

  return {
    id: "00000000-0000-0000-0000-000000000001",
    name: "Moses (CEO)",
    email: "moses@example.com",
    role: "owner",
  };
}
