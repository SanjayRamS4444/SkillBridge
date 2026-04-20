const router = require('express').Router();
const c = require('../controllers/messageController');
const { protect } = require('../middlewares/authMiddleware');

router.get('/contacts', protect, c.getContacts);
router.get('/:userId', protect, c.getConversation);
router.post('/:userId', protect, c.send);

module.exports = router;
