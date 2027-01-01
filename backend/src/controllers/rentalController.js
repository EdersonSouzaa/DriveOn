const prisma = require('../lib/prisma');

function diffInDays(start, end) {
  const ms = new Date(end).setHours(0, 0, 0, 0) - new Date(start).setHours(0, 0, 0, 0);
  return Math.max(1, Math.round(ms / (1000 * 60 * 60 * 24)));
}

async function createRental(req, res) {
  try {
    const { carId, retirada, devolucao } = req.body;

    if (!carId || !retirada || !devolucao) {
      return res.status(400).json({ error: 'Campos obrigatórios não preenchidos' });
    }

    const car = await prisma.car.findUnique({ where: { id: Number(carId) } });
    if (!car) {
      return res.status(404).json({ error: 'Carro não encontrado' });
    }
    if (car.status !== 'DISPONIVEL') {
      return res.status(409).json({ error: 'Este carro não está disponível para locação' });
    }

    const dias = diffInDays(retirada, devolucao);
    const valorTotal = Number(car.precoDiaria) * dias;

    const [rental] = await prisma.$transaction([
      prisma.rental.create({
        data: {
          userId: req.user.id,
          carId: Number(carId),
          retirada: new Date(retirada),
          devolucao: new Date(devolucao),
          valorTotal,
        },
        include: { car: true },
      }),
      prisma.car.update({
        where: { id: Number(carId) },
        data: { status: 'ALUGADO' },
      }),
    ]);

    return res.status(201).json(rental);
  } catch (error) {
    console.error('Erro ao criar locação:', error);
    return res.status(500).json({ error: 'Erro interno ao criar locação' });
  }
}

async function listMyRentals(req, res) {
  try {
    const rentals = await prisma.rental.findMany({
      where: { userId: req.user.id },
      include: { car: true },
      orderBy: { createdAt: 'desc' },
    });

    return res.json(rentals);
  } catch (error) {
    console.error('Erro ao listar locações:', error);
    return res.status(500).json({ error: 'Erro ao buscar locações' });
  }
}

async function cancelRental(req, res) {
  try {
    const id = Number(req.params.id);

    const rental = await prisma.rental.findUnique({ where: { id } });
    if (!rental || rental.userId !== req.user.id) {
      return res.status(404).json({ error: 'Locação não encontrada' });
    }
    // Repetir o cancelamento liberaria um carro já alugado por outra pessoa
    if (rental.status !== 'ATIVA') {
      return res.status(409).json({ error: 'Esta locação não está ativa' });
    }

    await prisma.$transaction([
      prisma.rental.update({ where: { id }, data: { status: 'CANCELADA' } }),
      prisma.car.update({ where: { id: rental.carId }, data: { status: 'DISPONIVEL' } }),
    ]);

    return res.json({ message: 'Locação cancelada' });
  } catch (error) {
    console.error('Erro ao cancelar locação:', error);
    return res.status(500).json({ error: 'Erro ao cancelar locação' });
  }
}

module.exports = { createRental, listMyRentals, cancelRental };
