import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Question from './models/Question.js';

// Load environment variables
dotenv.config();

const sampleQuestions = [
  {
    questionText: "What is the capital of France?",
    options: [
      { text: "London", isCorrect: false },
      { text: "Berlin", isCorrect: false },
      { text: "Paris", isCorrect: true },
      { text: "Madrid", isCorrect: false }
    ],
    category: "Geography",
    difficulty: "easy",
    explanation: "Paris is the capital and largest city of France."
  },
  {
    questionText: "Which programming language is known as the 'language of the web'?",
    options: [
      { text: "Python", isCorrect: false },
      { text: "Java", isCorrect: false },
      { text: "JavaScript", isCorrect: true },
      { text: "C++", isCorrect: false }
    ],
    category: "Programming",
    difficulty: "medium",
    explanation: "JavaScript is the primary language used for web development and runs in all modern browsers."
  },
  {
    questionText: "What is the chemical symbol for gold?",
    options: [
      { text: "Ag", isCorrect: false },
      { text: "Au", isCorrect: true },
      { text: "Fe", isCorrect: false },
      { text: "Cu", isCorrect: false }
    ],
    category: "Science",
    difficulty: "easy",
    explanation: "Au comes from the Latin word 'aurum' which means gold."
  },
  {
    questionText: "Who painted the Mona Lisa?",
    options: [
      { text: "Vincent van Gogh", isCorrect: false },
      { text: "Pablo Picasso", isCorrect: false },
      { text: "Leonardo da Vinci", isCorrect: true },
      { text: "Michelangelo", isCorrect: false }
    ],
    category: "Art",
    difficulty: "medium",
    explanation: "Leonardo da Vinci painted the Mona Lisa between 1503 and 1519."
  },
  {
    questionText: "What is the largest planet in our solar system?",
    options: [
      { text: "Earth", isCorrect: false },
      { text: "Mars", isCorrect: false },
      { text: "Saturn", isCorrect: false },
      { text: "Jupiter", isCorrect: true }
    ],
    category: "Science",
    difficulty: "easy",
    explanation: "Jupiter is the largest planet in our solar system, with a mass more than twice that of Saturn."
  }
];

const seedQuestions = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGO_URI);
    console.log('✅ Connected to MongoDB Atlas successfully!');

    // Clear existing questions
    await Question.deleteMany({});
    console.log('🗑️  Cleared existing questions');

    // Insert sample questions
    const insertedQuestions = await Question.insertMany(sampleQuestions);
    console.log(`✅ Inserted ${insertedQuestions.length} sample questions`);

    // Display inserted questions
    console.log('\n📝 Sample Questions Added:');
    insertedQuestions.forEach((q, index) => {
      console.log(`${index + 1}. ${q.questionText} (${q.category} - ${q.difficulty})`);
    });

    console.log('\n🎉 Database seeding completed successfully!');
    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    process.exit(1);
  }
};

// Run the seeder
seedQuestions();

