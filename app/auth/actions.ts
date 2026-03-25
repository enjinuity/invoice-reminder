"use server";

import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

function getCredentials(formData: FormData) {
  const email = String(formData.get("email") || "").trim();
  const password = String(formData.get("password") || "").trim();

  if (!email || !password) {
    throw new Error("Email and password are required.");
  }

  return { email, password };
}

export async function signIn(formData: FormData) {
  const supabase = await createClient();

  try {
    const { email, password } = getCredentials(formData);
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) throw error;
  } catch {
    redirect("/auth/sign-in?error=Invalid+credentials");
  }

  redirect("/dashboard");
}

export async function signUp(formData: FormData) {
  const supabase = await createClient();

  try {
    const { email, password } = getCredentials(formData);
    const { error } = await supabase.auth.signUp({ email, password });
    if (error) throw error;
  } catch {
    redirect("/auth/sign-up?error=Could+not+create+account");
  }

  redirect("/dashboard");
}
