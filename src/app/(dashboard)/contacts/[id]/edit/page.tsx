import { notFound } from "next/navigation";
import { db } from "@/db";
import { contacts } from "@/db/schema";
import { eq } from "drizzle-orm";
import { ContactForm } from "@/components/contacts/contact-form";

export default async function EditContactPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const [contact] = await db.select().from(contacts).where(eq(contacts.id, id));
  if (!contact) notFound();

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Editar contacto</h1>
        <p className="text-sm text-muted-foreground">
          {contact.firstName} {contact.lastName}
        </p>
      </div>
      <div className="rounded-lg border bg-card p-6">
        <ContactForm contact={contact} />
      </div>
    </div>
  );
}
