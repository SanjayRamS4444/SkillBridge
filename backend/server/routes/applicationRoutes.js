const router = require('express').Router();
const c = require('../controllers/applicationController');
const { protect, authorize } = require('../middlewares/authMiddleware');

router.post('/:id/apply', protect, authorize('student'), c.apply);
router.get('/my', protect, authorize('student'), c.getMyApplications);
router.get('/internship/:id', protect, authorize('mentor'), c.getInternshipApplications);
router.put('/:id/status', protect, authorize('mentor'), c.updateStatus);

module.exports = router;
