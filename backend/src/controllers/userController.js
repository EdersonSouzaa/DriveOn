const prisma = require('../lib/prisma');

async function getProfile(req, res) {
  try {
    const { email } = req.query;

    if (!email) {
      return res.status(400).json({ error: 'Informe o email do usuário' });
    }

    const usuario = await prisma.user.findUnique({
      where: { email },
      select: {
        nome: true,
        email: true,
        telefone: true,
        cpf: true,
        cnh: true,
        createdAt: true,
      },
    });

    if (!usuario) {
      return res.status(404).json({ error: 'Usuário não encontrado' });
    }

    return res.json(usuario);
  } catch (error) {
    console.error('Erro ao buscar perfil:', error);
    return res.status(500).json({ error: 'Erro interno ao buscar perfil' });
  }
}

async function updateProfile(req, res) {
  try {
    const { email, nome, telefone, cpf, cnh } = req.body;

    if (!email) {
      return res.status(400).json({ error: 'Informe o email do usuário' });
    }

    const usuario = await prisma.user.update({
      where: { email },
      data: { nome, telefone, cpf, cnh },
      select: {
        nome: true,
        email: true,
        telefone: true,
        cpf: true,
        cnh: true,
        createdAt: true,
      },
    });

    return res.json(usuario);
  } catch (error) {
    console.error('Erro ao atualizar perfil:', error);
    return res.status(500).json({ error: 'Erro interno ao atualizar perfil' });
  }
}

async function listClients(req, res) {
  try {
    const clientes = await prisma.user.findMany({
      where: { tipoUsuario: 'CLIENTE' },
      select: { id: true, nome: true, email: true, telefone: true },
      orderBy: { nome: 'asc' },
    });

    return res.json(clientes);
  } catch (error) {
    console.error('Erro ao listar clientes:', error);
    return res.status(500).json({ error: 'Erro ao buscar clientes' });
  }
}

async function deleteClient(req, res) {
  try {
    const id = Number(req.params.id);

    await prisma.user.deleteMany({
      where: { id, tipoUsuario: 'CLIENTE' },
    });

    return res.json({ message: 'Cliente excluído' });
  } catch (error) {
    console.error('Erro ao excluir cliente:', error);
    return res.status(500).json({ error: 'Erro ao excluir cliente' });
  }
}

module.exports = { getProfile, updateProfile, listClients, deleteClient };
