import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { Phone, Mail, DollarSign, Calendar, Pencil, Trash2, GripVertical } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

export interface Lead {
  id: string;
  name: string;
  phone: string;
  email: string;
  value: number;
  contactDate: string;
  status: string;
}

interface LeadCardProps {
  lead: Lead;
  onEdit: (lead: Lead) => void;
  onDelete: (id: string) => void;
}

export default function LeadCard({ lead, onEdit, onDelete }: LeadCardProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: lead.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  return (
    <div ref={setNodeRef} style={style}>
      <Card 
        className="p-4 hover-elevate cursor-move overflow-visible" 
        data-testid={`card-lead-${lead.id}`}
      >
        <div className="flex items-start justify-between gap-2 mb-3">
          <h3 className="font-medium text-base flex-1" data-testid={`text-lead-name-${lead.id}`}>
            {lead.name}
          </h3>
          <div
            {...attributes}
            {...listeners}
            className="cursor-grab active:cursor-grabbing p-1 hover-elevate rounded"
            data-testid={`button-drag-${lead.id}`}
          >
            <GripVertical className="w-4 h-4 text-muted-foreground" />
          </div>
        </div>

        <div className="space-y-2 mb-3">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Phone className="w-3.5 h-3.5" />
            <span data-testid={`text-phone-${lead.id}`}>{lead.phone}</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Mail className="w-3.5 h-3.5" />
            <span className="truncate" data-testid={`text-email-${lead.id}`}>{lead.email}</span>
          </div>
        </div>

        <div className="flex items-center justify-between gap-2 mb-3 pb-3 border-b">
          <div className="flex items-center gap-1.5 text-sm font-semibold">
            <DollarSign className="w-4 h-4 text-primary" />
            <span data-testid={`text-value-${lead.id}`}>
              R$ {lead.value.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
            </span>
          </div>
          <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <Calendar className="w-3.5 h-3.5" />
            <span data-testid={`text-date-${lead.id}`}>
              {new Date(lead.contactDate).toLocaleDateString('pt-BR')}
            </span>
          </div>
        </div>

        <div className="flex items-center justify-end gap-1">
          <Button
            size="icon"
            variant="ghost"
            onClick={() => onEdit(lead)}
            className="h-8 w-8"
            data-testid={`button-edit-${lead.id}`}
          >
            <Pencil className="w-3.5 h-3.5" />
          </Button>
          <Button
            size="icon"
            variant="ghost"
            onClick={() => onDelete(lead.id)}
            className="h-8 w-8 text-destructive hover:text-destructive"
            data-testid={`button-delete-${lead.id}`}
          >
            <Trash2 className="w-3.5 h-3.5" />
          </Button>
        </div>
      </Card>
    </div>
  );
}
