"use server";

import { revalidatePath } from "next/cache";
import { db } from "@/db";
import { contacts } from "@/db/schema";
import { eq } from "drizzle-orm";
import { z } from "zod";

const contactSchema = z.object({
  firstName: z.string().min(1, "El nombre es requerido"),
  lastName: z.string().min(1, "El apellido es requerido"),
  email: z.string().email("Email inválido").optional().or(z.literal("")),
  phone: z.string().optional(),
  whatsappNumber: z.string().optional(),
  company: z.string().optional(),
  jobTitle: z.string().optional(),
  street: z.string().optional(),
  city: z.string().optional(),
  state: z.string().optional(),
  country: z.string().optional(),
  zipCode: z.string().optional(),
  linkedin: z.string().optional(),
  instagram: z.string().optional(),
  website: z.string().optional(),
  source: z.enum(["MANUAL", "WHATSAPP", "REFERRAL", "WEBSITE", "SOCIAL_MEDIA", "OTHER"]).default("MANUAL"),
  status: z.enum(["ACTIVE", "INACTIVE", "PROSPECT", "CUSTOMER", "ARCHIVED"]).default("ACTIVE"),
  notes: z.string().optional(),
  birthday: z.string().optional(),
  tags: z.string().optional(),
});

function parseContactFormData(formData: FormData) {
  return {
    firstName: formData.get("firstName") as string,
    lastName: formData.get("lastName") as string,
    email: formData.get("email") as string,
    phone: formData.get("phone") as string,
    whatsappNumber: formData.get("whatsappNumber") as string,
    company: formData.get("company") as string,
    jobTitle: formData.get("jobTitle") as string,
    street: formData.get("street") as string,
    city: formData.get("city") as string,
    state: formData.get("state") as string,
    country: formData.get("country") as string,
    zipCode: formData.get("zipCode") as string,
    linkedin: formData.get("linkedin") as string,
    instagram: formData.get("instagram") as string,
    website: formData.get("website") as string,
    source: formData.get("source") as string,
    status: formData.get("status") as string,
    notes: formData.get("notes") as string,
    birthday: formData.get("birthday") as string,
    tags: formData.get("tags") as string,
  };
}

function toContactValues(data: z.infer<typeof contactSchema>) {
  return {
    firstName: data.firstName,
    lastName: data.lastName,
    email: data.email || null,
    phone: data.phone || null,
    whatsappNumber: data.whatsappNumber || null,
    company: data.company || null,
    jobTitle: data.jobTitle || null,
    street: data.street || null,
    city: data.city || null,
    state: data.state || null,
    country: data.country || null,
    zipCode: data.zipCode || null,
    linkedin: data.linkedin || null,
    instagram: data.instagram || null,
    website: data.website || null,
    source: data.source,
    status: data.status,
    notes: data.notes || null,
    birthday: data.birthday ? new Date(data.birthday) : null,
    tags: data.tags ? data.tags.split(",").map((t) => t.trim()).filter(Boolean) : [],
    updatedAt: new Date(),
  };
}

export async function createContact(formData: FormData) {
  const result = contactSchema.safeParse(parseContactFormData(formData));
  if (!result.success) {
    return { error: result.error.flatten().fieldErrors };
  }

  await db.insert(contacts).values(toContactValues(result.data));
  revalidatePath("/contacts");
  return { success: true };
}

export async function updateContact(id: string, formData: FormData) {
  const result = contactSchema.safeParse(parseContactFormData(formData));
  if (!result.success) {
    return { error: result.error.flatten().fieldErrors };
  }

  await db.update(contacts).set(toContactValues(result.data)).where(eq(contacts.id, id));
  revalidatePath("/contacts");
  revalidatePath(`/contacts/${id}`);
  return { success: true };
}

export async function deleteContact(id: string) {
  await db.delete(contacts).where(eq(contacts.id, id));
  revalidatePath("/contacts");
  return { success: true };
}
