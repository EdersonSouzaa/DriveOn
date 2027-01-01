const bcrypt = require('bcrypt');
const prisma = require('../lib/prisma');
const { sanitizeUser } = require('../utils/sanitizeUser');
const { startSession, endSession, safeEqual } = require('../utils/session');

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

    if (tipoUsuario === 'ADMINISTRADOR') {
      const codigo = process.env.ADMIN_CODE;
      if (!codigo || !safeEqual(codigoVerificacao || '', codigo)) {
        return res.status(403).json({ error: 'Código de verificação inválido' });
      }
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

    startSession(res, usuario.id);
    return res.status(200).json(sanitizeUser(usuario));
  } catch (error) {
    console.error('Erro no login:', error);
    return res.status(500).json({ error: 'Erro interno ao fazer login' });
  }
}

function logout(req, res) {
  endSession(res);
  return res.json({ message: 'Sessão encerrada' });
}

module.exports = { signup, login, logout };
