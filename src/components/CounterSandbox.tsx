import { useState } from 'react';

const STEP_OPTIONS = [1, 5, 10] as const;

export function CounterSandbox() {
  const [count, setCount] = useState(0);
  const [step, setStep] = useState<number>(1);

  return (
    <section className="panel" aria-labelledby="counter-heading">
      <div className="panel-header">
        <h2 id="counter-heading" className="panel-title">
          Sandbox de Estado
        </h2>
        <span className="panel-meta">React Hooks</span>
      </div>
      <p className="panel-description">
        Teste reatividade e Hot Module Replacement editando <code>src/App.tsx</code>.
      </p>

      <div className="counter-readout" aria-live="polite">
        <span id="counter-value" className="counter-value">
          {count}
        </span>
        <span className="counter-step-label">passo ±{step}</span>
      </div>

      <div className="counter-actions">
        <button
          id="counter-decrement"
          type="button"
          className="btn btn-secondary"
          onClick={() => setCount((value) => value - step)}
        >
          −{step}
        </button>
        <button
          id="counter-reset"
          type="button"
          className="btn btn-secondary"
          onClick={() => setCount(0)}
        >
          Zerar
        </button>
        <button
          id="counter-increment"
          type="button"
          className="btn btn-primary"
          onClick={() => setCount((value) => value + step)}
        >
          +{step}
        </button>
      </div>

      <div className="step-selector">
        <span className="panel-meta">Incremento</span>
        <div className="step-group" role="group" aria-label="Selecionar incremento">
          {STEP_OPTIONS.map((option) => (
            <button
              key={option}
              id={`step-option-${option}`}
              type="button"
              className="step-pill"
              aria-pressed={step === option}
              onClick={() => setStep(option)}
            >
              {option}x
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
