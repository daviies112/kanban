import { DndContext } from '@dnd-kit/core';
import LeadCard from '../LeadCard';

export default function LeadCardExample() {
  const mockLead = {
    id: '1',
    name: 'João Silva',
    phone: '(11) 98765-4321',
    email: 'joao.silva@email.com',
    value: 5000,
    contactDate: '2024-11-01',
    status: 'contato-inicial',
  };

  return (
    <DndContext>
      <div className="p-6 max-w-sm">
        <LeadCard
          lead={mockLead}
          onEdit={(lead) => console.log('Edit lead:', lead)}
          onDelete={(id) => console.log('Delete lead:', id)}
        />
      </div>
    </DndContext>
  );
}
