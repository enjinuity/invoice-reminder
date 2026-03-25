"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { requireUser } from "@/lib/auth";
import { createClient } from "@/lib/supabase/server";

function parseCustomer(formData: FormData) {
  const name = String(formData.get("name") || "").trim();
  const emailRaw = String(formData.get("email") || "").trim();
  const email = emailRaw ? emailRaw : null;

  if (!name) {
    throw new Error("Name is required");
  }

  return { name, email };
}

export async function createCustomer(formData: FormData) {
  const user = await requireUser();
  const supabase = await createClient();

  const { name, email } = parseCustomer(formData);

  const { error } = await supabase.from("customers").insert({
    user_id: user.id,
    name,
    email
  });

  if (error) {
    redirect("/customers/new?error=Could+not+create+customer");
  }

  revalidatePath("/customers");
  redirect("/customers");
}

export async function updateCustomer(customerId: string, formData: FormData) {
  const user = await requireUser();
  const supabase = await createClient();

  const { name, email } = parseCustomer(formData);

  const { error } = await supabase
    .from("customers")
    .update({ name, email })
    .eq("id", customerId)
    .eq("user_id", user.id);

  if (error) {
    redirect(`/customers/${customerId}/edit?error=Could+not+update+customer`);
  }

  revalidatePath("/customers");
  redirect("/customers");
}

export async function deleteCustomer(formData: FormData) {
  const user = await requireUser();
  const supabase = await createClient();

  const customerId = String(formData.get("customerId") || "");
  if (!customerId) return;

  const { error } = await supabase.from("customers").delete().eq("id", customerId).eq("user_id", user.id);
  if (error) {
    redirect("/customers?error=Could+not+delete+customer");
  }

  revalidatePath("/customers");
  redirect("/customers");
}
