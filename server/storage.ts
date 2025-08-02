import { users, consultations, type User, type InsertUser, type Consultation, type InsertConsultationDb } from "@shared/schema";
import { drizzle } from 'drizzle-orm/postgres-js';
import postgres from 'postgres';
import { eq, desc } from 'drizzle-orm';

export interface IStorage {
  getUser(id: number): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  createConsultation(consultation: InsertConsultationDb): Promise<Consultation>;
  getConsultations(): Promise<Consultation[]>;
}

export class PostgresStorage implements IStorage {
  private db;

  constructor() {
    if (!process.env.DATABASE_URL) {
      throw new Error("DATABASE_URL environment variable is required");
    }
    const sql = postgres(process.env.DATABASE_URL);
    this.db = drizzle(sql);
  }

  async getUser(id: number): Promise<User | undefined> {
    const result = await this.db.select().from(users).where(eq(users.id, id)).limit(1);
    return result[0];
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const result = await this.db.select().from(users).where(eq(users.username, username)).limit(1);
    return result[0];
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const result = await this.db.insert(users).values(insertUser).returning();
    return result[0];
  }

  async createConsultation(insertConsultation: InsertConsultationDb): Promise<Consultation> {
    const result = await this.db.insert(consultations).values(insertConsultation).returning();
    return result[0];
  }

  async getConsultations(): Promise<Consultation[]> {
    const result = await this.db.select().from(consultations).orderBy(desc(consultations.createdAt));
    return result;
  }
}

export const storage = new PostgresStorage();
