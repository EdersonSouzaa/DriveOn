// Situação do veículo: a forma em "D" da marca, cheia quando disponível e vazada nos demais casos.
const STATUS = {
  DISPONIVEL: { label: 'Disponível', tone: 'on' },
  ALUGADO: { label: 'Alugado', tone: 'busy' },
  MANUTENCAO: { label: 'Manutenção', tone: 'warn' },
  INATIVO: { label: 'Inativo', tone: 'off' },
};

export default function Status({ value }) {
  const { label, tone } = STATUS[value] || { label: value, tone: 'off' };
  return (
    <span className={`status status--${tone}`}>
      <span className="status__key" aria-hidden="true" />
      {label}
    </span>
  );
}
