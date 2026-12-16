import { useEffect, useId, useState } from 'react';
import { Search, X } from 'lucide-react';
import { useDebounce } from '../hooks/useDebounce.js';
import { SEARCH_DEBOUNCE_MS } from '../config/api.js';
import './FormFields.css';

/**
 * Campo de busca com "debounce": o texto é digitado livremente e só é enviado
 * (onChange) quando o usuário para de digitar por alguns milissegundos.
 */
export default function SearchInput({ label, placeholder, value, onChange }) {
  const id = useId();
  const [text, setText] = useState(value);
  const debouncedText = useDebounce(text, SEARCH_DEBOUNCE_MS);

  // Se o valor mudar por fora (ex.: "Limpar filtros" ou botão voltar), sincroniza o campo.
  useEffect(() => {
    setText(value);
  }, [value]);

  useEffect(() => {
    const normalized = debouncedText.trim();
    if (normalized !== value) onChange(normalized);
    // Dispara apenas quando o texto "assenta"; por isso value/onChange
    // ficam fora da lista de dependências de propósito.
  }, [debouncedText]);

  return (
    <div className="field field--grow">
      <label className="field__label" htmlFor={id}>
        {label}
      </label>
      <div className="field__control">
        <Search className="field__icon" size={18} aria-hidden="true" />
        <input
          id={id}
          type="search"
          className="field__input field__input--with-icon"
          placeholder={placeholder}
          value={text}
          onChange={(event) => setText(event.target.value)}
          autoComplete="off"
          spellCheck="false"
        />
        {text && (
          <button
            type="button"
            className="field__clear"
            onClick={() => {
              setText('');
              onChange('');
            }}
            aria-label="Limpar busca"
          >
            <X size={16} aria-hidden="true" />
          </button>
        )}
      </div>
    </div>
  );
}
