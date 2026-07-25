const { Router } = require('express');
const { listCars, createCar, deleteCar } = require('../controllers/carController');

const router = Router();

router.get('/', listCars);
router.post('/', createCar);
router.delete('/:id', deleteCar);

module.exports = router;
