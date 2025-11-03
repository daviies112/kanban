import { useDroppable } from '@dnd-kit/core';
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable';
import { Users, DollarSign } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import LeadCard, { type Lead } from './LeadCard';

interface KanbanColumnProps {
  id: string;
  title: string;
  leads: Lead[];
  onEditLead: (lead: Lead) => void;
  onDeleteLead: (id: string) => void;
}

export default function KanbanColumn({ id, title, leads, onEditLead, onDeleteLead }: KanbanColumnProps) {
  const { setNodeRef, isOver } = useDroppable({
    id,
  });

  const totalValue = leads.reduce((sum, lead) => sum + lead.value, 0);

  return (
    <div className="flex-shrink-0 w-80" data-testid={`column-${id}`}>
      <div className="bg-card border border-card-border rounded-lg h-full flex flex-col">
        <div className="p-4 border-b border-card-border">
          <div className="flex items-center justify-between gap-2 mb-2">
            <h2 className="text-sm font-semibold uppercase tracking-wide" data-testid={`text-column-title-${id}`}>
              {title}
            </h2>
            <Badge variant="secondary" className="rounded-full" data-testid={`badge-count-${id}`}>
              <Users className="w-3 h-3 mr-1" />
              {leads.length}
            </Badge>
          </div>
          <div className="flex items-center gap-1.5 text-sm font-medium text-muted-foreground">
            <DollarSign className="w-4 h-4" />
            <span data-testid={`text-total-value-${id}`}>
              R$ {totalValue.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
            </span>
          </div>
        </div>

        <div
          ref={setNodeRef}
          className={`flex-1 p-3 space-y-3 overflow-y-auto min-h-[200px] ${
            isOver ? 'bg-accent/50' : ''
          }`}
          data-testid={`dropzone-${id}`}
        >
          <SortableContext items={leads.map(l => l.id)} strategy={verticalListSortingStrategy}>
            {leads.map((lead) => (
              <LeadCard
                key={lead.id}
                lead={lead}
                onEdit={onEditLead}
                onDelete={onDeleteLead}
              />
            ))}
          </SortableContext>
          {leads.length === 0 && (
            <div className="text-center text-sm text-muted-foreground py-8">
              Nenhum lead nesta coluna
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
