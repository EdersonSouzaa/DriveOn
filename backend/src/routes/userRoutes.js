const { Router } = require('express');
const {
  getProfile,
  updateProfile,
  listClients,
  deleteClient,
} = require('../controllers/userController');
const { requireAuth } = require('../middlewares/auth');

const router = Router();

router.get('/profile', requireAuth(), getProfile);
router.put('/profile', requireAuth(), updateProfile);
router.get('/clients', requireAuth('ADMINISTRADOR'), listClients);
router.delete('/clients/:id', requireAuth('ADMINISTRADOR'), deleteClient);

module.exports = router;
