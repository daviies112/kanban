import { type Lead, type InsertLead } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // Leads
  getAllLeads(): Promise<Lead[]>;
  getLead(id: string): Promise<Lead | undefined>;
  createLead(lead: InsertLead): Promise<Lead>;
  updateLead(id: string, lead: Partial<InsertLead>): Promise<Lead | undefined>;
  deleteLead(id: string): Promise<boolean>;
}

export class MemStorage implements IStorage {
  private leads: Map<string, Lead>;

  constructor() {
    this.leads = new Map();
    
    // Initialize with some sample data
    const sampleLeads: Lead[] = [
      {
        id: '1',
        name: 'Maria Silva',
        phone: '(11) 98765-4321',
        email: 'maria.silva@email.com',
        value: '5000.00',
        contactDate: '2024-11-01',
        status: 'contato-inicial',
      },
      {
        id: '2',
        name: 'João Santos',
        phone: '(21) 99876-5432',
        email: 'joao.santos@email.com',
        value: '7500.00',
        contactDate: '2024-11-02',
        status: 'contato-inicial',
      },
      {
        id: '3',
        name: 'Ana Costa',
        phone: '(31) 97654-3210',
        email: 'ana.costa@email.com',
        value: '3200.00',
        contactDate: '2024-10-28',
        status: 'formulario-incompleto',
      },
      {
        id: '4',
        name: 'Carlos Oliveira',
        phone: '(41) 96543-2109',
        email: 'carlos.oliveira@email.com',
        value: '12000.00',
        contactDate: '2024-10-25',
        status: 'aprovado',
      },
      {
        id: '5',
        name: 'Beatriz Almeida',
        phone: '(51) 95432-1098',
        email: 'beatriz.almeida@email.com',
        value: '8500.00',
        contactDate: '2024-10-30',
        status: 'marcacao-reuniao-completo',
      },
    ];

    sampleLeads.forEach(lead => {
      this.leads.set(lead.id, lead);
    });
  }

  async getAllLeads(): Promise<Lead[]> {
    return Array.from(this.leads.values());
  }

  async getLead(id: string): Promise<Lead | undefined> {
    return this.leads.get(id);
  }

  async createLead(insertLead: InsertLead): Promise<Lead> {
    const id = randomUUID();
    const lead: Lead = { ...insertLead, id };
    this.leads.set(id, lead);
    return lead;
  }

  async updateLead(id: string, updates: Partial<InsertLead>): Promise<Lead | undefined> {
    const lead = this.leads.get(id);
    if (!lead) return undefined;

    const updatedLead: Lead = { ...lead, ...updates };
    this.leads.set(id, updatedLead);
    return updatedLead;
  }

  async deleteLead(id: string): Promise<boolean> {
    return this.leads.delete(id);
  }
}

export const storage = new MemStorage();
