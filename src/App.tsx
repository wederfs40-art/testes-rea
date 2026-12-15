import './App.css';
import { ChecklistPanel } from './components/ChecklistPanel';
import { CounterSandbox } from './components/CounterSandbox';

const STACK_ITEMS = ['React 19', 'TypeScript', 'Vite'] as const;

export function App() {
  return (
    <div className="app-shell">
      <header className="app-header">
        <div className="app-brand">
          <h1 className="app-title">Teste-rea</h1>
          <p className="app-subtitle">
            Ambiente inicial React + TypeScript configurado e pronto para evoluir seus experimentos
            e novas telas.
          </p>
        </div>

        <ul className="stack-list" aria-label="Tecnologias do projeto">
          {STACK_ITEMS.map((item) => (
            <li key={item} className="stack-tag">
              {item}
            </li>
          ))}
        </ul>
      </header>

      <main className="workspace-grid">
        <ChecklistPanel />
        <CounterSandbox />
      </main>

      <footer className="app-footer">
        <span>
          Ponto de entrada: <code>src/App.tsx</code>
        </span>
        <span>
          Scripts: <code>npm run dev</code> · <code>npm run build</code>
        </span>
      </footer>
    </div>
  );
}

export default App;
