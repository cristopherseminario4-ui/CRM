import {
  pgTable,
  text,
  timestamp,
  boolean,
  real,
  integer,
  pgEnum,
} from "drizzle-orm/pg-core";
import { relations } from "drizzle-orm";

// --- Enums ---

export const roleEnum = pgEnum("role", ["ADMIN", "AGENT"]);
export const contactSourceEnum = pgEnum("contact_source", [
  "MANUAL", "WHATSAPP", "REFERRAL", "WEBSITE", "SOCIAL_MEDIA", "OTHER",
]);
export const contactStatusEnum = pgEnum("contact_status", [
  "ACTIVE", "INACTIVE", "PROSPECT", "CUSTOMER", "ARCHIVED",
]);
export const priorityEnum = pgEnum("priority", ["LOW", "MEDIUM", "HIGH"]);
export const activityTypeEnum = pgEnum("activity_type", [
  "CALL", "EMAIL", "WHATSAPP", "NOTE", "MEETING", "TASK",
]);
export const notificationTypeEnum = pgEnum("notification_type", [
  "INFO", "SUCCESS", "WARNING", "ERROR",
]);
export const messageDirectionEnum = pgEnum("message_direction", ["INBOUND", "OUTBOUND"]);
export const messageStatusEnum = pgEnum("message_status", [
  "SENT", "DELIVERED", "READ", "FAILED",
]);

// --- Tables ---

export const users = pgTable("users", {
  id: text("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
  name: text("name"),
  email: text("email").notNull().unique(),
  password: text("password").notNull(),
  role: roleEnum("role").notNull().default("AGENT"),
  avatar: text("avatar"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

export const contacts = pgTable("contacts", {
  id: text("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
  firstName: text("first_name").notNull(),
  lastName: text("last_name").notNull(),
  email: text("email"),
  phone: text("phone"),
  whatsappNumber: text("whatsapp_number"),
  company: text("company"),
  jobTitle: text("job_title"),
  street: text("street"),
  city: text("city"),
  state: text("state"),
  country: text("country"),
  zipCode: text("zip_code"),
  linkedin: text("linkedin"),
  instagram: text("instagram"),
  website: text("website"),
  source: contactSourceEnum("source").notNull().default("MANUAL"),
  status: contactStatusEnum("status").notNull().default("ACTIVE"),
  notes: text("notes"),
  birthday: timestamp("birthday"),
  avatar: text("avatar"),
  tags: text("tags").array().notNull().default([]),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

export const pipelineStages = pgTable("pipeline_stages", {
  id: text("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
  name: text("name").notNull(),
  order: integer("order").notNull(),
  color: text("color").notNull().default("#6366f1"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const leads = pgTable("leads", {
  id: text("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
  title: text("title").notNull(),
  value: real("value"),
  currency: text("currency").notNull().default("USD"),
  contactId: text("contact_id").notNull().references(() => contacts.id, { onDelete: "cascade" }),
  stageId: text("stage_id").notNull().references(() => pipelineStages.id),
  assignedToId: text("assigned_to_id").references(() => users.id),
  priority: priorityEnum("priority").notNull().default("MEDIUM"),
  expectedCloseDate: timestamp("expected_close_date"),
  notes: text("notes"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

export const activities = pgTable("activities", {
  id: text("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
  type: activityTypeEnum("type").notNull(),
  title: text("title").notNull(),
  description: text("description"),
  contactId: text("contact_id").references(() => contacts.id),
  leadId: text("lead_id").references(() => leads.id),
  userId: text("user_id").notNull().references(() => users.id),
  dueAt: timestamp("due_at"),
  doneAt: timestamp("done_at"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const calendarEvents = pgTable("calendar_events", {
  id: text("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
  title: text("title").notNull(),
  description: text("description"),
  startAt: timestamp("start_at").notNull(),
  endAt: timestamp("end_at").notNull(),
  allDay: boolean("all_day").notNull().default(false),
  contactId: text("contact_id").references(() => contacts.id),
  leadId: text("lead_id").references(() => leads.id),
  color: text("color").notNull().default("#6366f1"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

export const notifications = pgTable("notifications", {
  id: text("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
  message: text("message").notNull(),
  type: notificationTypeEnum("type").notNull().default("INFO"),
  read: boolean("read").notNull().default(false),
  link: text("link"),
  userId: text("user_id").notNull().references(() => users.id),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const whatsappConversations = pgTable("whatsapp_conversations", {
  id: text("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
  waId: text("wa_id").notNull().unique(),
  contactId: text("contact_id").notNull().references(() => contacts.id),
  lastMessageAt: timestamp("last_message_at"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

export const whatsappMessages = pgTable("whatsapp_messages", {
  id: text("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
  conversationId: text("conversation_id").notNull().references(() => whatsappConversations.id),
  direction: messageDirectionEnum("direction").notNull(),
  content: text("content").notNull(),
  status: messageStatusEnum("status").notNull().default("SENT"),
  waMessageId: text("wa_message_id"),
  sentAt: timestamp("sent_at").notNull().defaultNow(),
});

// --- Relations ---

export const contactsRelations = relations(contacts, ({ many }) => ({
  leads: many(leads),
  activities: many(activities),
  calendarEvents: many(calendarEvents),
  conversations: many(whatsappConversations),
}));

export const leadsRelations = relations(leads, ({ one, many }) => ({
  contact: one(contacts, { fields: [leads.contactId], references: [contacts.id] }),
  stage: one(pipelineStages, { fields: [leads.stageId], references: [pipelineStages.id] }),
  assignedTo: one(users, { fields: [leads.assignedToId], references: [users.id] }),
  activities: many(activities),
  calendarEvents: many(calendarEvents),
}));

export const activitiesRelations = relations(activities, ({ one }) => ({
  contact: one(contacts, { fields: [activities.contactId], references: [contacts.id] }),
  lead: one(leads, { fields: [activities.leadId], references: [leads.id] }),
  user: one(users, { fields: [activities.userId], references: [users.id] }),
}));

export const conversationsRelations = relations(whatsappConversations, ({ one, many }) => ({
  contact: one(contacts, { fields: [whatsappConversations.contactId], references: [contacts.id] }),
  messages: many(whatsappMessages),
}));

export const messagesRelations = relations(whatsappMessages, ({ one }) => ({
  conversation: one(whatsappConversations, {
    fields: [whatsappMessages.conversationId],
    references: [whatsappConversations.id],
  }),
}));

// --- Types ---

export type User = typeof users.$inferSelect;
export type NewUser = typeof users.$inferInsert;
export type Contact = typeof contacts.$inferSelect;
export type NewContact = typeof contacts.$inferInsert;
export type Lead = typeof leads.$inferSelect;
export type NewLead = typeof leads.$inferInsert;
export type PipelineStage = typeof pipelineStages.$inferSelect;
export type Activity = typeof activities.$inferSelect;
export type CalendarEvent = typeof calendarEvents.$inferSelect;
export type Notification = typeof notifications.$inferSelect;
export type WhatsAppConversation = typeof whatsappConversations.$inferSelect;
export type WhatsAppMessage = typeof whatsappMessages.$inferSelect;
