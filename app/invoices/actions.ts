"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { requireUser } from "@/lib/auth";
import { createClient } from "@/lib/supabase/server";
import type { InvoiceStatus } from "@/lib/types";

function parseInvoice(formData: FormData) {
  const customerId = String(formData.get("customer_id") || "").trim();
  const title = String(formData.get("title") || "").trim();
  const notesRaw = String(formData.get("notes") || "").trim();
  const amount = Number(formData.get("amount"));
  const currency = String(formData.get("currency") || "USD").trim().toUpperCase();
  const dueDate = String(formData.get("due_date") || "").trim();
  const status = String(formData.get("status") || "draft").trim() as InvoiceStatus;

  if (!customerId || !title || !dueDate || !Number.isFinite(amount)) {
    throw new Error("Missing required fields");
  }

  if (!["draft", "sent", "paid", "overdue"].includes(status)) {
    throw new Error("Invalid status");
  }

  return {
    customer_id: customerId,
    title,
    notes: notesRaw ? notesRaw : null,
    amount,
    currency: currency || "USD",
    due_date: dueDate,
    status
  };
}

export async function createInvoice(formData: FormData) {
  const user = await requireUser();
  const supabase = await createClient();

  const payload = parseInvoice(formData);

  const { error } = await supabase.from("invoices").insert({
    ...payload,
    user_id: user.id
  });

  if (error) {
    redirect("/invoices/new?error=Could+not+create+invoice");
  }

  revalidatePath("/dashboard");
  revalidatePath("/invoices");
  redirect("/invoices");
}

export async function updateInvoice(invoiceId: string, formData: FormData) {
  const user = await requireUser();
  const supabase = await createClient();
  const payload = parseInvoice(formData);

  const { error } = await supabase
    .from("invoices")
    .update(payload)
    .eq("id", invoiceId)
    .eq("user_id", user.id);

  if (error) {
    redirect(`/invoices/${invoiceId}/edit?error=Could+not+update+invoice`);
  }

  revalidatePath("/dashboard");
  revalidatePath("/invoices");
  redirect("/invoices");
}

export async function deleteInvoice(formData: FormData) {
  const user = await requireUser();
  const supabase = await createClient();

  const invoiceId = String(formData.get("invoiceId") || "");
  if (!invoiceId) return;

  const { error } = await supabase.from("invoices").delete().eq("id", invoiceId).eq("user_id", user.id);

  if (error) {
    redirect("/invoices?error=Could+not+delete+invoice");
  }

  revalidatePath("/dashboard");
  revalidatePath("/invoices");
  redirect("/invoices");
}
