import { useState } from 'react';
import { useQuery, useMutation } from '@tanstack/react-query';
import {
  DndContext,
  DragEndEvent,
  DragOverlay,
  DragStartEvent,
  PointerSensor,
  useSensor,
  useSensors,
} from '@dnd-kit/core';
import KanbanColumn from '@/components/KanbanColumn';
import AddLeadDialog from '@/components/AddLeadDialog';
import EditLeadDialog from '@/components/EditLeadDialog';
import LeadCard, { type Lead } from '@/components/LeadCard';
import { queryClient, apiRequest } from '@/lib/queryClient';

const COLUMNS = [
  { id: 'contato-inicial', title: 'Contato Inicial' },
  { id: 'formulario-incompleto', title: 'Formulário Incompleto' },
  { id: 'aprovado', title: 'Aprovado' },
  { id: 'reprovado', title: 'Reprovado' },
  { id: 'marcacao-reuniao-incompleto', title: 'Marcação de Reunião Incompleto' },
  { id: 'marcacao-reuniao-completo', title: 'Marcação de Reunião Completo' },
  { id: 'consultor', title: 'Consultor' },
];

// Transform API lead data to frontend format
function transformLead(apiLead: any): Lead {
  return {
    id: apiLead.id,
    name: apiLead.name,
    phone: apiLead.phone,
    email: apiLead.email,
    value: parseFloat(apiLead.value),
    contactDate: apiLead.contactDate,
    status: apiLead.status,
  };
}

// Transform frontend lead to API format
function transformToApi(lead: any) {
  return {
    name: lead.name,
    phone: lead.phone,
    email: lead.email,
    value: lead.value.toString(),
    contactDate: lead.contactDate,
    status: lead.status,
  };
}

export default function KanbanBoard() {
  const [activeLead, setActiveLead] = useState<Lead | null>(null);
  const [editingLead, setEditingLead] = useState<Lead | null>(null);
  const [editDialogOpen, setEditDialogOpen] = useState(false);

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    })
  );

  // Fetch all leads
  const { data: leads = [], isLoading } = useQuery<Lead[]>({
    queryKey: ['/api/leads'],
    select: (data: any) => data.map(transformLead),
  });

  // Create lead mutation
  const createLeadMutation = useMutation({
    mutationFn: async (newLead: Omit<Lead, 'id'>) => {
      const res = await apiRequest('POST', '/api/leads', transformToApi(newLead));
      return await res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/leads'] });
    },
  });

  // Update lead mutation
  const updateLeadMutation = useMutation({
    mutationFn: async ({ id, data }: { id: string; data: Partial<Lead> }) => {
      const res = await apiRequest('PATCH', `/api/leads/${id}`, transformToApi(data));
      return await res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/leads'] });
    },
  });

  // Delete lead mutation
  const deleteLeadMutation = useMutation({
    mutationFn: async (id: string) => {
      await apiRequest('DELETE', `/api/leads/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/leads'] });
    },
  });

  const handleDragStart = (event: DragStartEvent) => {
    const lead = leads.find((l) => l.id === event.active.id);
    setActiveLead(lead || null);
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    
    if (!over) {
      setActiveLead(null);
      return;
    }

    const leadId = active.id as string;
    const newStatus = over.id as string;
    const lead = leads.find((l) => l.id === leadId);

    if (lead && lead.status !== newStatus) {
      updateLeadMutation.mutate({
        id: leadId,
        data: { status: newStatus },
      });
    }

    setActiveLead(null);
  };

  const handleAddLead = (newLead: Omit<Lead, 'id'>) => {
    createLeadMutation.mutate(newLead);
  };

  const handleEditLead = (lead: Lead) => {
    setEditingLead(lead);
    setEditDialogOpen(true);
  };

  const handleSaveLead = (updatedLead: Lead) => {
    updateLeadMutation.mutate({
      id: updatedLead.id,
      data: updatedLead,
    });
  };

  const handleDeleteLead = (id: string) => {
    deleteLeadMutation.mutate(id);
  };

  if (isLoading) {
    return (
      <div className="h-screen flex items-center justify-center">
        <div className="text-muted-foreground">Carregando...</div>
      </div>
    );
  }

  return (
    <div className="h-screen flex flex-col bg-background">
      <header className="h-16 border-b flex items-center justify-between px-6">
        <h1 className="text-xl font-semibold" data-testid="text-board-title">
          Funil de Vendas
        </h1>
        <AddLeadDialog onAdd={handleAddLead} columns={COLUMNS} />
      </header>

      <main className="flex-1 overflow-x-auto overflow-y-hidden">
        <DndContext
          sensors={sensors}
          onDragStart={handleDragStart}
          onDragEnd={handleDragEnd}
        >
          <div className="h-full p-6 flex gap-4">
            {COLUMNS.map((column) => (
              <KanbanColumn
                key={column.id}
                id={column.id}
                title={column.title}
                leads={leads.filter((lead) => lead.status === column.id)}
                onEditLead={handleEditLead}
                onDeleteLead={handleDeleteLead}
              />
            ))}
          </div>

          <DragOverlay>
            {activeLead ? (
              <div className="rotate-3 opacity-80">
                <LeadCard
                  lead={activeLead}
                  onEdit={() => {}}
                  onDelete={() => {}}
                />
              </div>
            ) : null}
          </DragOverlay>
        </DndContext>
      </main>

      <EditLeadDialog
        lead={editingLead}
        open={editDialogOpen}
        onOpenChange={setEditDialogOpen}
        onSave={handleSaveLead}
      />
    </div>
  );
}
