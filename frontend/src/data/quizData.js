export const quizQuestions = [
  {
    question: 'What is a fair trial?',
    options: [
      'A private decision',
      'A fair hearing before an independent court',
      'A decision without evidence',
      'A trial without rules',
    ],
    correct: 1,
  },
  {
    question: 'What does presumption of innocence mean?',
    options: [
      'Everyone is guilty',
      'Everyone is innocent until proven guilty',
      'Judges are always wrong',
      'There is no need for evidence',
    ],
    correct: 1,
  },
  {
    question: "Who should prove the accused person's guilt?",
    options: ['The prosecution', 'The family', 'The public', 'The judge alone'],
    correct: 0,
  },
  {
    question: 'What is judicial independence?',
    options: [
      'Judges follow public pressure',
      'Judges work without interference',
      'Judges ignore the law',
      'Judges favor rich people',
    ],
    correct: 1,
  },
  {
    question: 'What does equality before the law mean?',
    options: [
      'Only some people have rights',
      'Rich people have more rights',
      'Everyone is treated equally under the law',
      'Laws apply only to citizens',
    ],
    correct: 2,
  },
  {
    question: 'Why is legal defense important?',
    options: [
      "It helps protect people's rights",
      'It removes all laws',
      'It prevents court hearings',
      'It replaces judges',
    ],
    correct: 0,
  },
  {
    question: 'What is the role of a judge?',
    options: [
      'To make decisions based on law and evidence',
      'To follow social media opinions',
      'To ignore evidence',
      'To choose a favorite person',
    ],
    correct: 0,
  },
  {
    question: 'Why are public hearings important?',
    options: [
      'They hide information',
      'They promote transparency',
      'They prevent justice',
      'They remove legal rights',
    ],
    correct: 1,
  },
  {
    question: 'What is a fundamental human right?',
    options: [
      'A privilege for rich people',
      'A right that belongs to every person',
      'A right only for judges',
      'A temporary rule',
    ],
    correct: 1,
  },
  {
    question: 'What do fair trials help prevent?',
    options: [
      'Equality',
      'Education',
      'Injustice and abuse of power',
      'Legal protection',
    ],
    correct: 2,
  },
];

export function getQuizResult(answers) {
  let correct = 0;

  quizQuestions.forEach((question, index) => {
    if (answers[index] === question.correct) {
      correct++;
    }
  });

  return {
    score: correct,
    correct,
    incorrect: quizQuestions.length - correct,
  };
}
