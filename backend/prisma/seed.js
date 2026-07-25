const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

const cars = [
  {
    nome: 'Mini Cooper',
    placa: 'GHI-9012',
    categoria: 'Urbano',
    combustivel: 'Gasolina',
    cambio: 'Automático',
    lugares: 4,
    precoDiaria: 180,
    destaque: 'Popular',
    descricao: 'Compacto, moderno e perfeito para a cidade.',
    imagem: '/assets/cars/car_card3.jpg',
  },
  {
    nome: 'Jeep Compass',
    placa: 'ABC-1234',
    categoria: 'SUV',
    combustivel: 'Gasolina',
    cambio: 'Automático',
    lugares: 5,
    precoDiaria: 250,
    destaque: 'Offroad',
    descricao: 'Robusto, confortável e ideal para viagens.',
    imagem: '/assets/cars/car_card1.jpg',
  },
  {
    nome: 'BMW X6',
    placa: 'JKL-3456',
    categoria: 'Luxo',
    combustivel: 'Gasolina',
    cambio: 'Automático',
    lugares: 5,
    precoDiaria: 420,
    destaque: 'Luxo',
    descricao: 'Alto desempenho e sofisticação premium.',
    imagem: '/assets/cars/car_card4.jpg',
  },
  {
    nome: 'Range Rover Evoque',
    placa: 'PQR-1234',
    categoria: 'SUV',
    combustivel: 'Gasolina',
    cambio: 'Automático',
    lugares: 5,
    precoDiaria: 380,
    destaque: 'Luxo',
    descricao:
      'SUV premium com design sofisticado, excelente conforto e desempenho urbano e off-road.',
    imagem: '/assets/cars/car_card6.png',
  },
  {
    nome: 'Maserati GranTurismo',
    placa: 'DEF-5678',
    categoria: 'Luxo',
    combustivel: 'Gasolina',
    cambio: 'Automático',
    lugares: 4,
    precoDiaria: 650,
    destaque: 'Exotico',
    descricao: 'Esportivo italiano com design marcante, motor potente e luxo refinado.',
    imagem: '/assets/cars/car_card5.png',
  },
  {
    nome: 'McLaren 720S',
    placa: 'MNO-7890',
    categoria: 'Luxo',
    combustivel: 'Gasolina',
    cambio: 'Automático',
    lugares: 2,
    precoDiaria: 800,
    destaque: 'Premium',
    descricao:
      'Superesportivo britânico com performance extrema, aerodinâmica avançada e exclusividade total.',
    imagem: '/assets/cars/car_card2.jpg',
  },
];

async function main() {
  for (const car of cars) {
    await prisma.car.upsert({
      where: { placa: car.placa },
      update: car,
      create: car,
    });
  }

  console.log(`Seed concluído: ${cars.length} carros disponíveis.`);
}

main()
  .catch((error) => {
    console.error('Erro ao rodar o seed:', error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
