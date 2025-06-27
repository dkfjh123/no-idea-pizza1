import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertConsultationDbSchema } from "@shared/schema";
import { sendConsultationEmail } from "./email";
import { z } from "zod";

export async function registerRoutes(app: Express): Promise<Server> {
  
  // Create consultation request
  app.post("/api/consultations", async (req, res) => {
    try {
      console.log("Received consultation request:", req.body);
      const consultationData = insertConsultationDbSchema.parse(req.body);
      console.log("Validated consultation data:", consultationData);
      
      const consultation = await storage.createConsultation(consultationData);
      console.log("Created consultation:", consultation);
      
      // Send email notification
      const emailSent = await sendConsultationEmail({
        name: consultationData.name,
        phone: consultationData.phone,
        interest: consultationData.interest,
        message: consultationData.message
      });
      
      if (!emailSent) {
        console.log('이메일 발송 실패했지만 상담 신청은 정상 처리됨');
      }
      
      res.json(consultation);
    } catch (error) {
      console.error("Consultation creation error:", error);
      if (error instanceof z.ZodError) {
        res.status(400).json({ 
          message: "Validation failed", 
          errors: error.errors 
        });
      } else {
        res.status(500).json({ 
          message: "Failed to create consultation request",
          error: error instanceof Error ? error.message : "Unknown error"
        });
      }
    }
  });

  // Get all consultations (for admin purposes)
  app.get("/api/consultations", async (req, res) => {
    try {
      const consultations = await storage.getConsultations();
      res.json(consultations);
    } catch (error) {
      res.status(500).json({ 
        message: "Failed to retrieve consultations" 
      });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
