const router = require('express').Router();
const c = require('../controllers/assessmentController');
const { protect, authorize } = require('../middlewares/authMiddleware');

router.get('/', protect, c.getAll);
router.get('/results', protect, authorize('student'), c.getMyResults);
router.get('/:id', protect, c.getOne);
router.post('/', protect, authorize('admin', 'mentor'), c.create);
router.post('/:id/submit', protect, authorize('student'), c.submit);

module.exports = router;
