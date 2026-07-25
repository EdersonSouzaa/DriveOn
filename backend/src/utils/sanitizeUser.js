function sanitizeUser(user) {
  const { senha, ...safeUser } = user;
  return safeUser;
}

module.exports = { sanitizeUser };
