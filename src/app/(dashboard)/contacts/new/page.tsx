import { ContactForm } from "@/components/contacts/contact-form";

export default function NewContactPage() {
  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Nuevo contacto</h1>
        <p className="text-sm text-muted-foreground">Completa los datos del contacto</p>
      </div>
      <div className="rounded-lg border bg-card p-6">
        <ContactForm />
      </div>
    </div>
  );
}
