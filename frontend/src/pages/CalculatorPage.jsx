import { useState } from 'react';
import { Link } from 'react-router-dom';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:4000/api';

const operations = [
  { value: 'add', label: 'Suma' },
  { value: 'subtract', label: 'Resta' },
  { value: 'multiply', label: 'Multiplicacion' },
  { value: 'divide', label: 'Division' }
];

export default function CalculatorPage() {
  const [form, setForm] = useState({ numberOne: '', numberTwo: '', operation: 'add' });
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  function updateField(event) {
    const { name, value } = event.target;
    setForm((currentForm) => ({ ...currentForm, [name]: value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError('');
    setResult(null);

    if (form.numberOne === '' || form.numberTwo === '') {
      setError('Completa ambos numeros antes de calcular.');
      return;
    }

    setIsLoading(true);

    try {
      const response = await fetch(`${API_URL}/calculate`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
      });
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'No se pudo calcular el resultado.');
      }

      setResult(data);
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <section className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
      <form onSubmit={handleSubmit} className="rounded-lg bg-white p-5 shadow-sm ring-1 ring-slate-200 sm:p-6">
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="flex flex-col gap-2 text-sm font-semibold text-slate-700">
            Numero 1
            <input
              className="rounded-md border border-slate-300 bg-white px-3 py-3 text-base outline-none transition focus:border-blue-600 focus:ring-4 focus:ring-blue-100"
              name="numberOne"
              type="number"
              step="any"
              value={form.numberOne}
              onChange={updateField}
              placeholder="Ej. 25"
            />
          </label>

          <label className="flex flex-col gap-2 text-sm font-semibold text-slate-700">
            Numero 2
            <input
              className="rounded-md border border-slate-300 bg-white px-3 py-3 text-base outline-none transition focus:border-blue-600 focus:ring-4 focus:ring-blue-100"
              name="numberTwo"
              type="number"
              step="any"
              value={form.numberTwo}
              onChange={updateField}
              placeholder="Ej. 5"
            />
          </label>
        </div>

        <label className="mt-5 flex flex-col gap-2 text-sm font-semibold text-slate-700">
          Operacion
          <select
            className="rounded-md border border-slate-300 bg-white px-3 py-3 text-base outline-none transition focus:border-blue-600 focus:ring-4 focus:ring-blue-100"
            name="operation"
            value={form.operation}
            onChange={updateField}
          >
            {operations.map((operation) => (
              <option key={operation.value} value={operation.value}>
                {operation.label}
              </option>
            ))}
          </select>
        </label>

        {error ? (
          <p className="mt-4 rounded-md border border-red-200 bg-red-50 px-3 py-2 text-sm font-medium text-red-700">
            {error}
          </p>
        ) : null}

        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <button
            className="rounded-md bg-blue-700 px-5 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-blue-800 disabled:cursor-not-allowed disabled:bg-slate-400"
            type="submit"
            disabled={isLoading}
          >
            {isLoading ? 'Calculando...' : 'Calcular'}
          </button>

          <Link
            className="rounded-md border border-slate-300 bg-white px-5 py-3 text-center text-sm font-bold text-slate-700 transition hover:border-slate-500 hover:text-slate-950"
            to="/history"
          >
            Ver historial
          </Link>
        </div>
      </form>

      <aside className="rounded-lg bg-slate-950 p-5 text-white shadow-sm sm:p-6">
        <p className="text-sm font-semibold uppercase tracking-[0.16em] text-blue-200">Resultado</p>
        <div className="mt-6 flex min-h-48 items-center justify-center rounded-lg border border-white/10 bg-white/5 p-6 text-center">
          {result ? (
            <div>
              <p className="text-sm text-slate-300">{result.operationLabel}</p>
              <p className="mt-3 break-words text-5xl font-black">{result.result}</p>
            </div>
          ) : (
            <p className="max-w-xs text-slate-300">Ingresa dos numeros, elige una operacion y calcula.</p>
          )}
        </div>
      </aside>
    </section>
  );
}
