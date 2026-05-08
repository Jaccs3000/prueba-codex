import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:4000/api';

const operationLabels = {
  add: 'Suma',
  subtract: 'Resta',
  multiply: 'Multiplicacion',
  divide: 'Division'
};

export default function HistoryPage() {
  const [history, setHistory] = useState([]);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function loadHistory() {
      try {
        const response = await fetch(`${API_URL}/history`);
        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || 'No se pudo cargar el historial.');
        }

        setHistory(data);
      } catch (requestError) {
        setError(requestError.message);
      } finally {
        setIsLoading(false);
      }
    }

    loadHistory();
  }, []);

  return (
    <section className="rounded-lg bg-white p-5 shadow-sm ring-1 ring-slate-200 sm:p-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-2xl font-bold">Historial de operaciones</h2>
          <p className="mt-1 text-sm text-slate-500">Ultimos 50 calculos guardados en SQLite.</p>
        </div>
        <Link
          className="rounded-md bg-blue-700 px-4 py-3 text-center text-sm font-bold text-white transition hover:bg-blue-800"
          to="/"
        >
          Nueva operacion
        </Link>
      </div>

      {isLoading ? <p className="mt-6 text-slate-500">Cargando historial...</p> : null}

      {error ? (
        <p className="mt-6 rounded-md border border-red-200 bg-red-50 px-3 py-2 text-sm font-medium text-red-700">
          {error}
        </p>
      ) : null}

      {!isLoading && !error && history.length === 0 ? (
        <p className="mt-6 rounded-md bg-slate-50 px-4 py-6 text-center text-slate-500">
          Aun no hay operaciones registradas.
        </p>
      ) : null}

      {history.length > 0 ? (
        <div className="mt-6 overflow-hidden rounded-lg border border-slate-200">
          <div className="hidden grid-cols-5 bg-slate-100 px-4 py-3 text-sm font-bold text-slate-600 md:grid">
            <span>Numero 1</span>
            <span>Operacion</span>
            <span>Numero 2</span>
            <span>Resultado</span>
            <span>Fecha</span>
          </div>

          <ul className="divide-y divide-slate-200">
            {history.map((item) => (
              <li key={item.id} className="grid gap-2 px-4 py-4 text-sm md:grid-cols-5 md:items-center">
                <span className="font-semibold">{item.numberOne}</span>
                <span>{operationLabels[item.operation] || item.operation}</span>
                <span>{item.numberTwo}</span>
                <span className="font-bold text-blue-700">{item.result}</span>
                <span className="text-slate-500">{new Date(item.createdAt).toLocaleString()}</span>
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </section>
  );
}
