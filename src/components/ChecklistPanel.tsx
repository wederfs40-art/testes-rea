import { useState, type FormEvent } from 'react';

export interface ChecklistItem {
  id: string;
  title: string;
  done: boolean;
}

const DEFAULT_ITEMS: ChecklistItem[] = [
  { id: 'setup-1', title: 'Clonar repositório em D:\\weder\\IAs\\Antigravit\\testes-rea', done: false },
  { id: 'setup-2', title: 'Executar npm install e npm run dev', done: false },
  { id: 'setup-3', title: 'Criar primeiro componente personalizado em src/', done: false },
];

export function ChecklistPanel() {
  const [items, setItems] = useState<ChecklistItem[]>(DEFAULT_ITEMS);
  const [draft, setDraft] = useState('');

  const completedCount = items.filter((item) => item.done).length;

  function handleAdd(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmed = draft.trim();
    if (!trimmed) return;

    const newItem: ChecklistItem = {
      id: `item-${Date.now()}`,
      title: trimmed,
      done: false,
    };

    setItems((current) => [newItem, ...current]);
    setDraft('');
  }

  function handleToggle(id: string) {
    setItems((current) =>
      current.map((item) => (item.id === id ? { ...item, done: !item.done } : item)),
    );
  }

  function handleRemove(id: string) {
    setItems((current) => current.filter((item) => item.id !== id));
  }

  return (
    <section className="panel" aria-labelledby="checklist-heading">
      <div className="panel-header">
        <h2 id="checklist-heading" className="panel-title">
          Checklist do Projeto
        </h2>
        <span className="panel-meta">
          {completedCount}/{items.length} concluídas
        </span>
      </div>
      <p className="panel-description">
        Organize ideias e próximos passos diretamente enquanto desenvolve no <code>Teste-rea</code>.
      </p>

      <form className="task-form" onSubmit={handleAdd}>
        <input
          id="new-task-input"
          className="task-input"
          type="text"
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          placeholder="Adicionar nova tarefa ou teste..."
          aria-label="Nova tarefa"
        />
        <button id="add-task-button" className="btn btn-primary" type="submit">
          Adicionar
        </button>
      </form>

      {items.length === 0 ? (
        <p className="empty-state">Nenhuma tarefa pendente. Adicione um item acima para começar.</p>
      ) : (
        <ul className="task-list">
          {items.map((item) => (
            <li key={item.id} className="task-item" data-done={item.done}>
              <label className="task-label">
                <input
                  id={`toggle-${item.id}`}
                  className="task-checkbox"
                  type="checkbox"
                  checked={item.done}
                  onChange={() => handleToggle(item.id)}
                />
                <span className="task-text">{item.title}</span>
              </label>
              <button
                id={`remove-${item.id}`}
                type="button"
                className="btn btn-ghost"
                onClick={() => handleRemove(item.id)}
                aria-label={`Remover ${item.title}`}
              >
                Remover
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
