import { jsPDF } from 'jspdf';
import autoTable from 'jspdf-autotable';
import AdminLayout from '../../components/AdminLayout';
import { carsApi } from '../../api/carsApi';
import { usersApi } from '../../api/usersApi';
import '../../styles/tela_relatorio.css';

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

  doc.setFillColor(37, 99, 235);
  doc.rect(0, 0, 210, 30, 'F');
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
    headStyles: { fillColor: [37, 99, 235] },
  });

  doc.save('relatorio_frota_driveon.pdf');
}

async function gerarRelatorioClientes() {
  const clientes = await usersApi.listClients();

  if (!clientes.length) {
    alert('Não há clientes cadastrados no sistema para gerar o relatório.');
    return;
  }

  const doc = new jsPDF();

  doc.setFillColor(234, 88, 12);
  doc.rect(0, 0, 210, 30, 'F');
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
    headStyles: { fillColor: [234, 88, 12], textColor: 255, fontStyle: 'bold' },
    alternateRowStyles: { fillColor: [255, 247, 237] },
    margin: { top: 60 },
  });

  doc.save(`relatorio_clientes_${Date.now()}.pdf`);
}

export default function AdminReports() {
  async function handleGerar(tipo) {
    try {
      if (tipo === 'frota') {
        await gerarRelatorioFrota();
      } else {
        await gerarRelatorioClientes();
      }
    } catch (error) {
      console.error('Erro ao gerar relatório:', error);
      alert('Erro ao gerar relatório. Tente novamente.');
    }
  }

  return (
    <AdminLayout active="relatorios">
      <header className="header-saudacao">
        <h1 className="title-header">Central de Relatórios</h1>
        <p className="subtitle-header">Selecione o tipo de dado que deseja exportar para análise</p>
      </header>

      <div className="report-grid">
        <div className="report-card">
          <div className="report-icon icon-blue">
            <img src="/assets/icone_cars.png" alt="Frota" />
          </div>
          <h3>Relatório de Frota</h3>
          <p>Status atual dos veículos, quilometragem e necessidade de manutenção.</p>
          <button className="btn-generate blue" onClick={() => handleGerar('frota')}>
            Gerar PDF
          </button>
        </div>

        <div className="report-card">
          <div className="report-icon icon-orange">
            <img src="/assets/icone_profile.png" alt="Clientes" />
          </div>
          <h3>Histórico de Clientes</h3>
          <p>Listagem completa de usuários ativos, reservas concluídas e inadimplência.</p>
          <button className="btn-generate orange" onClick={() => handleGerar('clientes')}>
            Gerar PDF
          </button>
        </div>
      </div>
    </AdminLayout>
  );
}
