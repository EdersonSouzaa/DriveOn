const { Router } = require('express');
const {
  createRental,
  listMyRentals,
  cancelRental,
} = require('../controllers/rentalController');
const { requireAuth } = require('../middlewares/auth');

const router = Router();

router.use(requireAuth('CLIENTE'));

router.post('/', createRental);
router.get('/mine', listMyRentals);
router.delete('/:id', cancelRental);

module.exports = router;
