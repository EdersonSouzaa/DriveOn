const bcrypt = require('bcrypt');
const prisma = require('../lib/prisma');
const { sanitizeUser } = require('../utils/sanitizeUser');

const SALT_ROUNDS = 10;

async function signup(req, res) {
  try {
    const {
      nome,
      email,
      senha,
      tipoUsuario,
      cpf,
      cnh,
      telefone,
      cargo,
      codigoVerificacao,
    } = req.body;

    if (!nome || !email || !senha || !tipoUsuario) {
      return res.status(400).json({ error: 'Campos obrigatórios não preenchidos' });
    }

    const usuarioExistente = await prisma.user.findUnique({ where: { email } });
    if (usuarioExistente) {
      return res.status(409).json({ error: 'Este email já está cadastrado' });
    }

    const senhaHash = await bcrypt.hash(senha, SALT_ROUNDS);

    const novoUsuario = await prisma.user.create({
      data: {
        nome,
        email,
        senha: senhaHash,
        tipoUsuario,
        cpf: tipoUsuario === 'CLIENTE' ? cpf : null,
        cnh: tipoUsuario === 'CLIENTE' ? cnh : null,
        telefone: tipoUsuario === 'CLIENTE' ? telefone : null,
        cargo: tipoUsuario === 'ADMINISTRADOR' ? cargo : null,
        codigoVerificacao: tipoUsuario === 'ADMINISTRADOR' ? codigoVerificacao : null,
      },
    });

    return res.status(201).json(sanitizeUser(novoUsuario));
  } catch (error) {
    console.error('Erro no cadastro:', error);
    return res.status(500).json({ error: 'Erro interno ao cadastrar usuário' });
  }
}

async function login(req, res) {
  try {
    const { email, senha } = req.body;

    if (!email || !senha) {
      return res.status(400).json({ error: 'Informe email e senha' });
    }

    const usuario = await prisma.user.findUnique({ where: { email } });

    if (!usuario || !(await bcrypt.compare(senha, usuario.senha))) {
      return res.status(401).json({ error: 'Credenciais inválidas' });
    }

    return res.status(200).json(sanitizeUser(usuario));
  } catch (error) {
    console.error('Erro no login:', error);
    return res.status(500).json({ error: 'Erro interno ao fazer login' });
  }
}

module.exports = { signup, login };
