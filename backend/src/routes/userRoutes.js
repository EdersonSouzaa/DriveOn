const { Router } = require('express');
const {
  getProfile,
  updateProfile,
  listClients,
  deleteClient,
} = require('../controllers/userController');

const router = Router();

router.get('/profile', getProfile);
router.put('/profile', updateProfile);
router.get('/clients', listClients);
router.delete('/clients/:id', deleteClient);

module.exports = router;
