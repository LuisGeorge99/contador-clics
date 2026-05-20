import React, { useState } from "react";
import "./index.css";

const App: React.FC = () => {
  const [count, setCount] = useState<number>(0);

  const increment = () => setCount((c) => c + 1);
  const decrement = () => {
    setCount((c) => c - 1);
  };
  const reset = () => {
    setCount(0);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900 p-6">
      <div className="w-full max-w-md bg-white dark:bg-gray-800 shadow-md rounded-lg p-6">
        <h1 className="text-center text-2xl font-semibold mb-4 text-gray-900 dark:text-white">
          Contador de clics 
        </h1>

        <div className="text-center mb-4">
          <div
            className="text-6xl font-mono text-indigo-600 dark:text-indigo-300"
            aria-live="polite"
          >
            {count}
          </div>
        </div>

        <div className="flex justify-center gap-3 mb-4">
          <button
            onClick={decrement}
            disabled={count <= 0}
            className="px-4 py-2 bg-red-500 disabled:bg-red-200 disabled:cursor-not-allowed text-white rounded focus:outline-none focus:ring"
            aria-label="Decrementar"
          >
            -
          </button>
          <button
            onClick={increment}
            className="px-4 py-2 bg-green-500 text-white rounded focus:outline-none focus:ring"
            aria-label="Incrementar"
          >
            +
          </button>
          <button
            onClick={reset}
            disabled={count <= 0}
            className="px-4 py-2 bg-gray-300 text-gray-800 rounded focus:outline-none focus:ring disabled:cursor-not-allowed disabled:bg-gray-400"
            aria-label="Reiniciar"
          >
            Reiniciar
          </button>
        </div>
      </div>
    </div>
  );
};

export default App;
