const router = require('express').Router();
const c = require('../controllers/internshipController');
const { protect, authorize } = require('../middlewares/authMiddleware');

router.get('/', c.getAll);
router.get('/recommended', protect, authorize('student'), c.getRecommended);
router.get('/my', protect, authorize('mentor'), c.getMentorInternships);
router.get('/:id', c.getOne);
router.post('/', protect, authorize('mentor'), c.create);
router.put('/:id', protect, authorize('mentor'), c.update);
router.delete('/:id', protect, authorize('mentor'), c.remove);

module.exports = router;
