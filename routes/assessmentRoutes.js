import express from 'express';
import { protect } from '../middleware/auth.js';
import Question from '../models/Question.js';
import StudentInteraction from '../models/StudentInteraction.js';

const router = express.Router();

// @desc    Get assessment questions
// @route   GET /api/assessment/questions
// @access  Private
router.get('/questions', protect, async (req, res) => {
  try {
    const questions = await Question.find().select('-options.isCorrect');
    
    res.json({
      success: true,
      count: questions.length,
      questions: questions
    });
  } catch (error) {
    console.error('Error fetching questions:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch questions'
    });
  }
});

// @desc    Submit assessment answer
// @route   POST /api/assessment/submit
// @access  Private
router.post('/submit', protect, async (req, res) => {
  try {
    const { questionId, selectedOption, timeSpent = 0 } = req.body;
    const userId = req.user.id;

    // Validate required fields
    if (!questionId || !selectedOption) {
      return res.status(400).json({
        success: false,
        error: 'Question ID and selected option are required'
      });
    }

    // Get the question to check if answer is correct
    const question = await Question.findById(questionId);
    if (!question) {
      return res.status(404).json({
        success: false,
        error: 'Question not found'
      });
    }

    // Find the correct option
    const correctOption = question.options.find(option => option.isCorrect);
    const isCorrect = correctOption && correctOption.text === selectedOption;

    // Check if user has already attempted this question
    let attemptNumber = 1;
    const existingInteraction = await StudentInteraction.findOne({
      userId,
      questionId
    }).sort({ attemptNumber: -1 });

    if (existingInteraction) {
      attemptNumber = existingInteraction.attemptNumber + 1;
    }

    // Create student interaction
    const studentInteraction = await StudentInteraction.create({
      userId,
      questionId,
      selectedOption,
      isCorrect,
      timeSpent,
      attemptNumber
    });

    res.status(201).json({
      success: true,
      message: 'Assessment submitted successfully',
      isCorrect,
      correctAnswer: correctOption ? correctOption.text : null,
      explanation: question.explanation || '',
      interaction: studentInteraction
    });

  } catch (error) {
    console.error('Error submitting assessment:', error);
    
    if (error.code === 11000) {
      return res.status(400).json({
        success: false,
        error: 'You have already submitted this answer'
      });
    }

    res.status(500).json({
      success: false,
      error: 'Failed to submit assessment'
    });
  }
});

// @desc    Get user's assessment history
// @route   GET /api/assessment/history
// @access  Private
router.get('/history', protect, async (req, res) => {
  try {
    const interactions = await StudentInteraction.find({ userId: req.user.id })
      .populate('questionId', 'questionText category difficulty')
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      count: interactions.length,
      interactions: interactions
    });
  } catch (error) {
    console.error('Error fetching assessment history:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch assessment history'
    });
  }
});

export default router;

