export const sampleQuestions = [
  {
    srNo: 1,
    question: "What is 2 + 3?",
    optionA: "4",
    optionB: "5",
    optionC: "6",
    optionD: "7",
    correctAnswer: "5",
    unitNumber: 1,
  },
  {
    srNo: 2,
    question: "Which data structure follows LIFO?",
    optionA: "Queue",
    optionB: "Array",
    optionC: "Stack",
    optionD: "Linked List",
    correctAnswer: "Stack",
    unitNumber: 2,
  },
  {
    srNo: 3,
    question: "Which language runs in the browser?",
    optionA: "Python",
    optionB: "Java",
    optionC: "C++",
    optionD: "JavaScript",
    correctAnswer: "JavaScript",
    unitNumber: 3,
  },
  {
    srNo: 4,
    question: "HTML stands for?",
    optionA: "Hyper Trainer Marking Language",
    optionB: "Hyper Text Markup Language",
    optionC: "Hyper Text Marketing Language",
    optionD: "High Text Markup Language",
    correctAnswer: "Hyper Text Markup Language",
    unitNumber: 3,
  },
  {
    srNo: 5,
    question: "Which is not a programming language?",
    optionA: "Python",
    optionB: "Java",
    optionC: "HTTP",
    optionD: "C++",
    correctAnswer: "HTTP",
    unitNumber: 1,
  },

  /* ===== 45 MORE QUESTIONS ===== */

  ...Array.from({ length: 45 }, (_, i) => {
    const n = i + 6;
    const a = Math.floor(Math.random() * 10) + 1;
    const b = Math.floor(Math.random() * 10) + 1;
    const correct = a + b;

    return {
      srNo: n,
      question: `What is ${a} + ${b}?`,
      optionA: String(correct - 1),
      optionB: String(correct),
      optionC: String(correct + 1),
      optionD: String(correct + 2),
      correctAnswer: String(correct),
      unitNumber: Math.floor(Math.random() * 5) + 1,
    };
  }),
].flat();
