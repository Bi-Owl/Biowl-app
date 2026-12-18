const jwt = require('jsonwebtoken');
const Exam = require('../models/exam');
const UserExam = require('../models/userExam');
const UserExamAttempt = require('../models/userExamAttempt');
const Question = require('../models/question');
const Explanation = require('../models/explanation');

// @desc    Start or resume an exam attempt
// @route   POST /api/exams/:examId/start
// @access  Private
const startAttempt = async (req, res) => {
  try {
    const { examId } = req.params;
    const userId = req.user.id;

    // 1. Check if user has purchased the exam
    const userExam = await UserExam.findOne({ where: { UserId: userId, ExamId: examId } });
    if (!userExam) {
      return res.status(403).json({ message: 'شما این آزمون را خریداری نکرده‌اید.' });
    }

    // 2. Get Exam details
    const exam = await Exam.findByPk(examId);
    if (!exam) {
      return res.status(404).json({ message: 'آزمون یافت نشد.' });
    }

    // 3. Ensure exam has started (exams remain takeable after endTime, but late attempts are excluded from ranking)
    const now = new Date();
    if (exam.startTime && now < new Date(exam.startTime)) {
      return res.status(403).json({ message: 'این آزمون هنوز شروع نشده است.' });
    }

    // 4. Find or create an attempt
    let attempt = await UserExamAttempt.findOne({ where: { UserId: userId, ExamId: examId } });

    if (attempt) {
      // If attempt is already completed, deny access
      if (attempt.status === 'completed') {
        return res.status(403).json({ message: 'شما قبلاً این آزمون را به پایان رسانده‌اید.' });
      }
    } else {
      // If no attempt exists, create one
      attempt = await UserExamAttempt.create({
        UserId: userId,
        ExamId: examId,
        startedAt: new Date(),
        status: 'in_progress',
        answers: {}, // Initialize with empty answers
      });
    }

    // 5. Calculate remaining time
    const timeElapsed = now.getTime() - new Date(attempt.startedAt).getTime(); // in milliseconds
    const remainingTime = (exam.duration * 60 * 1000) - timeElapsed;

    if (remainingTime <= 0) {
      attempt.status = 'completed';
      attempt.finishedAt = new Date();
      await attempt.save();
      return res.status(403).json({ message: 'زمان شما برای این آزمون به پایان رسیده است.' });
    }
    
    // 6. Generate a short-lived JWT for this specific attempt
    const examToken = jwt.sign(
      { id: userId, attemptId: attempt.id }, // Use 'id' to be compatible with 'protect' middleware
      process.env.JWT_SECRET,
      { expiresIn: Math.ceil(remainingTime / 1000) } // expiresIn is in seconds
    );

    // 7. Fetch questions without answers
    const questions = await Question.findAll({
        where: { ExamId: examId },
        attributes: { exclude: ['correctOption', 'correctNumericAnswer'] }
    });

    const explanations = await Explanation.findAll({
        where: { ExamId: examId }
    });

    res.json({
      message: 'آزمون با موفقیت شروع شد.',
      exam: {
        id: exam.id,
        name: exam.name,
        duration: exam.duration,
      },
      attempt: {
        id: attempt.id,
        startedAt: attempt.startedAt,
        status: attempt.status,
        answers: attempt.answers,
      },
      questions,
      explanations,
      remainingTime, // in milliseconds
      examToken,
    });

  } catch (error) {
    console.error('Error starting exam attempt:', error);
    res.status(500).json({ message: 'خطای سرور' });
  }
};

// @desc    Update an answer for a question in an attempt
// @route   PUT /api/attempts/:attemptId/answer
// @access  Private (with exam token)
const updateAnswer = async (req, res) => {
    try {
        const { attemptId } = req.params;
        const { questionId, answer } = req.body;

        // The examAuthMiddleware will validate the token and ensure the attempt belongs to the user.
        // We retrieve the attempt from the request object, which is attached by the middleware.
        const attempt = req.attempt;

        // 1. Double-check if the attempt is still in progress
        if (attempt.status === 'completed') {
            return res.status(403).json({ message: 'این آزمون قبلاً تکمیل شده است.' });
        }

        // 2. Validate questionId and answer if necessary (e.g., ensure question belongs to the exam)
        // For now, we'll trust the client is sending valid data for simplicity.

        // 3. Update the answers JSON object
        // The 'answers' field is a JSON field, so we can directly manipulate it.
        const updatedAnswers = {
            ...attempt.answers,
            [questionId]: answer, // Add or update the answer for the given questionId
        };
        
        attempt.answers = updatedAnswers;

        // 4. Save the updated attempt
        await attempt.save();

        res.json({
            message: 'پاسخ شما ذخیره شد.',
            answers: attempt.answers,
        });

    } catch (error) {
        console.error('Error updating answer:', error);
        res.status(500).json({ message: 'خطای سرور' });
    }
};

// @desc    Finish an exam attempt
// @route   POST /api/attempts/:attemptId/finish
// @access  Private
const finishAttempt = async (req, res) => {
    try {
        const { attemptId } = req.params;
        const userId = req.user.id;
        
        const attempt = await UserExamAttempt.findByPk(attemptId);

        if (!attempt) {
          return res.status(404).json({ message: 'آزمون یافت نشد.' });
        }
    
        // Verify ownership if the user is not calling via the specific exam token
        if (attempt.UserId !== userId) {
          return res.status(403).json({ message: 'شما اجازه دسترسی به این عملیات را ندارید.' });
        }

        // 1. Check if the attempt is already completed
        if (attempt.status === 'completed') {
            return res.status(400).json({ message: 'این آزمون قبلاً به عنوان تکمیل شده علامت‌گذاری شده است.' });
        }

        // 2. Mark the attempt as completed
        attempt.status = 'completed';
        attempt.finishedAt = new Date();

        // 3. Save the changes
        await attempt.save();

        res.json({
            message: 'آزمون شما با موفقیت ثبت شد.',
            attempt: {
                id: attempt.id,
                status: attempt.status,
                finishedAt: attempt.finishedAt,
            }
        });

    } catch (error) {
        console.error('Error finishing attempt:', error);
        res.status(500).json({ message: 'خطای سرور' });
    }
};

// @desc    Get a completed attempt for review
// @route   GET /api/attempts/:attemptId/review
// @access  Private
const reviewAttempt = async (req, res) => {
  try {
    const { attemptId } = req.params;
    const userId = req.user.id;

    const attempt = await UserExamAttempt.findByPk(attemptId);

    if (!attempt) {
      return res.status(404).json({ message: 'نتیجه آزمون یافت نشد.' });
    }

    if (attempt.UserId !== userId) {
      return res.status(403).json({ message: 'شما اجازه دسترسی به این نتیجه را ندارید.' });
    }

    if (attempt.status !== 'completed') {
      return res.status(403).json({ message: 'این آزمون هنوز به پایان نرسیده است.' });
    }

    const questions = await Question.findAll({
        where: { ExamId: attempt.ExamId },
        attributes: { exclude: ['correctOption', 'correctNumericAnswer'] }
    });

    const explanations = await Explanation.findAll({
        where: { ExamId: attempt.ExamId }
    });

    res.json({
      attempt,
      questions,
      explanations,
    });

  } catch (error) {
    console.error('Error reviewing exam attempt:', error);
    res.status(500).json({ message: 'خطای سرور' });
  }
};


module.exports = {
  startAttempt,
  updateAnswer,
  finishAttempt,
  reviewAttempt,
};
