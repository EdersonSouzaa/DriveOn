import { useState } from 'react';
import ClientLayout from '../components/ClientLayout';
import PageHead from '../components/PageHead';
import Icon from '../components/ui/Icon';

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
    <ClientLayout>
      <PageHead
        title="Dúvidas rápidas"
        subtitle="Atualize-se sobre as principais dúvidas entre os clientes"
      />

      <div className="faq">
        {FAQS.map((faq, index) => {
          const open = openIndex === index;
          return (
            <section
              key={faq.pergunta}
              className={`faq__item${open ? ' is-open' : ''}`}
              data-reveal="up"
              style={{ '--i': index }}
            >
              <h2>
                <button
                  type="button"
                  id={`faq-botao-${index}`}
                  aria-expanded={open}
                  aria-controls={`faq-${index}`}
                  onClick={() => setOpenIndex(open ? null : index)}
                >
                  {faq.pergunta}
                  <Icon name="plus" size={24} />
                </button>
              </h2>
              <div className="faq__answer" id={`faq-${index}`} role="region" aria-labelledby={`faq-botao-${index}`}>
                <div>{faq.resposta}</div>
              </div>
            </section>
          );
        })}
        </div>
    </ClientLayout>
  );
}
