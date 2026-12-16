import { useEffect, useState } from 'react';

// Devolve "value" somente depois que ele parar de mudar por "delay" milissegundos.
export function useDebounce(value, delay) {
  const [debounced, setDebounced] = useState(value);

  useEffect(() => {
    const timer = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(timer);
  }, [value, delay]);

  return debounced;
}
