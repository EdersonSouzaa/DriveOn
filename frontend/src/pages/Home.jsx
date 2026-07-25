import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';

export default function Home() {
  return (
    <>
      <Navbar />

      <main>
        <section className="hero py-5 text-center">
          <div className="container">
            <div className="hero-content mx-auto">
              <div className="hero-badge badge rounded-pill d-inline-flex align-items-center mb-4">
                <span className="hero-check me-2">✔</span>
                Sistema de locação profissional
              </div>

              <h1 className="hero-title fw-bolder mb-3">
                Alugue carros com praticidade e Segurança
              </h1>

              <p className="hero-subtitle lead mb-4 mx-auto">
                Plataforma completa para locação de veículos com gestão inteligente, preços
                transparentes e processo 100% digital e seguro
              </p>

              <Link to="/signup" className="hero-button btn btn-primary btn-lg fw-bold">
                Começar Agora
              </Link>
            </div>
          </div>
        </section>

        <section className="stats-section py-5 border-top">
          <div className="container">
            <div className="row text-center justify-content-center g-4 stats-grid">
              <div className="col-6 col-md-4 stat-item">
                <div className="stat-number fw-bolder mb-1">+500</div>
                <div className="stat-label fw-bold">Clientes Ativos</div>
              </div>

              <div className="col-6 col-md-4 stat-item">
                <div className="stat-number fw-bolder mb-1">+1000</div>
                <div className="stat-label fw-bold">Locações Realizadas</div>
              </div>

              <div className="col-12 col-md-4 stat-item">
                <div className="stat-number fw-bolder mb-1">98%</div>
                <div className="stat-label fw-bold">Satisfação</div>
              </div>
            </div>
          </div>
        </section>

        <section className="why-choose-us py-5">
          <div className="container">
            <h2 className="wcu-title fw-bold mb-2">Porque escolher a DriveOn ?</h2>
            <p className="wcu-subtitle text-muted mx-auto mb-5">
              Tudo o que você precisa para uma experiência perfeita de locação de veículos
            </p>

            <div className="row justify-content-center g-4 wcu-grid">
              <div className="col-12 col-sm-6 col-lg-3">
                <div className="wcu-item p-4 rounded-3 shadow-sm h-100 d-flex flex-column align-items-start">
                  <div className="wcu-icon wcu-icon-blue d-flex justify-content-center align-items-center mb-3">
                    <img src="/assets/shield.png" alt="escudo" height="24" width="24" />
                  </div>
                  <h3 className="wcu-item-title fw-semibold mb-2">Seguro total</h3>
                  <p className="wcu-item-description text-muted">
                    Todos os veículos com seguro completo incluído
                  </p>
                </div>
              </div>
              <div className="col-12 col-sm-6 col-lg-3">
                <div className="wcu-item p-4 rounded-3 shadow-sm h-100 d-flex flex-column align-items-start">
                  <div className="wcu-icon wcu-icon-green d-flex justify-content-center align-items-center mb-3">
                    <img src="/assets/dollar-symbol.png" alt="dollar" height="24" width="24" />
                  </div>
                  <h3 className="wcu-item-title fw-semibold mb-2">Preço justo</h3>
                  <p className="wcu-item-description text-muted">
                    Todos os veículos com seguro completo incluído
                  </p>
                </div>
              </div>
              <div className="col-12 col-sm-6 col-lg-3">
                <div className="wcu-item p-4 rounded-3 shadow-sm h-100 d-flex flex-column align-items-start">
                  <div className="wcu-icon wcu-icon-orange d-flex justify-content-center align-items-center mb-3">
                    <img src="/assets/clock.png" alt="relogio" height="24" width="24" />
                  </div>
                  <h3 className="wcu-item-title fw-semibold mb-2">Disponível 24/7</h3>
                  <p className="wcu-item-description text-muted">
                    Todos os veículos com seguro completo incluído
                  </p>
                </div>
              </div>
              <div className="col-12 col-sm-6 col-lg-3">
                <div className="wcu-item p-4 rounded-3 shadow-sm h-100 d-flex flex-column align-items-start">
                  <div className="wcu-icon wcu-icon-purple d-flex justify-content-center align-items-center mb-3">
                    <img src="/assets/car.png" alt="frota" height="30" width="30" />
                  </div>
                  <h3 className="wcu-item-title fw-semibold mb-2">Frota Moderna</h3>
                  <p className="wcu-item-description text-muted">
                    Todos os veículos com seguro completo incluído
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="fleet-examples py-5 text-center">
          <div className="container">
            <h2 className="fleet-title fw-bold mb-2">Exemplos da nossa frota</h2>
            <p className="fleet-subtitle text-muted mb-5">Confira alguns dos veículos disponíveis</p>

            <div className="fleet-grid">
              <div className="fleet-card">
                <div className="fleet-image">
                  <img src="/assets/carro1.png" alt="Compacto" />
                </div>
                <div className="card_type">
                  <h4>Compacto</h4>
                </div>

                <p className="fleet-description">Ideal para o dia a dia urbano</p>

                <div className="fleet-info">
                  <img src="/assets/fuel.png" alt="gasolina" />
                  <img src="/assets/parking.png" alt="estacionar" className="icone_estacionar" />
                  <img src="/assets/fuel.png" alt="estacionar" className="gasolina_consumo" />
                  <p className="text_economic">Econômico</p>
                  <p className="text_estacionar">Fácil de estacionar</p>
                  <p className="text_consumo">Baixo consumo</p>
                </div>

                <div className="container_price">
                  <p className="text_car">A partir de:</p>
                  <p className="text_preco_car">R$ 100 / Dia</p>
                </div>
              </div>

              <div className="fleet-card">
                <div className="fleet-image">
                  <img src="/assets/carro2.png" alt="Sedan" />
                </div>

                <div className="card_type">
                  <h4>Sedan</h4>
                </div>

                <p className="fleet-description2">Melhor versatilidade para viagens</p>

                <div className="fleet-info">
                  <img src="/assets/passageiros.png" alt="passageiros" />
                  <img src="/assets/mala.png" alt="estacionar" className="icone_estacionar2" />
                  <img src="/assets/location.png" alt="estacionar" className="gasolina_consumo2" />
                  <p className="text_economic">5 passageiros</p>
                  <p className="text_estacionar">2 Malas grandes</p>
                  <p className="text_consumo">Viagens longas</p>
                </div>

                <div className="container_price">
                  <p className="text_car">A partir de:</p>
                  <p className="text_preco_car">R$ 180 / Dia</p>
                </div>
              </div>

              <div className="fleet-card">
                <div className="fleet-image">
                  <img src="/assets/carro3.png" alt="SUV" />
                </div>

                <div className="card_type">
                  <h4>SUV</h4>
                </div>

                <p className="fleet-description3">Grande versatilidade para a familia</p>

                <div className="fleet-info">
                  <img src="/assets/estrada.png" alt="estrada" className="img_estrada" />
                  <img src="/assets/familia.png" alt="estacionar" className="img_familia" />
                  <img src="/assets/comforto.png" alt="estacionar" className="img_comforto" />
                  <p className="text_trajeto">Versátil para qualquer trajeto</p>
                  <p className="text_family">Perfeito para a familia</p>
                  <p className="text_comforto">Comforto e estabilidade</p>
                </div>

                <div className="container_price">
                  <p className="text_car">A partir de:</p>
                  <p className="text_preco_car">R$ 90 / Dia</p>
                </div>
              </div>
            </div>

            <p className="text_veiculos">Ver mais veículos &gt;</p>
          </div>
        </section>

        <section className="how-it-works py-5 text-center">
          <div className="container">
            <h2 className="hiw-title fw-bold mb-2">Como funciona</h2>
            <p className="hiw-subtitle text-muted mb-5">Simples, rápido e seguro</p>

            <div className="row justify-content-center hiw-grid">
              <div className="col-12 col-md-4 hiw-step">
                <div className="hiw-number mb-4 mx-auto">1</div>
                <h3 className="hiw-step-title fw-bold mb-3">Cadastre-se</h3>
                <p className="hiw-step-description text-muted">
                  Crie a sua conta em menos de 2 minutos
                </p>
              </div>

              <div className="col-12 col-md-4 hiw-step">
                <div className="hiw-number mb-4 mx-auto">2</div>
                <h3 className="hiw-step-title fw-bold mb-3">Escolha o carro</h3>
                <p className="hiw-step-description text-muted">
                  Navegue pela nossa frota e selecione o carro ideal
                </p>
              </div>

              <div className="col-12 col-md-4 hiw-step">
                <div className="hiw-number mb-4 mx-auto">3</div>
                <h3 className="hiw-step-title fw-bold mb-3">Retire e aproveite</h3>
                <p className="hiw-step-description text-muted">
                  Retire o veículo e aproveite a sua viagem com segurança
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="cta-section py-5 text-center">
          <div className="container cta-content mx-auto">
            <p className="cta-question text-white mb-2">Pronto para começar ?</p>
            <p className="cta-subtitle text-white fw-bold mb-4">
              Cadastre-se agora e tenha acesso à nossa frota completa de veículos
            </p>
            <div className="cta-buttons d-flex justify-content-center gap-3">
              <Link to="/signup" className="btn-cta-white btn btn-light fw-bold px-4 py-3">
                Criar conta grátis
              </Link>
              <Link to="/login" className="btn-cta-outline btn btn-outline-light fw-bold px-4 py-3">
                Já tenho conta
              </Link>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer py-4">
        <div className="container footer-content d-flex justify-content-center align-items-center">
          <p className="footer-copyright text-white text-center m-0">2026 Projeto web universitário</p>
        </div>
      </footer>
    </>
  );
}
