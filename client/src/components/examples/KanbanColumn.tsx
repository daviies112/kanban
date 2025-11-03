import { DndContext } from '@dnd-kit/core';
import KanbanColumn from '../KanbanColumn';

export default function KanbanColumnExample() {
  const mockLeads = [
    {
      id: '1',
      name: 'Maria Santos',
      phone: '(11) 98765-4321',
      email: 'maria@email.com',
      value: 3500,
      contactDate: '2024-11-01',
      status: 'contato-inicial',
    },
    {
      id: '2',
      name: 'Pedro Oliveira',
      phone: '(21) 99876-5432',
      email: 'pedro@email.com',
      value: 7500,
      contactDate: '2024-11-02',
      status: 'contato-inicial',
    },
  ];

  return (
    <DndContext>
      <div className="p-6">
        <KanbanColumn
          id="contato-inicial"
          title="Contato Inicial"
          leads={mockLeads}
          onEditLead={(lead) => console.log('Edit:', lead)}
          onDeleteLead={(id) => console.log('Delete:', id)}
        />
      </div>
    </DndContext>
  );
}
