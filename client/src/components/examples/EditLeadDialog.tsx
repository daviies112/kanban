import { useState } from 'react';
import EditLeadDialog from '../EditLeadDialog';
import { Button } from '@/components/ui/button';

export default function EditLeadDialogExample() {
  const [open, setOpen] = useState(false);
  const mockLead = {
    id: '1',
    name: 'Ana Costa',
    phone: '(11) 98765-4321',
    email: 'ana@email.com',
    value: 8500,
    contactDate: '2024-11-01',
    status: 'aprovado',
  };

  return (
    <div className="p-6">
      <Button onClick={() => setOpen(true)}>Abrir Editor</Button>
      <EditLeadDialog
        lead={mockLead}
        open={open}
        onOpenChange={setOpen}
        onSave={(lead) => console.log('Save lead:', lead)}
      />
    </div>
  );
}
