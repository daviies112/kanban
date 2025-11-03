import AddLeadDialog from '../AddLeadDialog';

export default function AddLeadDialogExample() {
  const columns = [
    { id: 'contato-inicial', title: 'Contato Inicial' },
    { id: 'formulario-incompleto', title: 'Formulário Incompleto' },
    { id: 'aprovado', title: 'Aprovado' },
  ];

  return (
    <div className="p-6">
      <AddLeadDialog
        onAdd={(lead) => console.log('New lead:', lead)}
        columns={columns}
      />
    </div>
  );
}
