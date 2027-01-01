import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Brand, { BrandName } from '../components/ui/Brand';
import CarPhoto from '../components/ui/CarPhoto';
import CarSpecs from '../components/ui/CarSpecs';
import Field from '../components/ui/Field';
import Icon from '../components/ui/Icon';
import Photo from '../components/ui/Photo';
import Words from '../components/ui/Words';
import { useAuth } from '../context/AuthContext';
import { carsApi } from '../api/carsApi';
import { motionOn, useMotionToggle, useReveal } from '../lib/motion';

const CHECKLIST = [
  'Revisão completa antes de cada retirada',
  'Assistência 24h em qualquer lugar do Brasil',
];

const FLEET = [
  {
    photo: 'vehicles/compact/compact-golf-gti',
    title: 'Compacto',
    description: 'Ideal para o dia a dia urbano',
    price: 'R$ 100 / dia',
    features: [
      { icon: 'fuel', label: 'Baixo consumo' },
      { icon: 'parking', label: 'Fácil de estacionar' },
      { icon: 'bolt', label: 'Ágil no trânsito' },
    ],
  },
  {
    photo: 'vehicles/sedan/sedan-audi-rs5',
    title: 'Sedan',
    description: 'Melhor versatilidade para viagens',
    price: 'R$ 180 / dia',
    features: [
      { icon: 'users', label: '5 passageiros' },
      { icon: 'luggage', label: '2 malas grandes' },
      { icon: 'navigation', label: 'Viagens longas' },
    ],
  },
  {
    photo: 'vehicles/suv/suv-audi-rsq8-forest',
    title: 'SUV',
    description: 'Grande versatilidade para a família',
    price: 'R$ 190 / dia',
    features: [
      { icon: 'route', label: 'Qualquer trajeto' },
      { icon: 'users', label: 'Perfeito p/ família' },
      { icon: 'sofa', label: 'Conforto total' },
    ],
  },
];

const TRUST_ITEMS = [
  {
    icon: 'check',
    title: 'Transparência total',
    text: 'Sem custos ocultos. Cada diária e cada quilômetro rodado é exibido com precisão no seu contrato.',
  },
  {
    icon: 'bolt',
    title: 'Processo 100% digital',
    text: 'Cadastro, assinatura e pagamento feitos online, sem burocracia e sem filas.',
  },
  {
    icon: 'headset',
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

const currencyFormatter = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });

function CountUp({ end, suffix = '', decimals = 0, duration = 1800 }) {
  const [value, setValue] = useState(0);
  const ref = useRef(null);
  const started = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;

    if (!motionOn()) {
      setValue(end);
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !started.current) {
            started.current = true;
            const startTime = performance.now();

            function tick(now) {
              const progress = Math.min((now - startTime) / duration, 1);
              const eased = 1 - Math.pow(1 - progress, 3);
              setValue(end * eased);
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
      {value.toFixed(decimals)}
      {suffix}
    </span>
  );
}

// Leva os critérios para a tela de carros, que aplica os filtros sobre a frota real.
function FleetSearch() {
  const navigate = useNavigate();

  function handleSubmit(e) {
    e.preventDefault();
    const params = new URLSearchParams();
    new FormData(e.currentTarget).forEach((value, key) => value.trim() && params.set(key, value.trim()));
    navigate(params.size ? `/tela_carros?${params}` : '/tela_carros');
  }

  return (
    <form className="finder finder--home" role="search" aria-label="Buscar veículos" onSubmit={handleSubmit}>
      <Field label="Buscar modelo ou categoria" className="finder__wide" icon={<Icon name="search" />}>
        <input type="text" name="busca" placeholder="Ex: SUV, Mini Cooper, luxo..." autoComplete="off" />
      </Field>
      <Field label="Categoria">
        <select name="categoria" defaultValue="">
          <option value="">Todas</option>
          <option value="SUV">SUV</option>
          <option value="Urbano">Urbano</option>
          <option value="Luxo">Luxo</option>
        </select>
      </Field>
      <Field label="Valor até" suffix="/ dia">
        <input type="number" name="ate" placeholder="Qualquer" min="50" step="10" />
      </Field>
      <button type="submit" className="btn btn--primary finder__action">
        Buscar carros
      </button>
    </form>
  );
}

function Categories() {
  return (
    <div className="range">
      {FLEET.map((item) => (
        <article className="range__row" key={item.title}>
          <div className="range__photo" data-reveal="photo">
            <Photo
              name={item.photo}
              widths={[800, 1600]}
              ratio={1.5}
              sizes="(min-width: 60rem) 58vw, 100vw"
              alt={item.title}
            />
          </div>
          <div className="range__text">
            <h3 data-reveal="words">
              <Words>{item.title}</Words>
            </h3>
            <p className="range__desc" data-reveal="up">{item.description}</p>
            <ul className="range__features">
              {item.features.map((feature, index) => (
                <li key={feature.label} data-reveal="side" style={{ '--i': index + 1 }}>
                  <Icon name={feature.icon} />
                  {feature.label}
                </li>
              ))}
            </ul>
            <p className="price price--lg" data-reveal="up" style={{ '--i': 3 }}>
              <span>A partir de</span>
              <strong>{item.price}</strong>
            </p>
          </div>
        </article>
      ))}
    </div>
  );
}

// Vitrine com os carros disponíveis no banco. Sem resposta da API, a seção não aparece.
function LiveFleet() {
  const [cars, setCars] = useState([]);
  const rail = useRef(null);

  useEffect(() => {
    let alive = true;
    carsApi
      .list()
      .then((data) => alive && setCars(data.filter((car) => car.status === 'DISPONIVEL')))
      .catch((error) => console.error('Erro ao buscar carros:', error));
    return () => {
      alive = false;
    };
  }, []);

  function slide(direction) {
    const card = rail.current.firstElementChild;
    rail.current.scrollBy({ left: direction * (card.offsetWidth + 32) });
  }

  if (!cars.length) return null;

  return (
    <section className="section showcase">
      <div className="wrap section__head">
        <h2 className="title" data-reveal="words">
          <Words>Carros disponíveis para locação</Words>
        </h2>
        <div className="arrows">
          <button type="button" className="icon-btn" onClick={() => slide(-1)} aria-label="Carros anteriores">
            <Icon name="arrow-left" size={24} />
          </button>
          <button type="button" className="icon-btn" onClick={() => slide(1)} aria-label="Próximos carros">
            <Icon name="arrow-right" size={24} />
          </button>
        </div>
      </div>

      <ul className="rail" ref={rail}>
        {cars.map((car, index) => (
          <li key={car.id} data-reveal="side" style={{ '--i': Math.min(index, 3) * 1.5 }}>
            <Link to={`/tela_carros?busca=${encodeURIComponent(car.nome)}`} className="car-card">
              <div className="car-card__photo">
                <CarPhoto car={car} alt="" sizes="(min-width: 60rem) 38rem, 84vw" />
              </div>
              <div className="car-card__body">
                <h3>{car.nome}</h3>
                <p className="price">
                  <strong>{currencyFormatter.format(Number(car.precoDiaria) || 0)}</strong> / dia
                </p>
                <CarSpecs car={car} />
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Testimonials() {
  const [active, setActive] = useState(0);
  const total = TESTIMONIALS.length;
  const current = TESTIMONIALS[active];
  const go = (step) => setActive((index) => (index + step + total) % total);

  return (
    <div className="voices">
      <figure className="quote" aria-live="polite" data-reveal="photo">
        <div className="quote__body" key={active}>
          <blockquote>{current.quote}</blockquote>
          <figcaption>
            <strong>{current.name}</strong>
            <span>{current.role}</span>
          </figcaption>
        </div>
      </figure>

      <div className="voices__side">
        <h2 className="title" data-reveal="words">
          <Words>Resultados reais de quem já alugou</Words>
        </h2>
        <p className="lead" data-reveal="up">Experiências de clientes que já usaram a DriveOn.</p>
        <ul className="voices__names">
          {TESTIMONIALS.map((item, index) => (
            <li key={item.name} data-reveal="side" style={{ '--i': index }}>
              <button type="button" aria-pressed={active === index} onClick={() => setActive(index)}>
                {item.name}
              </button>
            </li>
          ))}
        </ul>
        <div className="arrows">
          <button type="button" className="icon-btn" onClick={() => go(-1)} aria-label="Depoimento anterior">
            <Icon name="arrow-left" size={24} />
          </button>
          <button type="button" className="icon-btn" onClick={() => go(1)} aria-label="Próximo depoimento">
            <Icon name="arrow-right" size={24} />
          </button>
        </div>
      </div>
    </div>
  );
}

export default function Home() {
  const { user } = useAuth();
  const page = useRef(null);
  const [animated, toggleAnimated] = useMotionToggle();
  useReveal(page);
  const isAdmin = user?.tipoUsuario === 'ADMINISTRADOR';
  const dashboardPath = isAdmin ? '/tela_admin' : '/tela_usuario';

  return (
    <div className="landing" ref={page}>
      <Navbar />

      <main>
        <section className="hero on-dark">
          <div className="hero__photo" data-reveal="photo">
            <img
              src="/assets/vehicles/hero/hero-sedan-mountain-1800.webp"
              srcSet="/assets/vehicles/hero/hero-sedan-mountain-1000.webp 1000w, /assets/vehicles/hero/hero-sedan-mountain-1800.webp 1800w, /assets/vehicles/hero/hero-sedan-mountain-2800.webp 2800w"
              sizes="(min-width: 64rem) 66vw, 100vw"
              width="2800"
              height="1744"
              alt="Sedan verde estacionado em um mirante, com montanhas ao fundo"
              fetchpriority="high"
            />
          </div>

          <span className="hero__lane" aria-hidden="true" />

          <div className="hero__text">
            <h1 data-reveal="words">
              <Words>{'Alugue carros com praticidade e\u00a0segurança'}</Words>
            </h1>
            <p className="lead" data-reveal="up">
              Plataforma completa para locação de veículos com gestão inteligente, preços transparentes e
              processo 100% digital e seguro.
            </p>
            <div className="actions" data-reveal="up">
              <Link to={user ? dashboardPath : '/signup'} className="btn btn--primary btn--lg">
                {user ? 'Ir para meu painel' : 'Começar agora'}
                <Icon name="arrow-right" />
              </Link>
              <a href="#frota" className="link">
                Ver frota
              </a>
            </div>
          </div>
        </section>

        {!isAdmin && (
          <div className="hero__search">
            <FleetSearch />
          </div>
        )}

        <section className="section wrap intro" id="beneficios">
          <h2 className="title title--xl" data-reveal="words">
          <Words>Gestão completa da sua locação</Words>
        </h2>
          <p className="lead" data-reveal="up" style={{ '--i': 3 }}>
            Tudo o que você precisa para alugar com confiança, do cadastro à devolução do veículo.
          </p>
          <dl className="figures">
            <div data-reveal="up">
              <dt>Clientes ativos</dt>
              <dd>
                <CountUp end={500} suffix="+" />
              </dd>
            </div>
            <div data-reveal="up" style={{ '--i': 2 }}>
              <dt>Locações realizadas</dt>
              <dd>
                <CountUp end={1000} suffix="+" />
              </dd>
            </div>
            <div data-reveal="up" style={{ '--i': 4 }}>
              <dt>Satisfação</dt>
              <dd>
                <CountUp end={98} suffix="%" />
              </dd>
            </div>
          </dl>
        </section>

        <section className="section section--mist" id="frota">
          <div className="wrap section__head">
            <div>
              <h2 className="title title--xl" data-reveal="words">
          <Words>Exemplos da nossa frota</Words>
        </h2>
              <p className="lead" data-reveal="up">Confira alguns dos veículos disponíveis para locação</p>
            </div>
            <Link to="/tela_carros" className="btn btn--line btn--lg">
              Ver frota completa
              <Icon name="arrow-right" />
            </Link>
          </div>
          <Categories />
        </section>

        <LiveFleet />

        <section className="benefits">
          <div className="benefits__text">
            <h2 className="title" data-reveal="words">
          <Words>Frota sempre pronta para rodar</Words>
        </h2>
            <p className="lead" data-reveal="up">Monitoramos manutenção e documentação de cada veículo antes de toda locação.</p>
            <ul className="checklist">
              {CHECKLIST.map((item, index) => (
                <li key={item} data-reveal="side" style={{ '--i': index * 2 + 1 }}>
                  <Icon name="check" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="benefits__photo" data-reveal="photo-right">
            <Photo
              name="vehicles/electric/electric-ioniq6n-studio"
              widths={[800, 1600]}
              ratio={1.334}
              sizes="(min-width: 60rem) 50vw, 100vw"
              alt="Sedan elétrico azul visto de cima, em estúdio"
            />
          </div>

          <div className="benefits__more">
            <article data-reveal="up">
              <h3>Cadastro em minutos</h3>
              <p>Crie sua conta, envie os documentos e comece a alugar sem burocracia.</p>
            </article>
            <article data-reveal="up" style={{ '--i': 2 }}>
              <h3>Preço justo</h3>
              <p>Simulação transparente, sem taxas escondidas na hora de fechar a locação.</p>
              <p className="price">
                Diária a partir de <strong>R$ 100,00</strong>
              </p>
            </article>
            <article data-reveal="up" style={{ '--i': 4 }}>
              <h3>Suporte dedicado, sempre com você</h3>
              <p>Time disponível para ajudar antes, durante e depois da sua locação, todos os dias.</p>
            </article>
          </div>
        </section>

        <section className="section trust" id="confianca">
          <figure className="trust__photo">
            <div data-reveal="photo">
              <Photo
                name="banners/driver-cockpit"
                widths={[800, 1500]}
                ratio={1.5}
                sizes="(min-width: 60rem) 58vw, 100vw"
                alt="Motorista ao volante, visto do banco do passageiro"
              />
            </div>
            <figcaption data-reveal="up">
              <strong>
                <CountUp end={99.9} decimals={1} suffix="%" />
              </strong>
              Frota revisada e disponível o ano todo
            </figcaption>
          </figure>
          <ul className="trust__list wrap">
            {TRUST_ITEMS.map((item, index) => (
              <li key={item.title} data-reveal="up" style={{ '--i': index * 2 }}>
                <Icon name={item.icon} size={28} />
                <h2>{item.title}</h2>
                <p>{item.text}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="section section--brand on-dark" id="como-funciona">
          <div className="wrap section__head">
            <h2 className="title title--xl" data-reveal="words">
          <Words>Como funciona</Words>
        </h2>
            <p className="lead" data-reveal="up">Simples, rápido e seguro</p>
          </div>
          <ol className="track">
            {STEPS.map((step, index) => (
              <li key={step.title}>
                <span className="track__number" aria-hidden="true">
                  {index + 1}
                </span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="section" id="depoimentos">
          <Testimonials />
        </section>

        <section className="cta">
          <div className="cta__text">
            <h2 className="title title--xl" data-reveal="words">
          <Words>Pronto para alugar seu próximo carro?</Words>
        </h2>
            <p className="lead" data-reveal="up">
              Cadastre-se agora e tenha acesso à nossa frota completa de veículos com preços transparentes.
            </p>
            <div className="actions" data-reveal="up" style={{ '--i': 1 }}>
              {user ? (
                <Link to={dashboardPath} className="btn btn--primary btn--lg">
                  Ir para meu painel
                </Link>
              ) : (
                <>
                  <Link to="/signup" className="btn btn--primary btn--lg">
                    Criar conta grátis
                    <Icon name="arrow-right" />
                  </Link>
                  <Link to="/login" className="link">
                    Já tenho conta
                  </Link>
                </>
              )}
            </div>
          </div>
          <div className="cta__photo" data-reveal="photo-right">
            <Photo
              name="vehicles/electric/electric-kia-ev6-coast"
              widths={[1000, 2200]}
              ratio={1.727}
              sizes="(min-width: 60rem) 60vw, 100vw"
            />
          </div>
        </section>
      </main>

      <footer className="footer on-dark">
        <div className="wrap">
          <div className="footer__grid">
            <div className="footer__brand" data-reveal="up">
              <Brand />
              <p>
                Plataforma completa para locação de veículos com gestão inteligente, preços transparentes e
                processo 100% digital.
              </p>
            </div>

            <nav aria-labelledby="footer-produto" data-reveal="up" style={{ '--i': 2 }}>
              <h2 id="footer-produto">Produto</h2>
              <ul>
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
            </nav>

            <nav aria-labelledby="footer-conta" data-reveal="up" style={{ '--i': 4 }}>
              <h2 id="footer-conta">Conta</h2>
              <ul>
                <li>
                  <Link to="/signup">Criar conta</Link>
                </li>
                <li>
                  <Link to="/login">Entrar</Link>
                </li>
              </ul>
            </nav>
          </div>

          <div className="footer__bottom">
            <span>© 2026 DriveOn — Projeto web universitário</span>
            <button type="button" onClick={toggleAnimated}>
              {animated ? 'Desativar animações' : 'Ativar animações'}
            </button>
            <a href="/assets/creditos.txt">Créditos das fotos</a>
          </div>
          <BrandName />
        </div>
      </footer>
    </div>
  );
}
