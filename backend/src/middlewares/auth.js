const prisma = require('../lib/prisma');
const { readSession } = require('../utils/session');

// Exige sessão válida e, se informado, o tipo de usuário. O usuário é relido do banco
// a cada pedido: conta excluída perde o acesso na hora.
function requireAuth(tipoUsuario) {
  return async (req, res, next) => {
    try {
      const id = readSession(req);
      const user =
        id &&
        (await prisma.user.findUnique({
          where: { id },
          select: { id: true, email: true, tipoUsuario: true },
        }));

      if (!user) {
        return res.status(401).json({ error: 'Faça login para continuar' });
      }
      if (tipoUsuario && user.tipoUsuario !== tipoUsuario) {
        return res.status(403).json({ error: 'Você não tem permissão para esta ação' });
      }

      req.user = user;
      return next();
    } catch (error) {
      return next(error);
    }
  };
}

module.exports = { requireAuth };
