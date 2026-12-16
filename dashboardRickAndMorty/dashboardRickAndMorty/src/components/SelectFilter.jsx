import { useId } from 'react';
import './FormFields.css';

// Lista suspensa genérica. "options" segue o formato [{ value, label }].
export default function SelectFilter({ label, value, options, onChange }) {
  const id = useId();
  return (
    <div className="field">
      <label className="field__label" htmlFor={id}>
        {label}
      </label>
      <div className="field__control">
        <select
          id={id}
          className={`field__input field__select${value ? ' is-active' : ''}`}
          value={value}
          onChange={(event) => onChange(event.target.value)}
        >
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}
