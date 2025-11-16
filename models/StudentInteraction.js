import mongoose from 'mongoose';

const studentInteractionSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: [true, 'User ID is required']
  },
  questionId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Question',
    required: [true, 'Question ID is required']
  },
  selectedOption: {
    type: String,
    required: [true, 'Selected option is required']
  },
  isCorrect: {
    type: Boolean,
    required: [true, 'Correctness flag is required']
  },
  timeSpent: {
    type: Number, // in seconds
    default: 0
  },
  attemptNumber: {
    type: Number,
    default: 1
  },
  submittedAt: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true
});

// Compound index to prevent duplicate submissions for the same user and question
studentInteractionSchema.index({ userId: 1, questionId: 1, attemptNumber: 1 }, { unique: true });

export default mongoose.model('StudentInteraction', studentInteractionSchema);

