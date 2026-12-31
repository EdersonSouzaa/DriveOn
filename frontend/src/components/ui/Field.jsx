import { cloneElement, useId } from 'react';

// Liga label e controle (input ou select) e aplica o estilo padrão.
export default function Field({ label, className = '', icon, suffix, children }) {
  const autoId = useId();
  const id = children.props.id || autoId;
  const control = cloneElement(children, { id, className: 'control' });

  return (
    <div className={`field ${className}`}>
      <label htmlFor={id}>{label}</label>
      {icon || suffix ? (
        <div className="control-wrap">
          {icon}
          {control}
          {suffix && <span className="control-wrap__suffix">{suffix}</span>}
        </div>
      ) : (
        control
      )}
    </div>
  );
}
