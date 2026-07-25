import { useState } from 'react';
import ClientLayout from '../components/ClientLayout';
import '../styles/tela_calculadora.css';

const currencyFormatter = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });

export default function Calculator() {
  const [precoDiaria, setPrecoDiaria] = useState('');
  const [numeroDias, setNumeroDias] = useState('');
  const [desconto, setDesconto] = useState('0');
  const [resultado, setResultado] = useState(null);

  function handleSubmit(e) {
    e.preventDefault();

    const preco = parseFloat(precoDiaria) || 0;
    const dias = parseInt(numeroDias, 10) || 0;
    const percentualDesconto = parseFloat(desconto) || 0;

    if (preco <= 0 || dias <= 0) {
      alert('Por favor, preencha todos os campos obrigatórios com valores válidos.');
      return;
    }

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
  }

  return (
    <ClientLayout active="calculadora">
      <div className="header-saudacao">
        <h2 className="title-header">Calculadora de Locação</h2>
        <p className="subtitle-header">Estime o valor da sua locação de forma rápida e fácil</p>
      </div>

      <div className="calculadora-container">
        <div className="calculadora-card">
          <div className="calculadora-header">
            <div className="icon-box-calc">
              <img src="/assets/calculator2.png" alt="calculadora" width="30" height="30" />
            </div>
            <div className="calculadora-title-group">
              <h3>Calcule o valor da locação</h3>
              <p>Preencha os campos abaixo para estimar o custo total</p>
            </div>
          </div>

          <form className="calculadora-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="preco-diaria">Preço da Diária (R$)</label>
              <input
                type="number"
                id="preco-diaria"
                placeholder="Ex: 250.00"
                min="0"
                step="0.01"
                value={precoDiaria}
                onChange={(e) => setPrecoDiaria(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="numero-dias">Número de Dias</label>
              <input
                type="number"
                id="numero-dias"
                placeholder="Ex: 5"
                min="1"
                value={numeroDias}
                onChange={(e) => setNumeroDias(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="desconto">
                Desconto (%) <span className="optional">(opcional)</span>
              </label>
              <input
                type="number"
                id="desconto"
                placeholder="Ex: 10"
                min="0"
                max="100"
                step="0.01"
                value={desconto}
                onChange={(e) => setDesconto(e.target.value)}
              />
            </div>

            <button type="submit" className="btn-calcular">
              Calcular
            </button>
          </form>

          {resultado && (
            <div className="resultado-container">
              <div className="resultado-header">
                <h4>Resultado do Cálculo</h4>
              </div>
              <div className="resultado-content">
                <div className="resultado-item">
                  <span className="resultado-label">Subtotal:</span>
                  <span className="resultado-value">{currencyFormatter.format(resultado.subtotal)}</span>
                </div>
                {resultado.temDesconto && (
                  <div className="resultado-item">
                    <span className="resultado-label">Desconto:</span>
                    <span className="resultado-value desconto-value">
                      {currencyFormatter.format(resultado.valorDesconto)}
                    </span>
                  </div>
                )}
                <div className="resultado-item resultado-total">
                  <span className="resultado-label">Total:</span>
                  <span className="resultado-value total-value">
                    {currencyFormatter.format(resultado.total)}
                  </span>
                </div>
              </div>
              <button type="button" className="btn-limpar" onClick={limparCalculadora}>
                Limpar
              </button>
            </div>
          )}
        </div>

        <div className="info-card">
          <h4>💡 Dicas</h4>
          <ul>
            <li>O cálculo é baseado no preço da diária multiplicado pelo número de dias</li>
            <li>Descontos podem ser aplicados para locações de longa duração</li>
            <li>Valores são estimados e podem variar conforme disponibilidade</li>
            <li>Consulte nossos carros disponíveis para ver os preços atualizados</li>
          </ul>
        </div>
      </div>
    </ClientLayout>
  );
}
