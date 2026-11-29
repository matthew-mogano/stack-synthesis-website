export default function Field({ id, label, optional, error, children }) {
  return (
    <div className="field">
      <label htmlFor={id}>{label}{optional && <span> (optional)</span>}</label>
      {children}
      {error !== undefined && <p className="field__help" id={`${id}-help`} aria-live="polite">{error}</p>}
    </div>
  );
}
