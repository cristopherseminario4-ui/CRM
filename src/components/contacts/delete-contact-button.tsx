"use client";

import { useRouter } from "next/navigation";
import { useTransition } from "react";
import { Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { deleteContact } from "@/app/actions/contacts";

export function DeleteContactButton({ id }: { id: string }) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  function handleDelete() {
    if (!confirm("¿Eliminar este contacto? Esta acción no se puede deshacer.")) return;
    startTransition(async () => {
      await deleteContact(id);
      router.push("/contacts");
    });
  }

  return (
    <Button variant="destructive" size="sm" onClick={handleDelete} disabled={isPending}>
      <Trash2 className="h-4 w-4" />
      {isPending ? "Eliminando..." : "Eliminar"}
    </Button>
  );
}
