import type { ReactNode } from "react";
import "./Field.css";

interface FieldProps {
  label: string;
  htmlFor?: string;
  hint?: string;
  error?: string | null;
  hideLabel?: boolean;
  children: ReactNode;
}

export function Field({
  label,
  htmlFor,
  hint,
  error,
  hideLabel = false,
  children,
}: FieldProps) {
  return (
    <div className="field">
      <label
        htmlFor={htmlFor}
        className={hideLabel ? "sr-only" : "field__label"}
      >
        {label}
      </label>
      {children}
      {hint && <p className="field__hint">{hint}</p>}
      {error && (
        <p className="field__error" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
