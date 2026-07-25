const { Router } = require('express');
const {
  createRental,
  listMyRentals,
  cancelRental,
} = require('../controllers/rentalController');

const router = Router();

router.post('/', createRental);
router.get('/mine', listMyRentals);
router.delete('/:id', cancelRental);

module.exports = router;
