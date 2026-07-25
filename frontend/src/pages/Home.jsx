import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import { useAuth } from '../context/AuthContext';
import '../styles/home.css';

const BENTO_CHECKLIST = [
  'Revisão completa antes de cada retirada',
  'Assistência 24h em qualquer lugar do Brasil',
];

const FLEET = [
  {
    tag: 'Compacto',
    image: '/assets/carro1.png',
    title: 'Compacto',
    description: 'Ideal para o dia a dia urbano',
    price: 'R$ 100 / dia',
    features: [
      { icon: 'fa-gas-pump', label: 'Baixo consumo' },
      { icon: 'fa-square-parking', label: 'Fácil de estacionar' },
      { icon: 'fa-bolt', label: 'Ágil no trânsito' },
    ],
  },
  {
    tag: 'Sedan',
    image: '/assets/carro2.png',
    title: 'Sedan',
    description: 'Melhor versatilidade para viagens',
    price: 'R$ 180 / dia',
    features: [
      { icon: 'fa-users', label: '5 passageiros' },
      { icon: 'fa-suitcase-rolling', label: '2 malas grandes' },
      { icon: 'fa-location-arrow', label: 'Viagens longas' },
    ],
  },
  {
    tag: 'SUV',
    image: '/assets/carro3.png',
    title: 'SUV',
    description: 'Grande versatilidade para a família',
    price: 'R$ 190 / dia',
    features: [
      { icon: 'fa-route', label: 'Qualquer trajeto' },
      { icon: 'fa-people-roof', label: 'Perfeito p/ família' },
      { icon: 'fa-couch', label: 'Conforto total' },
    ],
  },
];

const TRUST_ITEMS = [
  {
    icon: 'fa-circle-check',
    title: 'Transparência total',
    text: 'Sem custos ocultos. Cada diária e cada quilômetro rodado é exibido com precisão no seu contrato.',
  },
  {
    icon: 'fa-bolt',
    title: 'Processo 100% digital',
    text: 'Cadastro, assinatura e pagamento feitos online, sem burocracia e sem filas.',
  },
  {
    icon: 'fa-headset',
    title: 'Suporte especializado',
    text: 'Nosso time acompanha você antes, durante e depois da locação para resolver qualquer imprevisto.',
  },
];

const STEPS = [
  { title: 'Cadastre-se', text: 'Crie a sua conta em menos de 2 minutos' },
  { title: 'Escolha o carro', text: 'Navegue pela nossa frota e selecione o carro ideal' },
  { title: 'Retire e aproveite', text: 'Retire o veículo e aproveite a sua viagem com segurança' },
];

const TESTIMONIALS = [
  {
    name: 'Camila Ferreira',
    role: 'Cliente desde 2024',
    quote:
      '"Aluguei um SUV para uma viagem em família e o processo todo, do cadastro à retirada, levou menos de 10 minutos. Sem surpresas na fatura."',
  },
  {
    name: 'Rodrigo Almeida',
    role: 'Cliente frequente',
    quote:
      '"Uso a DriveOn sempre que viajo a trabalho. O checklist de manutenção me dá segurança de que o carro está sempre em ótimo estado."',
  },
  {
    name: 'Beatriz Nogueira',
    role: 'Cliente desde 2025',
    quote:
      '"O suporte respondeu no mesmo dia quando precisei estender minha locação. Atendimento rápido e sem enrolação."',
  },
  {
    name: 'Thiago Duarte',
    role: 'Cliente corporativo',
    quote:
      '"Preço justo e comparação clara entre os modelos disponíveis. Consegui escolher o carro certo para o meu orçamento em minutos."',
  },
  {
    name: 'Larissa Prado',
    role: 'Cliente desde 2023',
    quote:
      '"Já aluguei compactos e sedans pela plataforma. A experiência é sempre consistente e o app é muito fácil de usar."',
  },
];

function useReveal() {
  const containerRef = useRef(null);

  useEffect(() => {
    const nodes = containerRef.current ? containerRef.current.querySelectorAll('.ld-reveal') : [];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 },
    );

    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  return containerRef;
}

function CountUp({ end, suffix = '', duration = 1400 }) {
  const [value, setValue] = useState(0);
  const ref = useRef(null);
  const started = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !started.current) {
            started.current = true;
            const startTime = performance.now();

            function tick(now) {
              const progress = Math.min((now - startTime) / duration, 1);
              const eased = 1 - Math.pow(1 - progress, 3);
              setValue(Math.round(end * eased));
              if (progress < 1) requestAnimationFrame(tick);
            }

            requestAnimationFrame(tick);
            observer.unobserve(el);
          }
        });
      },
      { threshold: 0.4 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [end, duration]);

  return (
    <span ref={ref}>
      {value}
      {suffix}
    </span>
  );
}

export default function Home() {
  const { user } = useAuth();
  const pageRef = useReveal();
  const [testimonialStart, setTestimonialStart] = useState(0);

  const dashboardPath = user?.tipoUsuario === 'ADMINISTRADOR' ? '/tela_admin' : '/tela_usuario';
  const heroCtaHref = user ? dashboardPath : '/signup';
  const heroCtaLabel = user ? 'Ir para meu painel' : 'Começar agora';

  const visibleTestimonials = Array.from({ length: 3 }, (_, i) => {
    const index = (testimonialStart + i) % TESTIMONIALS.length;
    return { ...TESTIMONIALS[index], index };
  });

  function prevTestimonial() {
    setTestimonialStart((current) => (current - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  }

  function nextTestimonial() {
    setTestimonialStart((current) => (current + 1) % TESTIMONIALS.length);
  }

  return (
    <div className="ld-page" ref={pageRef}>
      <Navbar />

      <main>
        {/* Hero */}
        <section className="ld-hero">
          <span className="ld-blob ld-blob--1"></span>
          <span className="ld-blob ld-blob--2"></span>

          <div className="ld-container">
            <div className="ld-hero-grid">
              <div>
                <span className="ld-badge">
                  <span className="ld-badge-check">✔</span>
                  Sistema de locação profissional
                </span>

                <h1 className="ld-hero-title">
                  Alugue carros com <span className="ld-gradient-text">praticidade</span> e segurança
                </h1>

                <p className="ld-hero-subtitle">
                  Plataforma completa para locação de veículos com gestão inteligente, preços transparentes e
                  processo 100% digital e seguro.
                </p>

                <div className="ld-hero-actions">
                  <Link to={heroCtaHref} className="ld-btn-primary">
                    {heroCtaLabel}
                    <i className="ld-icon fa-solid fa-arrow-right"></i>
                  </Link>
                  <a href="#frota" className="ld-btn-outline">
                    Ver frota
                  </a>
                </div>
              </div>

              <div className="ld-hero-media">
                <img src="/assets/carro1.png" alt="Carro disponível para locação na DriveOn" />

                <div className="ld-float-card">
                  <div className="ld-float-icon ld-float-icon--green">
                    <i className="ld-icon fa-solid fa-arrow-trend-up"></i>
                  </div>
                  <div>
                    <div className="ld-float-label">Satisfação</div>
                    <div className="ld-float-value">98%</div>
                  </div>
                </div>

                <div className="ld-float-card ld-float-card--alt">
                  <div className="ld-float-icon ld-float-icon--blue">
                    <i className="ld-icon fa-solid fa-circle-check"></i>
                  </div>
                  <div>
                    <div className="ld-float-label">Clientes ativos</div>
                    <div className="ld-float-value">+500</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Stats bar */}
        <div className="ld-container">
          <div className="ld-stats-bar ld-reveal">
            <div className="ld-stat">
              <div className="ld-stat-number">
                <CountUp end={500} suffix="+" />
              </div>
              <div className="ld-stat-label">Clientes ativos</div>
            </div>
            <div className="ld-stat">
              <div className="ld-stat-number">
                <CountUp end={1000} suffix="+" />
              </div>
              <div className="ld-stat-label">Locações realizadas</div>
            </div>
            <div className="ld-stat">
              <div className="ld-stat-number">
                <CountUp end={98} suffix="%" />
              </div>
              <div className="ld-stat-label">Satisfação</div>
            </div>
          </div>
        </div>

        {/* Benefícios - bento grid */}
        <section className="ld-section" id="beneficios">
          <div className="ld-container">
            <div className="ld-section-head ld-reveal">
              <span className="ld-eyebrow">Por que a DriveOn</span>
              <h2 className="ld-section-title">Gestão completa da sua locação</h2>
              <p className="ld-section-subtitle">
                Tudo o que você precisa para alugar com confiança, do cadastro à devolução do veículo.
              </p>
            </div>

            <div className="ld-bento-grid">
              <div className="ld-bento-card ld-bento-card--wide ld-reveal">
                <div className="ld-bento-text">
                  <div className="ld-bento-icon">
                    <i className="ld-icon fa-solid fa-car"></i>
                  </div>
                  <h3>Frota sempre pronta para rodar</h3>
                  <p>Monitoramos manutenção e documentação de cada veículo antes de toda locação.</p>
                  <ul className="ld-check-list">
                    {BENTO_CHECKLIST.map((item) => (
                      <li key={item}>
                        <i className="ld-icon fa-solid fa-circle-check"></i>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="ld-mockup">
                  <div className="ld-mockup-bar" style={{ width: '80%' }}></div>
                  <div className="ld-mockup-bar" style={{ width: '55%' }}></div>
                  <div className="ld-mockup-bar" style={{ width: '68%' }}></div>
                  <div className="ld-mockup-cta"></div>
                </div>
              </div>

              <div className="ld-bento-card ld-bento-card--dark ld-reveal">
                <div className="ld-bento-icon">
                  <i className="ld-icon fa-solid fa-user-plus"></i>
                </div>
                <h3>Cadastro em minutos</h3>
                <p>Crie sua conta, envie os documentos e comece a alugar sem burocracia.</p>
                <div className="ld-avatar-row">
                  <span className="ld-avatar"></span>
                  <span className="ld-avatar"></span>
                  <span className="ld-avatar"></span>
                </div>
                <p className="ld-avatar-caption">+500 clientes ativos</p>
              </div>

              <div className="ld-bento-card ld-reveal">
                <div className="ld-bento-icon">
                  <i className="ld-icon fa-solid fa-tag"></i>
                </div>
                <h3>Preço justo</h3>
                <p>Simulação transparente, sem taxas escondidas na hora de fechar a locação.</p>
                <div className="ld-price-preview">
                  <div className="ld-price-preview-box">
                    <div className="ld-price-preview-row">
                      <span>Diária a partir de</span>
                      <span>BRL</span>
                    </div>
                    <div className="ld-price-preview-value">R$ 100,00</div>
                  </div>
                </div>
              </div>

              <div className="ld-bento-card ld-bento-card--wide ld-bento-card--accent ld-reveal">
                <div className="ld-bento-text">
                  <div className="ld-bento-icon">
                    <i className="ld-icon fa-solid fa-headset"></i>
                  </div>
                  <h3>Suporte dedicado, sempre com você</h3>
                  <p>Time disponível para ajudar antes, durante e depois da sua locação, todos os dias.</p>
                </div>
                <div className="ld-support-visual">
                  <span style={{ width: '64px', height: '96px' }}></span>
                  <span style={{ width: '64px', height: '64px', alignSelf: 'flex-end' }}></span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Frota */}
        <section className="ld-section ld-section--soft" id="frota">
          <div className="ld-container">
            <div className="ld-section-head ld-reveal">
              <span className="ld-eyebrow">Nossa frota</span>
              <h2 className="ld-section-title">Exemplos da nossa frota</h2>
              <p className="ld-section-subtitle">Confira alguns dos veículos disponíveis para locação</p>
            </div>

            <div className="ld-fleet-grid">
              {FLEET.map((car) => (
                <div className="ld-fleet-card ld-reveal" key={car.tag}>
                  <div className="ld-fleet-image">
                    <span className="ld-fleet-tag">{car.tag}</span>
                    <img src={car.image} alt={car.title} />
                  </div>
                  <div className="ld-fleet-body">
                    <h3>{car.title}</h3>
                    <p>{car.description}</p>
                    <div className="ld-fleet-features">
                      {car.features.map((feature) => (
                        <div className="ld-fleet-feature" key={feature.label}>
                          <i className={`ld-icon fa-solid ${feature.icon}`}></i>
                          <span>{feature.label}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="ld-fleet-card-footer">
                    <div className="ld-fleet-price">
                      <span className="ld-fleet-price-label">A partir de</span>
                      <span className="ld-fleet-price-value">{car.price}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="ld-view-more">
              <Link to="/tela_carros" className="ld-link-arrow">
                Ver frota completa
                <i className="ld-icon fa-solid fa-arrow-right"></i>
              </Link>
            </div>
          </div>
        </section>

        {/* Confiança */}
        <section className="ld-section" id="confianca">
          <div className="ld-container">
            <div className="ld-trust-grid">
              <div className="ld-trust-media ld-reveal">
                <div className="ld-trust-image">
                  <img src="/assets/card_carro1.png" alt="Veículo DriveOn pronto para locação" />
                </div>
                <div className="ld-achievement">
                  <div className="ld-achievement-value">99.9%</div>
                  <div className="ld-achievement-label">Frota revisada e disponível o ano todo</div>
                </div>
              </div>

              <div className="ld-trust-list">
                {TRUST_ITEMS.map((item) => (
                  <div className="ld-trust-item ld-reveal" key={item.title}>
                    <div className="ld-trust-item-icon">
                      <i className={`ld-icon fa-solid ${item.icon}`}></i>
                    </div>
                    <div>
                      <h4>{item.title}</h4>
                      <p>{item.text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Como funciona */}
        <section className="ld-section ld-section--soft" id="como-funciona">
          <div className="ld-container">
            <div className="ld-section-head ld-reveal">
              <span className="ld-eyebrow">Passo a passo</span>
              <h2 className="ld-section-title">Como funciona</h2>
              <p className="ld-section-subtitle">Simples, rápido e seguro</p>
            </div>

            <div className="ld-steps-grid">
              {STEPS.map((step, index) => (
                <div className="ld-step ld-reveal" key={step.title}>
                  <div className="ld-step-number">{index + 1}</div>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Depoimentos */}
        <section className="ld-section" id="depoimentos">
          <div className="ld-container">
            <div className="ld-testimonials-head">
              <div className="ld-section-head ld-reveal">
                <span className="ld-eyebrow">Quem confia</span>
                <h2 className="ld-section-title">Resultados reais de quem já alugou</h2>
                <p className="ld-section-subtitle">Experiências de clientes que já usaram a DriveOn.</p>
              </div>

              <div className="ld-carousel-controls">
                <button type="button" className="ld-carousel-btn" onClick={prevTestimonial} aria-label="Depoimento anterior">
                  <i className="ld-icon fa-solid fa-chevron-left"></i>
                </button>
                <button type="button" className="ld-carousel-btn" onClick={nextTestimonial} aria-label="Próximo depoimento">
                  <i className="ld-icon fa-solid fa-chevron-right"></i>
                </button>
              </div>
            </div>

            <div className="ld-testimonials-grid">
              {visibleTestimonials.map((testimonial) => (
                <div className="ld-testimonial-card ld-reveal" key={testimonial.index}>
                  <div className="ld-stars">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <i className="ld-icon fa-solid fa-star" key={i}></i>
                    ))}
                  </div>
                  <p className="ld-testimonial-quote">{testimonial.quote}</p>
                  <div className="ld-testimonial-footer">
                    <div className="ld-testimonial-avatar">{testimonial.name.charAt(0)}</div>
                    <div>
                      <div className="ld-testimonial-name">{testimonial.name}</div>
                      <div className="ld-testimonial-role">{testimonial.role}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="ld-cta-wrap">
          <div className="ld-container">
            <div className="ld-cta-card ld-reveal">
              <span className="ld-blob ld-blob--1"></span>
              <span className="ld-blob ld-blob--2"></span>

              <h2 className="ld-cta-title">Pronto para alugar seu próximo carro?</h2>
              <p className="ld-cta-subtitle">
                Cadastre-se agora e tenha acesso à nossa frota completa de veículos com preços transparentes.
              </p>

              <div className="ld-cta-actions">
                {user ? (
                  <Link to={dashboardPath} className="ld-btn-white">
                    Ir para meu painel
                  </Link>
                ) : (
                  <>
                    <Link to="/signup" className="ld-btn-white">
                      Criar conta grátis
                    </Link>
                    <Link to="/login" className="ld-btn-outline-white">
                      Já tenho conta
                    </Link>
                  </>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="ld-footer">
        <div className="ld-container">
          <div className="ld-footer-grid">
            <div className="ld-footer-brand">
              <h3 className="ld-logo-text">DriveOn</h3>
              <p>
                Plataforma completa para locação de veículos com gestão inteligente, preços transparentes e
                processo 100% digital.
              </p>
            </div>

            <div>
              <h5 className="ld-footer-heading">Produto</h5>
              <ul className="ld-footer-links">
                <li>
                  <a href="#frota">Frota</a>
                </li>
                <li>
                  <a href="#como-funciona">Como funciona</a>
                </li>
                <li>
                  <a href="#depoimentos">Depoimentos</a>
                </li>
              </ul>
            </div>

            <div>
              <h5 className="ld-footer-heading">Conta</h5>
              <ul className="ld-footer-links">
                <li>
                  <Link to="/signup">Criar conta</Link>
                </li>
                <li>
                  <Link to="/login">Entrar</Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="ld-footer-bottom">
            <span>© 2026 DriveOn — Projeto web universitário</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
