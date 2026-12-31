import { useId, useLayoutEffect, useRef } from 'react';
import Icon from './Icon';

// <dialog> nativo: prende o foco, fecha com Esc e devolve o foco ao fechar.
export default function Modal({ title, kicker, variant = '', media, onClose, children }) {
  const ref = useRef(null);
  const titleId = useId();

  useLayoutEffect(() => {
    const dialog = ref.current;
    dialog.showModal();
    return () => dialog.close();
  }, []);

  return (
    <dialog
      ref={ref}
      className={`modal ${variant && `modal--${variant}`}`}
      aria-labelledby={titleId}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onMouseDown={(e) => {
        if (e.target === ref.current) onClose();
      }}
    >
      {media && <div className="modal__media">{media}</div>}
      <div className="modal__inner">
        <header className="modal__head">
          <div>
            {kicker && <p className="modal__kicker">{kicker}</p>}
            <h2 id={titleId}>{title}</h2>
          </div>
          <button type="button" className="icon-btn" aria-label="Fechar" onClick={onClose}>
            <Icon name="close" />
          </button>
        </header>
        {children}
      </div>
    </dialog>
  );
}
