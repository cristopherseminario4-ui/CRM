import { notFound } from "next/navigation";
import Link from "next/link";
import {
  Phone, Mail, Building2, MapPin, Globe, Linkedin,
  Instagram, Calendar, Tag, MessageSquare, Pencil,
} from "lucide-react";
import { db } from "@/db";
import { contacts, leads, pipelineStages } from "@/db/schema";
import { eq } from "drizzle-orm";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { DeleteContactButton } from "@/components/contacts/delete-contact-button";

const statusLabels: Record<string, { label: string; variant: "default" | "secondary" | "success" | "warning" | "outline" }> = {
  ACTIVE: { label: "Activo", variant: "success" },
  INACTIVE: { label: "Inactivo", variant: "secondary" },
  PROSPECT: { label: "Prospecto", variant: "warning" },
  CUSTOMER: { label: "Cliente", variant: "default" },
  ARCHIVED: { label: "Archivado", variant: "outline" },
};

const sourceLabels: Record<string, string> = {
  MANUAL: "Manual",
  WHATSAPP: "WhatsApp",
  REFERRAL: "Referido",
  WEBSITE: "Sitio web",
  SOCIAL_MEDIA: "Redes sociales",
  OTHER: "Otro",
};

export default async function ContactDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;

  const [contact] = await db.select().from(contacts).where(eq(contacts.id, id));
  if (!contact) notFound();

  const contactLeads = await db
    .select({ lead: leads, stage: pipelineStages })
    .from(leads)
    .innerJoin(pipelineStages, eq(leads.stageId, pipelineStages.id))
    .where(eq(leads.contactId, id));

  const status = statusLabels[contact.status];
  const initials = `${contact.firstName[0]}${contact.lastName[0]}`.toUpperCase();

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-4">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-xl font-bold text-primary">
            {initials}
          </div>
          <div>
            <h1 className="text-2xl font-bold">
              {contact.firstName} {contact.lastName}
            </h1>
            <div className="mt-1 flex items-center gap-2">
              {contact.jobTitle && (
                <span className="text-sm text-muted-foreground">{contact.jobTitle}</span>
              )}
              {contact.company && (
                <>
                  {contact.jobTitle && <span className="text-muted-foreground">·</span>}
                  <span className="text-sm font-medium">{contact.company}</span>
                </>
              )}
              <Badge variant={status.variant}>{status.label}</Badge>
            </div>
          </div>
        </div>
        <div className="flex gap-2">
          <Button asChild variant="outline" size="sm">
            <Link href={`/contacts/${contact.id}/edit`}>
              <Pencil className="h-4 w-4" />
              Editar
            </Link>
          </Button>
          <DeleteContactButton id={contact.id} />
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {/* Columna izquierda */}
        <div className="space-y-6 md:col-span-2">
          <div className="rounded-lg border bg-card p-5 space-y-4">
            <h2 className="font-semibold">Información de contacto</h2>
            <dl className="space-y-3 text-sm">
              {contact.email && (
                <div className="flex items-center gap-3">
                  <Mail className="h-4 w-4 text-muted-foreground" />
                  <a href={`mailto:${contact.email}`} className="text-primary hover:underline">
                    {contact.email}
                  </a>
                </div>
              )}
              {contact.phone && (
                <div className="flex items-center gap-3">
                  <Phone className="h-4 w-4 text-muted-foreground" />
                  <span>{contact.phone}</span>
                </div>
              )}
              {contact.whatsappNumber && (
                <div className="flex items-center gap-3">
                  <MessageSquare className="h-4 w-4 text-muted-foreground" />
                  <span>{contact.whatsappNumber} (WhatsApp)</span>
                </div>
              )}
              {(contact.city || contact.country) && (
                <div className="flex items-center gap-3">
                  <MapPin className="h-4 w-4 text-muted-foreground" />
                  <span>
                    {[contact.street, contact.city, contact.state, contact.country]
                      .filter(Boolean)
                      .join(", ")}
                  </span>
                </div>
              )}
              {contact.birthday && (
                <div className="flex items-center gap-3">
                  <Calendar className="h-4 w-4 text-muted-foreground" />
                  <span>
                    {new Date(contact.birthday).toLocaleDateString("es-ES", {
                      day: "numeric",
                      month: "long",
                      year: "numeric",
                    })}
                  </span>
                </div>
              )}
            </dl>

            {(contact.linkedin || contact.instagram || contact.website) && (
              <>
                <Separator />
                <dl className="space-y-3 text-sm">
                  {contact.linkedin && (
                    <div className="flex items-center gap-3">
                      <Linkedin className="h-4 w-4 text-muted-foreground" />
                      <a href={contact.linkedin} target="_blank" className="text-primary hover:underline truncate">
                        {contact.linkedin}
                      </a>
                    </div>
                  )}
                  {contact.instagram && (
                    <div className="flex items-center gap-3">
                      <Instagram className="h-4 w-4 text-muted-foreground" />
                      <span>{contact.instagram}</span>
                    </div>
                  )}
                  {contact.website && (
                    <div className="flex items-center gap-3">
                      <Globe className="h-4 w-4 text-muted-foreground" />
                      <a href={contact.website} target="_blank" className="text-primary hover:underline truncate">
                        {contact.website}
                      </a>
                    </div>
                  )}
                </dl>
              </>
            )}
          </div>

          {contact.notes && (
            <div className="rounded-lg border bg-card p-5">
              <h2 className="mb-3 font-semibold">Notas</h2>
              <p className="text-sm text-muted-foreground whitespace-pre-wrap">{contact.notes}</p>
            </div>
          )}

          {contactLeads.length > 0 && (
            <div className="rounded-lg border bg-card p-5">
              <h2 className="mb-3 font-semibold">Oportunidades ({contactLeads.length})</h2>
              <div className="space-y-2">
                {contactLeads.map(({ lead, stage }) => (
                  <Link
                    key={lead.id}
                    href={`/leads/${lead.id}`}
                    className="flex items-center justify-between rounded-md border p-3 text-sm hover:bg-accent/50"
                  >
                    <span>{lead.title}</span>
                    <Badge variant="outline">{stage.name}</Badge>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Columna derecha */}
        <div className="space-y-4">
          <div className="rounded-lg border bg-card p-5 space-y-3">
            <h2 className="font-semibold">Detalles</h2>
            <div className="space-y-2 text-sm">
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Fuente</span>
                <span>{sourceLabels[contact.source]}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Creado</span>
                <span>
                  {new Date(contact.createdAt).toLocaleDateString("es-ES", {
                    day: "numeric",
                    month: "short",
                    year: "numeric",
                  })}
                </span>
              </div>
            </div>
          </div>

          {contact.tags.length > 0 && (
            <div className="rounded-lg border bg-card p-5">
              <div className="mb-3 flex items-center gap-2">
                <Tag className="h-4 w-4 text-muted-foreground" />
                <h2 className="font-semibold">Etiquetas</h2>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {contact.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-secondary px-2.5 py-1 text-xs text-secondary-foreground"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
