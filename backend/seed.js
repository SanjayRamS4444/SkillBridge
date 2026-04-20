require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('./server/models/User');
const { Assessment } = require('./server/models/Assessment');

const seed = async () => {
  await mongoose.connect(process.env.MONGO_URI);
  console.log('Connected to MongoDB');

  // Create admin
  const existing = await User.findOne({ email: 'admin@skillbridge.com' });
  if (!existing) {
    await User.create({
      name: 'Admin',
      email: 'admin@skillbridge.com',
      password: 'admin123',
      role: 'admin',
      isVerified: true,
      isApproved: true,
    });
    console.log('Admin created: admin@skillbridge.com / admin123');
  }

  // Seed assessments
  const count = await Assessment.countDocuments();
  if (count === 0) {
    await Assessment.insertMany([
      {
        title: 'JavaScript Fundamentals',
        skillCategory: 'JavaScript',
        questions: [
          { question: 'What does "typeof null" return?', options: ['null', 'object', 'undefined', 'string'], correct: 1 },
          { question: 'Which method adds an element to the end of an array?', options: ['push()', 'pop()', 'shift()', 'unshift()'], correct: 0 },
          { question: 'What is a closure in JavaScript?', options: ['A loop', 'A function with access to its outer scope', 'An error handler', 'A class'], correct: 1 },
          { question: 'What does "=== " check?', options: ['Value only', 'Type only', 'Value and type', 'Reference'], correct: 2 },
          { question: 'Which keyword declares a block-scoped variable?', options: ['var', 'let', 'function', 'global'], correct: 1 },
        ],
      },
      {
        title: 'Python Basics',
        skillCategory: 'Python',
        questions: [
          { question: 'What is the output of print(type([]))?', options: ['<class list>', "<class 'list'>", 'list', 'Array'], correct: 1 },
          { question: 'Which is used to define a function in Python?', options: ['function', 'def', 'fun', 'define'], correct: 1 },
          { question: 'What does len() do?', options: ['Returns last element', 'Returns length', 'Deletes element', 'Sorts list'], correct: 1 },
          { question: 'How do you start a comment in Python?', options: ['//', '#', '/*', '--'], correct: 1 },
          { question: 'What is a list comprehension?', options: ['A loop', 'A concise way to create lists', 'A class', 'A module'], correct: 1 },
        ],
      },
      {
        title: 'React Essentials',
        skillCategory: 'React',
        questions: [
          { question: 'What hook manages local state in React?', options: ['useEffect', 'useState', 'useContext', 'useRef'], correct: 1 },
          { question: 'What does JSX stand for?', options: ['JavaScript XML', 'Java Syntax Extension', 'JSON XML', 'JavaScript Extra'], correct: 0 },
          { question: 'What is a prop in React?', options: ['State variable', 'Data passed to a component', 'A lifecycle method', 'A hook'], correct: 1 },
          { question: 'Which hook runs after every render?', options: ['useState', 'useCallback', 'useEffect', 'useMemo'], correct: 2 },
          { question: 'What is the virtual DOM?', options: ['A browser API', 'A lightweight copy of the real DOM', 'A database', 'A CSS framework'], correct: 1 },
        ],
      },
    ]);
    console.log('Assessments seeded');
  }

  console.log('Seeding complete!');
  process.exit(0);
};

seed().catch(err => { console.error(err); process.exit(1); });
