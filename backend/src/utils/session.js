const crypto = require('crypto');

const COOKIE = 'driveon_sessao';
const MAX_AGE = 7 * 24 * 60 * 60 * 1000;

function sign(payload) {
  const secret = process.env.AUTH_SECRET;
  if (!secret) throw new Error('AUTH_SECRET não configurado');
  return crypto.createHmac('sha256', secret).update(payload).digest('base64url');
}

function safeEqual(a, b) {
  const hash = (value) => crypto.createHash('sha256').update(String(value)).digest();
  return crypto.timingSafeEqual(hash(a), hash(b));
}

const cookieOptions = () => ({
  httpOnly: true,
  sameSite: 'strict',
  secure: process.env.NODE_ENV === 'production',
  path: '/',
});

function startSession(res, userId) {
  const payload = `${userId}.${Date.now() + MAX_AGE}`;
  res.cookie(COOKIE, `${payload}.${sign(payload)}`, { ...cookieOptions(), maxAge: MAX_AGE });
}

function endSession(res) {
  res.clearCookie(COOKIE, cookieOptions());
}

// Devolve o id do usuário, ou null se o cookie faltar, estiver vencido ou tiver sido alterado.
function readSession(req) {
  const match = (req.headers.cookie || '').match(new RegExp(`(?:^|;\\s*)${COOKIE}=([^;]+)`));
  if (!match) return null;

  const [id, expires, signature] = match[1].split('.');
  if (!id || !expires || !signature) return null;
  if (!safeEqual(signature, sign(`${id}.${expires}`)) || Number(expires) < Date.now()) return null;
  return Number(id);
}

module.exports = { startSession, endSession, readSession, safeEqual };
