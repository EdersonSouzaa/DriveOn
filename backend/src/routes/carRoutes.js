const { Router } = require('express');
const { listCars, createCar, deleteCar } = require('../controllers/carController');
const { requireAuth } = require('../middlewares/auth');

const router = Router();

router.get('/', listCars);
router.post('/', requireAuth('ADMINISTRADOR'), createCar);
router.delete('/:id', requireAuth('ADMINISTRADOR'), deleteCar);

module.exports = router;
