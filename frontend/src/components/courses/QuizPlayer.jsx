import React, { useState } from 'react';
import { CheckCircle2, XCircle, Award, HelpCircle, ArrowRight, RotateCcw } from 'lucide-react';

const QuizPlayer = ({ quiz, onComplete }) => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [result, setResult] = useState(null);

  const sampleQuestions = quiz?.questions || [
    {
      questionText: 'What is the primary role of the useEffect hook in React?',
      options: [
        'To directly mutate the browser DOM synchronously',
        'To execute side effects such as data fetching and subscriptions',
        'To convert HTML strings into JavaScript objects',
        'To store global application variables across renders'
      ],
      correctAnswer: 1,
      explanation: 'useEffect handles side effects after DOM mutations, such as fetching data, timer setups, or manual DOM operations.'
    },
    {
      questionText: 'Which HTTP header is standardly used to pass JWT tokens for API authentication?',
      options: [
        'Content-Type: application/jwt',
        'Accept-Encoding: gzip',
        'Authorization: Bearer <token>',
        'X-Access-Control: Allow-Origin'
      ],
      correctAnswer: 2,
      explanation: 'JWT tokens are standardly sent in the Authorization request header formatted as Bearer <token>.'
    },
    {
      questionText: 'What type of database is MongoDB?',
      options: [
        'Relational SQL Database',
        'Document-oriented NoSQL Database',
        'Key-Value Memory Cache',
        'Graph Network Database'
      ],
      correctAnswer: 1,
      explanation: 'MongoDB is a document-oriented NoSQL database that stores data in JSON-like BSON documents.'
    }
  ];

  const currentQ = sampleQuestions[currentQuestionIndex];

  const handleSelectOption = (optionIndex) => {
    if (isSubmitted) return;
    setSelectedAnswers(prev => ({
      ...prev,
      [currentQuestionIndex]: optionIndex
    }));
  };

  const handleSubmitQuiz = () => {
    let correctCount = 0;
    sampleQuestions.forEach((q, idx) => {
      if (selectedAnswers[idx] === q.correctAnswer) {
        correctCount++;
      }
    });

    const scorePercent = Math.round((correctCount / sampleQuestions.length) * 100);
    const passed = scorePercent >= (quiz?.passingScorePercent || 70);

    const resObj = {
      scorePercent,
      correctCount,
      totalQuestions: sampleQuestions.length,
      passed
    };

    setResult(resObj);
    setIsSubmitted(true);
    if (onComplete) onComplete(resObj);
  };

  const handleReset = () => {
    setCurrentQuestionIndex(0);
    setSelectedAnswers({});
    setIsSubmitted(false);
    setResult(null);
  };

  return (
    <div className="glass-card" style={{ padding: '2rem' }}>
      {!isSubmitted ? (
        <div>
          {/* Header */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', paddingBottom: '1rem', borderBottom: '1px solid var(--border-color)' }}>
            <div>
              <span className="badge badge-info">Course Evaluation Quiz</span>
              <h3 style={{ fontSize: '1.25rem', marginTop: '0.4rem' }}>{quiz?.title || 'Knowledge Assessment Quiz'}</h3>
            </div>
            <div style={{ fontWeight: 700, color: 'var(--accent-primary)', fontSize: '0.9rem' }}>
              Question {currentQuestionIndex + 1} of {sampleQuestions.length}
            </div>
          </div>

          {/* Question Text */}
          <h4 style={{ fontSize: '1.1rem', marginBottom: '1.5rem', lineHeight: '1.4' }}>
            {currentQ.questionText}
          </h4>

          {/* Options */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem', marginBottom: '2rem' }}>
            {currentQ.options.map((opt, oIdx) => {
              const isSelected = selectedAnswers[currentQuestionIndex] === oIdx;
              return (
                <button
                  key={oIdx}
                  onClick={() => handleSelectOption(oIdx)}
                  style={{
                    padding: '1rem 1.2rem',
                    borderRadius: 'var(--radius-sm)',
                    background: isSelected ? 'rgba(99, 102, 241, 0.15)' : 'var(--bg-secondary)',
                    border: `2px solid ${isSelected ? 'var(--accent-primary)' : 'var(--border-color)'}`,
                    color: 'var(--text-primary)',
                    textAlign: 'left',
                    cursor: 'pointer',
                    fontSize: '0.95rem',
                    fontWeight: isSelected ? 600 : 400,
                    transition: 'all 0.2s ease',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between'
                  }}
                >
                  <span>{opt}</span>
                  <div style={{
                    width: '20px',
                    height: '20px',
                    borderRadius: '50%',
                    border: `2px solid ${isSelected ? 'var(--accent-primary)' : 'var(--text-muted)'}`,
                    background: isSelected ? 'var(--accent-primary)' : 'transparent',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#fff',
                    fontSize: '0.7rem'
                  }}>
                    {isSelected && '✓'}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Controls */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <button
              disabled={currentQuestionIndex === 0}
              onClick={() => setCurrentQuestionIndex(prev => prev - 1)}
              className="btn btn-secondary btn-sm"
              style={{ opacity: currentQuestionIndex === 0 ? 0.5 : 1 }}
            >
              Previous
            </button>

            {currentQuestionIndex < sampleQuestions.length - 1 ? (
              <button
                onClick={() => setCurrentQuestionIndex(prev => prev + 1)}
                className="btn btn-primary btn-sm"
              >
                Next Question <ArrowRight size={16} />
              </button>
            ) : (
              <button
                onClick={handleSubmitQuiz}
                className="btn btn-primary btn-sm"
                style={{ background: 'var(--success)' }}
              >
                Submit Answers
              </button>
            )}
          </div>
        </div>
      ) : (
        /* Result Screen */
        <div style={{ textAlign: 'center', padding: '1rem 0' }}>
          {result?.passed ? (
            <div style={{ display: 'inline-flex', padding: '1rem', borderRadius: '50%', background: 'rgba(16, 185, 129, 0.15)', marginBottom: '1rem' }}>
              <CheckCircle2 size={56} color="#10b981" />
            </div>
          ) : (
            <div style={{ display: 'inline-flex', padding: '1rem', borderRadius: '50%', background: 'rgba(239, 68, 68, 0.15)', marginBottom: '1rem' }}>
              <XCircle size={56} color="#ef4444" />
            </div>
          )}

          <h2>{result?.passed ? 'Congratulations! Quiz Passed' : 'Quiz Not Passed'}</h2>
          <p style={{ color: 'var(--text-secondary)', marginTop: '0.5rem', marginBottom: '1.5rem' }}>
            You scored <strong>{result?.scorePercent}%</strong> ({result?.correctCount} out of {result?.totalQuestions} correct)
          </p>

          <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem' }}>
            <button onClick={handleReset} className="btn btn-secondary">
              <RotateCcw size={16} /> Retake Quiz
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default QuizPlayer;
