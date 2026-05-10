import {
  pgTable,
  uuid,
  text,
  timestamp,
  boolean,
  jsonb,
} from "drizzle-orm/pg-core";

/**
 * `users` is the canonical end-user record. Note the personal-data
 * shape — Attestly's scanner should pick these up structurally
 * (email, phone, ipAddress, dateOfBirth, etc.), not from comments.
 */
export const users = pgTable("users", {
  id: uuid("id").primaryKey().defaultRandom(),
  email: text("email").notNull().unique(),
  fullName: text("full_name"),
  phoneNumber: text("phone_number"),
  ipAddress: text("ip_address"),
  dateOfBirth: timestamp("date_of_birth"),
  emailVerifiedAt: timestamp("email_verified_at"),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
});

/**
 * `tickets` is a customer support ticket. The body field can hold
 * free-form personal data, which is why the AI subprocessor analysis
 * matters. Routing is decided by an LLM (see ../ai.ts).
 */
export const tickets = pgTable("tickets", {
  id: uuid("id").primaryKey().defaultRandom(),
  userId: uuid("user_id")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" }),
  subject: text("subject").notNull(),
  body: text("body").notNull(),
  status: text("status").notNull().default("open"),
  aiSummary: text("ai_summary"),
  aiCategoryScores: jsonb("ai_category_scores").$type<Record<string, number>>(),
  containsPII: boolean("contains_pii").default(false).notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
});

/**
 * Customer billing details — financial subprocessor (Stripe) territory.
 */
export const customerBilling = pgTable("customer_billing", {
  userId: uuid("user_id").primaryKey().references(() => users.id, { onDelete: "cascade" }),
  stripeCustomerId: text("stripe_customer_id"),
  stripeSubscriptionId: text("stripe_subscription_id"),
  taxId: text("tax_id"),
  billingEmail: text("billing_email"),
  billingAddress: jsonb("billing_address").$type<{
    line1: string;
    line2?: string;
    city: string;
    region: string;
    postalCode: string;
    country: string;
  }>(),
});
