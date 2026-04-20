const Message = require('../models/Message');
const User = require('../models/User');

exports.getConversation = async (req, res) => {
  try {
    const messages = await Message.find({
      $or: [
        { sender: req.user._id, receiver: req.params.userId },
        { sender: req.params.userId, receiver: req.user._id },
      ],
    }).sort('createdAt');
    await Message.updateMany(
      { sender: req.params.userId, receiver: req.user._id, read: false },
      { read: true }
    );
    res.json(messages);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.send = async (req, res) => {
  try {
    const msg = await Message.create({
      sender: req.user._id,
      receiver: req.params.userId,
      content: req.body.content,
    });
    res.status(201).json(msg);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getContacts = async (req, res) => {
  try {
    const messages = await Message.find({
      $or: [{ sender: req.user._id }, { receiver: req.user._id }],
    }).sort('-createdAt');
    const contactIds = new Set();
    messages.forEach(m => {
      const other = m.sender.toString() === req.user._id.toString() ? m.receiver : m.sender;
      contactIds.add(other.toString());
    });
    const contacts = await User.find({ _id: { $in: [...contactIds] } }).select('name avatar role company designation');
    res.json(contacts);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
