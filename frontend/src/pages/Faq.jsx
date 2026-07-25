import { useState } from 'react';
import ClientLayout from '../components/ClientLayout';
import '../styles/tela_duvidas.css';

const FAQS = [
  {
    pergunta: 'Quais documentos preciso para alugar um carro ?',
    resposta: (
      <>
        <p>
          Para efetuar a locação e a retirada do veículo, são obrigatórios os seguintes documentos
          e condições:
        </p>
        <p>&bull; Carteira Nacional de Habilitação (CNH) válida, original e definitiva (permissão não é aceita).</p>
        <p>&bull; Carteira de Identidade (RG) ou outro documento de identificação oficial com foto (como passaporte).</p>
        <p>&bull; Cartão de Crédito em nome do locatário (para o bloqueio da caução de segurança).</p>
      </>
    ),
  },
  {
    pergunta: 'Qual a idade mínima para alugar ?',
    resposta: (
      <p>
        A idade mínima para alugar é de 21 anos. Além disso, o motorista deve possuir a Carteira
        Nacional de Habilitação (CNH) há, no mínimo, dois anos. Para motoristas com menos de 21
        anos, é geralmente exigida uma Taxa de Motorista Jovem, se a política permitir.
      </p>
    ),
  },
  {
    pergunta: 'Posso devolver o carro em local diferente ?',
    resposta: (
      <p>
        Sim, oferecemos o serviço de &quot;One Way&quot; (Devolução em Agência Distinta). No
        entanto, este serviço gera a cobrança de uma Taxa de Retorno (ou Taxa One Way), cujo valor
        é calculado com base na distância e na praça de devolução, conforme a tabela da locadora.
        Você deve informar a intenção de devolver em outro local no momento da reserva.
      </p>
    ),
  },
  {
    pergunta: 'O seguro está incluso no valor da diária ?',
    resposta: (
      <p>
        Nossos valores de diária básica incluem as coberturas de proteção obrigatórias
        (Responsabilidade Civil) contra danos materiais e corporais causados a terceiros. A
        proteção contra danos, roubo ou furto do veículo alugado (casco) é opcional e deve ser
        contratada à parte para reduzir ou zerar a sua responsabilidade financeira (franquia).
        Recomendamos a contratação da Proteção Contra Colisão (LDW) e Roubo (TP) para maior
        tranquilidade.
      </p>
    ),
  },
  {
    pergunta: 'Posso cancelar ou alterar minha reserva ?',
    resposta: (
      <>
        <p>
          Sim, o cancelamento e a alteração são permitidos, sujeitos às seguintes regras, que
          variam conforme a tarifa contratada:
        </p>
        <p>
          &bull; Cancelamento com antecedência: Reservas canceladas com antecedência de 24 horas
          ou mais geralmente têm reembolso total ou em créditos.
        </p>
        <p>
          &bull; Alterações: Qualquer alteração na reserva (datas, grupo de carro, agência) está
          sujeita à disponibilidade e pode recalcular o valor da locação com base na tarifa
          vigente no momento da alteração.
        </p>
      </>
    ),
  },
];

export default function Faq() {
  const [openIndex, setOpenIndex] = useState(null);

  return (
    <ClientLayout active="duvidas">
      <p className="titulo_duvidas">Dúvidas rápidas</p>
      <p className="subtitulo_duvidas">Atualize-se sobre as principais dúvidas entre os clientes</p>

      <div className="container_duvidas">
        {FAQS.map((faq, index) => (
          <div
            key={faq.pergunta}
            className={`card1_duvida${openIndex === index ? ' active' : ''}`}
          >
            <div
              className="header_duvida"
              onClick={() => setOpenIndex(openIndex === index ? null : index)}
            >
              <p>{faq.pergunta}</p>
              <img src="/assets/dropdown_icone.png" alt="dropdown" className="dropdown-icon" />
            </div>
            <div className="conteudo_duvida">{faq.resposta}</div>
          </div>
        ))}
      </div>
    </ClientLayout>
  );
}
