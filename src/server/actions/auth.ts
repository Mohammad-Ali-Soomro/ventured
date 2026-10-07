"use server";

import { z } from "zod";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { logAudit } from "@/server/audit";

const signInSchema = z.object({
  email: z.string().email("Please provide a valid corporate email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

export type SignInResult = {
  success?: boolean;
  error?: string;
};

export async function signInAction(
  prevState: SignInResult | null,
  formData: FormData
): Promise<SignInResult> {
  const rawEmail = formData.get("email");
  const rawPassword = formData.get("password");

  const validated = signInSchema.safeParse({
    email: rawEmail,
    password: rawPassword,
  });

  if (!validated.success) {
    return {
      error: validated.error.issues[0]?.message || "Invalid credentials format",
    };
  }

  const { email, password } = validated.data;
  const cookieStore = await cookies();

  try {
    const supabase = await createClient();
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      // Check for local demo user credentials fallback
      if (
        (email === "moses@example.com" ||
          email === "sarah@example.com" ||
          email === "alex@example.com") &&
        password === "ventured2026"
      ) {
        cookieStore.set("ventured_demo_session", email, {
          path: "/",
          httpOnly: true,
          secure: process.env.NODE_ENV === "production",
          maxAge: 60 * 60 * 24 * 7, // 7 days
        });

        await logAudit({
          action: "user_login_demo",
          entityType: "user",
          after: { email, role: email.startsWith("moses") ? "owner" : "operator" },
        });

        redirect("/command-center");
      }

      return { error: error.message };
    }

    if (data?.user) {
      await logAudit({
        actorId: data.user.id,
        action: "user_login",
        entityType: "user",
        entityId: data.user.id,
        after: { email: data.user.email },
      });
    }

    redirect("/command-center");
  } catch (err: unknown) {
    // If redirect() was thrown, re-throw so Next.js performs navigation
    if (
      err &&
      typeof err === "object" &&
      "digest" in err &&
      typeof (err as { digest: string }).digest === "string" &&
      (err as { digest: string }).digest.startsWith("NEXT_REDIRECT")
    ) {
      throw err;
    }

    const message = err instanceof Error ? err.message : "Failed to authenticate";
    return { error: message };
  }
}

export async function signOutAction() {
  const cookieStore = await cookies();
  cookieStore.delete("ventured_demo_session");

  try {
    const supabase = await createClient();
    await supabase.auth.signOut();
  } catch {
    // Graceful signout
  }

  redirect("/login");
}
