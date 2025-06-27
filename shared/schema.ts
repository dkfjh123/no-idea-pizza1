import { pgTable, text, serial, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: serial("id").primaryKey(),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const consultations = pgTable("consultations", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  phone: text("phone").notNull(),
  interest: text("interest").notNull(),
  message: text("message").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

// Schema for database storage (without consent fields)
export const insertConsultationDbSchema = createInsertSchema(consultations).omit({
  id: true,
  createdAt: true,
});

// Schema for form validation (with consent fields)
export const insertConsultationSchema = insertConsultationDbSchema.extend({
  privacyConsent: z.boolean().refine(val => val === true, {
    message: "개인정보 수집·이용에 동의해주세요"
  }),
  marketingConsent: z.boolean().optional()
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;
export type InsertConsultation = z.infer<typeof insertConsultationSchema>;
export type InsertConsultationDb = z.infer<typeof insertConsultationDbSchema>;
export type Consultation = typeof consultations.$inferSelect;
