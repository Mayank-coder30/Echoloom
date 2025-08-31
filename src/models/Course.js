import mongoose from 'mongoose';

const LessonSchema = new mongoose.Schema({
  title: String,
  content: String,
  quiz: [{
    question: String,
    options: [String],
    answer: String,
  }],
});

const CourseSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: String,
  levels: Number,
  lessons: [LessonSchema],
  enrolledUsers: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
  progress: [{
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    completedLessons: [Number],
  }],
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.models.Course || mongoose.model('Course', CourseSchema);
