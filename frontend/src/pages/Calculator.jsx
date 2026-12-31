import { useState } from 'react';
import ClientLayout from '../components/ClientLayout';
import PageHead from '../components/PageHead';
import Alert from '../components/ui/Alert';
import Field from '../components/ui/Field';
import Icon from '../components/ui/Icon';

const currencyFormatter = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });

export default function Calculator() {
  const [precoDiaria, setPrecoDiaria] = useState('');
  const [numeroDias, setNumeroDias] = useState('');
  const [desconto, setDesconto] = useState('0');
  const [resultado, setResultado] = useState(null);
  const [erro, setErro] = useState('');

  function handleSubmit(e) {
    e.preventDefault();

    const preco = parseFloat(precoDiaria) || 0;
    const dias = parseInt(numeroDias, 10) || 0;
    const percentualDesconto = parseFloat(desconto) || 0;

    if (preco <= 0 || dias <= 0) {
      setErro('Por favor, preencha todos os campos obrigatórios com valores válidos.');
      return;
    }
    setErro('');

    const subtotal = preco * dias;
    const valorDesconto = (subtotal * percentualDesconto) / 100;
    const total = subtotal - valorDesconto;

    setResultado({ subtotal, valorDesconto, total, temDesconto: percentualDesconto > 0 });
  }

  function limparCalculadora() {
    setPrecoDiaria('');
    setNumeroDias('');
    setDesconto('0');
    setResultado(null);
    setErro('');
  }

  return (
    <ClientLayout>
      <PageHead
        title="Calculadora de Locação"
        subtitle="Estime o valor da sua locação de forma rápida e fácil"
      />

      <div className="split">
        <section className="sheet">
          <h2 className="sheet__title">Calcule o valor da locação</h2>
          <p className="sheet__subtitle">Preencha os campos abaixo para estimar o custo total</p>

          <form className="form" onSubmit={handleSubmit}>
            {erro && <Alert>{erro}</Alert>}

            <Field label="Preço da Diária (R$)">
              <input
                type="number"
                placeholder="Ex: 250.00"
                min="0"
                step="0.01"
                value={precoDiaria}
                onChange={(e) => setPrecoDiaria(e.target.value)}
                required
              />
            </Field>

            <div className="form-grid form-grid--2">
              <Field label="Número de Dias">
                <input
                  type="number"
                  placeholder="Ex: 5"
                  min="1"
                  value={numeroDias}
                  onChange={(e) => setNumeroDias(e.target.value)}
                  required
                />
              </Field>

              <Field
                label={
                  <>
                    Desconto (%) <span className="optional">(opcional)</span>
                  </>
                }
              >
                <input
                  type="number"
                  placeholder="Ex: 10"
                  min="0"
                  max="100"
                  step="0.01"
                  value={desconto}
                  onChange={(e) => setDesconto(e.target.value)}
                />
              </Field>
            </div>

            <button type="submit" className="btn btn--primary btn--block">
              Calcular
            </button>
          </form>
        </section>

        <div className="split__side">
          <div aria-live="polite">
            {resultado && (
              <section className="receipt on-dark">
                <h2>Resultado do Cálculo</h2>
                <dl>
                  <div>
                    <dt>Subtotal:</dt>
                    <dd>{currencyFormatter.format(resultado.subtotal)}</dd>
                  </div>
                  {resultado.temDesconto && (
                    <div>
                      <dt>Desconto:</dt>
                      <dd>{currencyFormatter.format(resultado.valorDesconto)}</dd>
                    </div>
                  )}
                  <div className="receipt__total">
                    <dt>Total:</dt>
                    <dd>{currencyFormatter.format(resultado.total)}</dd>
                  </div>
                </dl>
                <button type="button" className="btn btn--line btn--block" onClick={limparCalculadora}>
                  Limpar
                </button>
              </section>
            )}
          </div>

          <aside className="notes">
            <h2>
              <Icon name="lightbulb" /> Dicas
            </h2>
            <ul>
              <li>O cálculo é baseado no preço da diária multiplicado pelo número de dias</li>
              <li>Descontos podem ser aplicados para locações de longa duração</li>
              <li>Valores são estimados e podem variar conforme disponibilidade</li>
              <li>Consulte nossos carros disponíveis para ver os preços atualizados</li>
            </ul>
          </aside>
        </div>
      </div>
    </ClientLayout>
  );
}
