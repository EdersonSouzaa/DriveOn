const prisma = require('../lib/prisma');

async function listCars(req, res) {
  try {
    const cars = await prisma.car.findMany({ orderBy: { id: 'asc' } });
    return res.json(cars);
  } catch (error) {
    console.error('Erro ao listar carros:', error);
    return res.status(500).json({ error: 'Erro ao buscar carros' });
  }
}

async function createCar(req, res) {
  try {
    const {
      nome,
      placa,
      categoria,
      combustivel,
      cambio,
      lugares,
      precoDiaria,
      destaque,
      descricao,
      imagem,
    } = req.body;

    if (!nome || !placa || !categoria || !precoDiaria) {
      return res.status(400).json({ error: 'Campos obrigatórios não preenchidos' });
    }

    const placaExistente = await prisma.car.findUnique({ where: { placa } });
    if (placaExistente) {
      return res.status(409).json({ error: 'Já existe um carro cadastrado com esta placa' });
    }

    const car = await prisma.car.create({
      data: {
        nome,
        placa,
        categoria,
        combustivel,
        cambio,
        lugares: Number(lugares) || 5,
        precoDiaria,
        destaque,
        descricao,
        imagem,
      },
    });

    return res.status(201).json(car);
  } catch (error) {
    console.error('Erro ao cadastrar carro:', error);
    return res.status(500).json({ error: 'Erro interno ao cadastrar carro' });
  }
}

async function deleteCar(req, res) {
  try {
    const id = Number(req.params.id);
    await prisma.car.delete({ where: { id } });
    return res.json({ message: 'Carro excluído' });
  } catch (error) {
    console.error('Erro ao excluir carro:', error);
    return res.status(500).json({ error: 'Erro ao excluir carro' });
  }
}

module.exports = { listCars, createCar, deleteCar };
