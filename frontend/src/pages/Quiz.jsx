import React, { useState } from 'react';
import { quizQuestions, getQuizResult } from '../data/quizData';

export default function Quiz() {
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);

  function chooseAnswer(questionIndex, optionIndex) {
    setAnswers({
      ...answers,
      [questionIndex]: optionIndex,
    });
    setSubmitted(false);
  }

  function submitQuiz() {
    setSubmitted(true);
  }

  function resetQuiz() {
    setAnswers({});
    setSubmitted(false);
  }

  const result = getQuizResult(answers);

  return (
    <>
      <section className="bg-gradient-to-br from-blue-800 to-blue-700 text-white py-14 px-[8%]">
        <span className="bg-yellow-400 text-black px-3 py-2 rounded text-sm">
          Test Your Knowledge
        </span>

        <h1 className="text-4xl font-bold mt-6">Fair Trials Quiz</h1>

        <p className="mt-4 text-lg">
          Answer the questions and test your knowledge about fair trials and
          judicial integrity.
        </p>
      </section>

      <main className="max-w-4xl mx-auto px-6 py-12">
        <div className="bg-white p-5 rounded-lg mb-8 shadow-sm">
          <h2 className="text-xl font-bold text-blue-900">Quiz Instructions</h2>

          <p className="text-gray-600 mt-3">
            Choose one correct answer for each question. There are 10 questions.
            Each question has one point.
          </p>

          <p className="text-blue-900 font-bold mt-3">
            Answered: {Object.keys(answers).length} / {quizQuestions.length}
          </p>
        </div>

        {quizQuestions.map((question, index) => (
          <div
            key={index}
            className="bg-white p-6 rounded-xl border-l-[5px] border-yellow-500 shadow-md mb-6"
          >
            <h3 className="text-lg font-bold text-blue-900">
              {index + 1}. {question.question}
            </h3>

            {question.options.map((option, optionIndex) => (
              <label
                key={optionIndex}
                className="block bg-gray-100 hover:bg-blue-100 p-3 mt-2.5 rounded-lg cursor-pointer transition-colors"
              >
                <input
                  type="radio"
                  name={'question' + index}
                  checked={answers[index] === optionIndex}
                  onChange={() => chooseAnswer(index, optionIndex)}
                  className="mr-2"
                />
                {option}
              </label>
            ))}
          </div>
        ))}

        <div className="text-center">
          <button
            onClick={submitQuiz}
            className="bg-blue-800 hover:bg-blue-900 text-white py-3.5 px-9 rounded-lg font-bold cursor-pointer transition-colors"
          >
            Submit Answers
          </button>
        </div>

        {submitted && (
          <div className="bg-white p-8 rounded-xl shadow-md mt-8 text-center">
            <h2 className="text-3xl font-bold text-blue-900">Your Result</h2>

            <p className="text-2xl font-bold text-yellow-600 mt-5">
              {result.score} / {quizQuestions.length}
            </p>

            <p className="text-gray-700 mt-3">
              Correct Answers: {result.correct}
            </p>

            <p className="text-gray-700">
              Incorrect Answers: {result.incorrect}
            </p>

            <p className="text-lg font-bold text-blue-900 mt-4">
              {result.score >= 8
                ? 'Excellent Work!'
                : result.score >= 5
                ? 'Good Job! Keep Learning!'
                : 'Keep Practicing!'}
            </p>

            <button
              onClick={resetQuiz}
              className="bg-blue-800 hover:bg-blue-900 text-white py-3.5 px-9 rounded-lg font-bold cursor-pointer mt-6 transition-colors"
            >
              Try Again
            </button>
          </div>
        )}
      </main>
    </>
  );
}
