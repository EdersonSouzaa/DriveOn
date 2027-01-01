import { useState } from 'react';
import { jsPDF } from 'jspdf';
import autoTable from 'jspdf-autotable';
import AdminLayout from '../../components/AdminLayout';
import PageHead from '../../components/PageHead';
import Alert from '../../components/ui/Alert';
import Icon from '../../components/ui/Icon';
import { carsApi } from '../../api/carsApi';
import { usersApi } from '../../api/usersApi';

// Cores do Design System em RGB, formato exigido pelo jsPDF
const BRAND = [18, 28, 63];
const ACCENT = [165, 225, 228];
const MIST = [244, 246, 250];

const STATUS_LABEL = {
  DISPONIVEL: 'Disponível',
  ALUGADO: 'Alugado',
  MANUTENCAO: 'Manutenção',
  INATIVO: 'Inativo',
};

function formatarTelefone(telefone) {
  if (!telefone) return 'Não informado';
  const t = telefone.replace(/\D/g, '');
  if (t.length === 11) return `(${t.slice(0, 2)}) ${t.slice(2, 7)}-${t.slice(7)}`;
  if (t.length === 10) return `(${t.slice(0, 2)}) ${t.slice(2, 6)}-${t.slice(6)}`;
  return telefone;
}

async function gerarRelatorioFrota() {
  const cars = await carsApi.list();
  const doc = new jsPDF();

  doc.setFillColor(...BRAND);
  doc.rect(0, 0, 210, 30, 'F');
  doc.setFillColor(...ACCENT);
  doc.rect(0, 30, 210, 1.5, 'F');
  doc.setTextColor(255);
  doc.setFontSize(18);
  doc.text('DriveOn - Relatório de Frota', 14, 20);

  autoTable(doc, {
    startY: 40,
    head: [['Modelo', 'Placa', 'Categoria', 'Preço / Dia', 'Status']],
    body: cars.map((c) => [
      c.nome,
      c.placa,
      c.categoria,
      `R$ ${Number(c.precoDiaria).toFixed(2)}`,
      STATUS_LABEL[c.status] || c.status,
    ]),
    theme: 'grid',
    headStyles: { fillColor: BRAND },
    alternateRowStyles: { fillColor: MIST },
  });

  doc.save('relatorio_frota_driveon.pdf');
}

// Devolve uma mensagem quando não há o que exportar.
async function gerarRelatorioClientes() {
  const clientes = await usersApi.listClients();

  if (!clientes.length) {
    return 'Não há clientes cadastrados no sistema para gerar o relatório.';
  }

  const doc = new jsPDF();

  doc.setFillColor(...BRAND);
  doc.rect(0, 0, 210, 30, 'F');
  doc.setFillColor(...ACCENT);
  doc.rect(0, 30, 210, 1.5, 'F');
  doc.setTextColor(255);
  doc.setFontSize(18);
  doc.text('DriveOn - Histórico de Clientes', 14, 20);
  doc.setFontSize(10);
  doc.text(`Gerado em: ${new Date().toLocaleString('pt-BR')}`, 150, 20);

  doc.setTextColor(0);
  doc.setFontSize(12);
  doc.text('Listagem Oficial de Usuários', 14, 45);
  doc.setFontSize(10);
  doc.text(`Total de registros encontrados: ${clientes.length}`, 14, 52);

  autoTable(doc, {
    startY: 60,
    head: [['Nome', 'E-mail', 'Telefone', 'Status']],
    body: clientes.map((c) => [c.nome || 'N/A', c.email || 'N/A', formatarTelefone(c.telefone), 'Ativo']),
    theme: 'grid',
    headStyles: { fillColor: BRAND, textColor: 255, fontStyle: 'bold' },
    alternateRowStyles: { fillColor: MIST },
    margin: { top: 60 },
  });

  doc.save(`relatorio_clientes_${Date.now()}.pdf`);
  return '';
}

export default function AdminReports() {
  const [aviso, setAviso] = useState('');
  const [gerando, setGerando] = useState('');

  async function handleGerar(tipo) {
    setAviso('');
    setGerando(tipo);
    try {
      if (tipo === 'frota') {
        await gerarRelatorioFrota();
      } else {
        setAviso(await gerarRelatorioClientes());
      }
    } catch (error) {
      console.error('Erro ao gerar relatório:', error);
      setAviso('Erro ao gerar relatório. Tente novamente.');
    } finally {
      setGerando('');
    }
  }

  return (
    <AdminLayout>
      <PageHead
        title="Central de Relatórios"
        subtitle="Selecione o tipo de dado que deseja exportar para análise"
      />

      {aviso && <Alert>{aviso}</Alert>}

      <div className="reports">
        <section className="report" data-reveal="up">
          <Icon name="car" size={32} />
          <h2>Relatório de Frota</h2>
          <p>Status atual dos veículos, quilometragem e necessidade de manutenção.</p>
          <button
            type="button"
            className="btn btn--line"
            disabled={gerando === 'frota'}
            onClick={() => handleGerar('frota')}
          >
            Gerar PDF
          </button>
        </section>

        <section className="report" data-reveal="up" style={{ '--i': 2 }}>
          <Icon name="users" size={32} />
          <h2>Histórico de Clientes</h2>
          <p>Listagem completa de usuários ativos, reservas concluídas e inadimplência.</p>
          <button
            type="button"
            className="btn btn--line"
            disabled={gerando === 'clientes'}
            onClick={() => handleGerar('clientes')}
          >
            Gerar PDF
          </button>
        </section>
      </div>
    </AdminLayout>
  );
}
