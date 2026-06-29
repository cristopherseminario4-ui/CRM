"use client";

import { useRouter } from "next/navigation";
import { useTransition } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { createContact, updateContact } from "@/app/actions/contacts";
import type { Contact } from "@/db/schema";

interface ContactFormProps {
  contact?: Contact;
}

export function ContactForm({ contact }: ContactFormProps) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  async function handleSubmit(formData: FormData) {
    startTransition(async () => {
      const result = contact
        ? await updateContact(contact.id, formData)
        : await createContact(formData);

      if (result.success) {
        router.push("/contacts");
      }
    });
  }

  return (
    <form action={handleSubmit} className="space-y-8">
      {/* Datos personales */}
      <section>
        <h2 className="mb-4 text-base font-semibold text-foreground">Datos personales</h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="firstName">Nombre *</Label>
            <Input
              id="firstName"
              name="firstName"
              defaultValue={contact?.firstName}
              placeholder="Juan"
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="lastName">Apellido *</Label>
            <Input
              id="lastName"
              name="lastName"
              defaultValue={contact?.lastName}
              placeholder="García"
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="birthday">Fecha de nacimiento</Label>
            <Input
              id="birthday"
              name="birthday"
              type="date"
              defaultValue={
                contact?.birthday
                  ? new Date(contact.birthday).toISOString().split("T")[0]
                  : undefined
              }
            />
          </div>
        </div>
      </section>

      <Separator />

      {/* Contacto */}
      <section>
        <h2 className="mb-4 text-base font-semibold text-foreground">Información de contacto</h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              name="email"
              type="email"
              defaultValue={contact?.email ?? ""}
              placeholder="juan@empresa.com"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="phone">Teléfono</Label>
            <Input
              id="phone"
              name="phone"
              defaultValue={contact?.phone ?? ""}
              placeholder="+1 555 000 0000"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="whatsappNumber">Número de WhatsApp</Label>
            <Input
              id="whatsappNumber"
              name="whatsappNumber"
              defaultValue={contact?.whatsappNumber ?? ""}
              placeholder="+1 555 000 0000"
            />
          </div>
        </div>
      </section>

      <Separator />

      {/* Empresa */}
      <section>
        <h2 className="mb-4 text-base font-semibold text-foreground">Empresa</h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="company">Empresa</Label>
            <Input
              id="company"
              name="company"
              defaultValue={contact?.company ?? ""}
              placeholder="Empresa S.A."
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="jobTitle">Cargo</Label>
            <Input
              id="jobTitle"
              name="jobTitle"
              defaultValue={contact?.jobTitle ?? ""}
              placeholder="CEO, Gerente, etc."
            />
          </div>
        </div>
      </section>

      <Separator />

      {/* Dirección */}
      <section>
        <h2 className="mb-4 text-base font-semibold text-foreground">Dirección</h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="space-y-2 sm:col-span-2">
            <Label htmlFor="street">Calle</Label>
            <Input
              id="street"
              name="street"
              defaultValue={contact?.street ?? ""}
              placeholder="Av. Principal 123"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="city">Ciudad</Label>
            <Input
              id="city"
              name="city"
              defaultValue={contact?.city ?? ""}
              placeholder="Ciudad"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="state">Estado / Provincia</Label>
            <Input
              id="state"
              name="state"
              defaultValue={contact?.state ?? ""}
              placeholder="Estado"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="country">País</Label>
            <Input
              id="country"
              name="country"
              defaultValue={contact?.country ?? ""}
              placeholder="México"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="zipCode">Código postal</Label>
            <Input
              id="zipCode"
              name="zipCode"
              defaultValue={contact?.zipCode ?? ""}
              placeholder="00000"
            />
          </div>
        </div>
      </section>

      <Separator />

      {/* Redes sociales */}
      <section>
        <h2 className="mb-4 text-base font-semibold text-foreground">Redes sociales</h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="linkedin">LinkedIn</Label>
            <Input
              id="linkedin"
              name="linkedin"
              defaultValue={contact?.linkedin ?? ""}
              placeholder="linkedin.com/in/usuario"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="instagram">Instagram</Label>
            <Input
              id="instagram"
              name="instagram"
              defaultValue={contact?.instagram ?? ""}
              placeholder="@usuario"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="website">Sitio web</Label>
            <Input
              id="website"
              name="website"
              defaultValue={contact?.website ?? ""}
              placeholder="https://empresa.com"
            />
          </div>
        </div>
      </section>

      <Separator />

      {/* Clasificación */}
      <section>
        <h2 className="mb-4 text-base font-semibold text-foreground">Clasificación</h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="status">Estado</Label>
            <Select name="status" defaultValue={contact?.status ?? "ACTIVE"}>
              <SelectTrigger id="status">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="ACTIVE">Activo</SelectItem>
                <SelectItem value="INACTIVE">Inactivo</SelectItem>
                <SelectItem value="PROSPECT">Prospecto</SelectItem>
                <SelectItem value="CUSTOMER">Cliente</SelectItem>
                <SelectItem value="ARCHIVED">Archivado</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label htmlFor="source">Fuente</Label>
            <Select name="source" defaultValue={contact?.source ?? "MANUAL"}>
              <SelectTrigger id="source">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="MANUAL">Manual</SelectItem>
                <SelectItem value="WHATSAPP">WhatsApp</SelectItem>
                <SelectItem value="REFERRAL">Referido</SelectItem>
                <SelectItem value="WEBSITE">Sitio web</SelectItem>
                <SelectItem value="SOCIAL_MEDIA">Redes sociales</SelectItem>
                <SelectItem value="OTHER">Otro</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2 sm:col-span-2">
            <Label htmlFor="tags">
              Etiquetas <span className="text-muted-foreground">(separadas por coma)</span>
            </Label>
            <Input
              id="tags"
              name="tags"
              defaultValue={contact?.tags?.join(", ") ?? ""}
              placeholder="cliente vip, prioridad alta"
            />
          </div>
        </div>
      </section>

      <Separator />

      {/* Notas */}
      <section>
        <h2 className="mb-4 text-base font-semibold text-foreground">Notas</h2>
        <div className="space-y-2">
          <Textarea
            name="notes"
            defaultValue={contact?.notes ?? ""}
            placeholder="Notas adicionales sobre el contacto..."
            rows={4}
          />
        </div>
      </section>

      {/* Acciones */}
      <div className="flex gap-3">
        <Button type="submit" disabled={isPending}>
          {isPending ? "Guardando..." : contact ? "Guardar cambios" : "Crear contacto"}
        </Button>
        <Button
          type="button"
          variant="outline"
          onClick={() => router.push("/contacts")}
          disabled={isPending}
        >
          Cancelar
        </Button>
      </div>
    </form>
  );
}
