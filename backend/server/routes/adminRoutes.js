const router = require('express').Router();
const c = require('../controllers/adminController');
const { protect, authorize } = require('../middlewares/authMiddleware');

router.use(protect, authorize('admin'));

router.get('/stats', c.getStats);
router.get('/users', c.getUsers);
router.put('/users/:id/approve', c.approveUser);
router.delete('/users/:id', c.deleteUser);
router.get('/internships', c.getAllInternships);
router.put('/internships/:id/toggle', c.toggleInternship);

module.exports = router;
