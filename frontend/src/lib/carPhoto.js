// Fotos da frota. O banco guarda só o caminho principal (`-1280.webp`);
// a versão menor (`-640.webp`) é derivada aqui para telas pequenas.
export const DEFAULT_CAR_PHOTO = '/assets/banners/driver-cockpit-1500.webp';

const BY_MODEL = [
  ['mini cooper', '/assets/vehicles/compact/fleet-mini-cooper-1280.webp'],
  ['jeep compass', '/assets/vehicles/suv/fleet-jeep-compass-1280.webp'],
  ['bmw x6', '/assets/vehicles/suv/fleet-bmw-x6-1280.webp'],
  ['range rover evoque', '/assets/vehicles/suv/fleet-range-rover-evoque-1280.webp'],
  ['maserati granturismo', '/assets/vehicles/luxury/fleet-maserati-granturismo-1280.webp'],
  ['mclaren 720s', '/assets/vehicles/luxury/fleet-mclaren-720s-1280.webp'],
];

export function carPhoto(car) {
  let src = car.imagem;

  // Registros antigos apontam para /assets/cars/*, arquivos que não existem mais.
  // Nesse caso (ou na foto padrão) vale a foto do modelo; sem modelo conhecido, a padrão.
  if (!src || src.startsWith('/assets/cars/') || src === DEFAULT_CAR_PHOTO) {
    const nome = (car.nome || '').toLowerCase();
    src = BY_MODEL.find(([model]) => nome.includes(model))?.[1] || DEFAULT_CAR_PHOTO;
  }

  const srcSet = src.endsWith('-1280.webp')
    ? `${src.replace('-1280.webp', '-640.webp')} 640w, ${src} 1280w`
    : undefined;

  return { src, srcSet };
}
