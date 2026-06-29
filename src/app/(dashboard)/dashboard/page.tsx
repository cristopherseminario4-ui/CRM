import { Users, TrendingUp, Calendar, MessageSquare } from "lucide-react";
import { db } from "@/db";
import { contacts, leads, calendarEvents } from "@/db/schema";
import { gte, sql } from "drizzle-orm";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default async function DashboardPage() {
  const [contactCount] = await db.select({ count: sql<number>`count(*)` }).from(contacts);
  const [leadCount] = await db.select({ count: sql<number>`count(*)` }).from(leads);
  const [eventCount] = await db
    .select({ count: sql<number>`count(*)` })
    .from(calendarEvents)
    .where(gte(calendarEvents.startAt, new Date()));

  const stats = [
    { label: "Contactos", value: contactCount?.count ?? 0, icon: Users, color: "text-blue-600" },
    { label: "Leads activos", value: leadCount?.count ?? 0, icon: TrendingUp, color: "text-green-600" },
    { label: "Próximos eventos", value: eventCount?.count ?? 0, icon: Calendar, color: "text-purple-600" },
    { label: "Conversaciones", value: 0, icon: MessageSquare, color: "text-orange-600" },
  ];

  const recentContacts = await db
    .select()
    .from(contacts)
    .orderBy(contacts.createdAt)
    .limit(5);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Dashboard</h1>
        <p className="text-sm text-muted-foreground">Resumen de actividad</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map(({ label, value, icon: Icon, color }) => (
          <Card key={label}>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">{label}</CardTitle>
              <Icon className={`h-4 w-4 ${color}`} />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">{value}</div>
            </CardContent>
          </Card>
        ))}
      </div>

      {recentContacts.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Contactos recientes</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {recentContacts.map((c) => (
              <div key={c.id} className="flex items-center gap-3">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-xs font-semibold text-primary">
                  {c.firstName[0]}{c.lastName[0]}
                </div>
                <div>
                  <p className="text-sm font-medium">{c.firstName} {c.lastName}</p>
                  <p className="text-xs text-muted-foreground">{c.company ?? c.email ?? "Sin empresa"}</p>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      )}
    </div>
  );
}
