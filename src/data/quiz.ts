export type Lang = 'en' | 'kn';

export interface LocalizedText {
  en: string;
  kn: string;
}

export interface QuizQuestion {
  id: number;
  question: LocalizedText;
  options: LocalizedText[];
  correctIndex: number;
}

export const QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    question: { en: 'What is the capital of Karnataka?', kn: 'ಕರ್ನಾಟಕದ ರಾಜಧಾನಿ ಯಾವುದು?' },
    options: [
      { en: 'Bengaluru', kn: 'ಬೆಂಗಳೂರು' },
      { en: 'Mysuru', kn: 'ಮೈಸೂರು' },
      { en: 'Mangaluru', kn: 'ಮಂಗಳೂರು' },
      { en: 'Hubballi', kn: 'ಹುಬ್ಬಳ್ಳಿ' },
    ],
    correctIndex: 0,
  },
  {
    id: 2,
    question: { en: 'How many days are there in a leap year?', kn: 'ಅಧಿಕ ವರ್ಷದಲ್ಲಿ ಎಷ್ಟು ದಿನಗಳಿರುತ್ತವೆ?' },
    options: [
      { en: '365', kn: '೩೬೫' },
      { en: '366', kn: '೩೬೬' },
      { en: '364', kn: '೩೬೪' },
      { en: '367', kn: '೩೬೭' },
    ],
    correctIndex: 1,
  },
  {
    id: 3,
    question: { en: 'Which is the largest ocean on Earth?', kn: 'ಭೂಮಿಯ ಅತಿ ದೊಡ್ಡ ಸಾಗರ ಯಾವುದು?' },
    options: [
      { en: 'Atlantic Ocean', kn: 'ಅಟ್ಲಾಂಟಿಕ್ ಸಾಗರ' },
      { en: 'Indian Ocean', kn: 'ಹಿಂದೂ ಮಹಾಸಾಗರ' },
      { en: 'Pacific Ocean', kn: 'ಪೆಸಿಫಿಕ್ ಮಹಾಸಾಗರ' },
      { en: 'Arctic Ocean', kn: 'ಆರ್ಕ್ಟಿಕ್ ಸಾಗರ' },
    ],
    correctIndex: 2,
  },
  {
    id: 4,
    question: { en: 'What is 7 x 8?', kn: '೭ x ೮ ಎಷ್ಟು?' },
    options: [
      { en: '54', kn: '೫೪' },
      { en: '56', kn: '೫೬' },
      { en: '48', kn: '೪೮' },
      { en: '64', kn: '೬೪' },
    ],
    correctIndex: 1,
  },
  {
    id: 5,
    question: { en: 'Which planet is known as the Red Planet?', kn: 'ಯಾವ ಗ್ರಹವನ್ನು ಕೆಂಪು ಗ್ರಹ ಎಂದು ಕರೆಯುತ್ತಾರೆ?' },
    options: [
      { en: 'Venus', kn: 'ಶುಕ್ರ' },
      { en: 'Jupiter', kn: 'ಗುರು' },
      { en: 'Saturn', kn: 'ಶನಿ' },
      { en: 'Mars', kn: 'ಮಂಗಳ' },
    ],
    correctIndex: 3,
  },
  {
    id: 6,
    question: { en: 'Which animal is called the ship of the desert?', kn: 'ಯಾವ ಪ್ರಾಣಿಯನ್ನು ಮರುಭೂಮಿಯ ಹಡಗು ಎಂದು ಕರೆಯುತ್ತಾರೆ?' },
    options: [
      { en: 'Horse', kn: 'ಕುದುರೆ' },
      { en: 'Camel', kn: 'ಒಂಟೆ' },
      { en: 'Donkey', kn: 'ಕತ್ತೆ' },
      { en: 'Elephant', kn: 'ಆನೆ' },
    ],
    correctIndex: 1,
  },
  {
    id: 7,
    question: { en: 'What is the national bird of India?', kn: 'ಭಾರತದ ರಾಷ್ಟ್ರೀಯ ಪಕ್ಷಿ ಯಾವುದು?' },
    options: [
      { en: 'Parrot', kn: 'ಗಿಳಿ' },
      { en: 'Crow', kn: 'ಕಾಗೆ' },
      { en: 'Peacock', kn: 'ನವಿಲು' },
      { en: 'Hen', kn: 'ಕೋಳಿ' },
    ],
    correctIndex: 2,
  },
  {
    id: 8,
    question: { en: 'How many colours are in a rainbow?', kn: 'ಬಿಂಬದಲ್ಲಿ ಎಷ್ಟು ಬಣ್ಣಗಳಿರುತ್ತವೆ?' },
    options: [
      { en: '5', kn: '೫' },
      { en: '6', kn: '೬' },
      { en: '8', kn: '೮' },
      { en: '7', kn: '೭' },
    ],
    correctIndex: 3,
  },
  {
    id: 9,
    question: { en: 'Which is the longest river in the world?', kn: 'ಪ್ರಪಂಚದ ಅತಿ ಉದ್ದದ ನದಿ ಯಾವುದು?' },
    options: [
      { en: 'Nile', kn: 'ನೈಲ್' },
      { en: 'Amazon', kn: 'ಅಮೆಜಾನ್' },
      { en: 'Ganga', kn: 'ಗಂಗಾ' },
      { en: 'Kaveri', kn: 'ಕಾವೇರಿ' },
    ],
    correctIndex: 0,
  },
  {
    id: 10,
    question: { en: 'What do bees make?', kn: 'ಜೇನುನೊಣಗಳು ಏನನ್ನು ತಯಾರಿಸುತ್ತವೆ?' },
    options: [
      { en: 'Milk', kn: 'ಹಾಲು' },
      { en: 'Honey', kn: 'ಜೇನು' },
      { en: 'Butter', kn: 'ಬೆಣ್ಣೆ' },
      { en: 'Cheese', kn: 'ಚೀಸ್' },
    ],
    correctIndex: 1,
  },
];

export const UI_STRINGS: Record<string, LocalizedText> = {
  welcome: { en: 'THE CHAOS QUIZ SHOW', kn: 'ಕೇಾಸ ಕ್ವಿಜ್ ಪ್ರದರ್ಶನ' },
  subtitle: {
    en: 'Welcome to the easiest quiz that you will never be able to finish!',
    kn: 'ನೀವು ಎಂದಿಗೂ ಮುಗಿಸಲಾಗದ ಅತಿ ಸುಲಭ ಕ್ವಿಜ್‌ಗೆ ಸ್ವಾಗತ!',
  },
  start: { en: 'START THE QUIZ', kn: 'ಕ್ವಿಜ್ ಪ್ರಾರಂಭಿಸಿ' },
  player: { en: 'Player', kn: 'ಆಟಗಾರ' },
  score: { en: 'Score', kn: 'ಅಂಕ' },
  question: { en: 'Question', kn: 'ಪ್ರಶ್ನೆ' },
  next: { en: 'NEXT QUESTION', kn: 'ಮುಂದಿನ ಪ್ರಶ್ನೆ' },
  correct: { en: 'CORRECT!', kn: 'ಸರಿಯಾಗಿದೆ!' },
  wrong: { en: 'WRONG!', kn: 'ತಪ್ಪಾಗಿದೆ!' },
  correctAnswer: { en: 'The right answer was: ', kn: 'ಸರಿಯಾದ ಉತ್ತರ: ' },
  shakeTitle: { en: 'SHAKE CHALLENGE', kn: 'ಶೇಕ್ ಸವಾಲು' },
  shakeDesc: {
    en: 'Shake your mouse like crazy to earn bonus points! Faster = more points!',
    kn: 'ಬೋನಸ್ ಅಂಕಗಳಿಗಾಗಿ ಮೌಸ್ ಅನ್ನು ವೇಗವಾಗಿ ಅಲುಗಾಡಿಸಿ! ವೇಗ = ಹೆಚ್ಚು ಅಂಕ!',
  },
  shakeMobile: {
    en: 'On mobile: swipe rapidly back and forth on the screen!',
    kn: 'ಮೊಬೈಲ್‌ನಲ್ಲಿ: ಪರದೆಯ ಮೇಲೆ ವೇಗವಾಗಿ ಸ್ವೈಪ್ ಮಾಡಿ!',
  },
  shakeSpeed: { en: 'SHAKE SPEED', kn: 'ಶೇಕ್ ವೇಗ' },
  shakeBonus: { en: 'Shake bonus', kn: 'ಶೇಕ್ ಬೋನಸ್' },
  bonusMax: { en: 'MAX BONUS REACHED!', kn: 'ಗರಿಷ್ಠ ಬೋನಸ್!' },
  finalTitle: { en: 'CONGRATULATIONS! YOU SURVIVED THE CHAOS!', kn: 'ಅಭಿನಂದನೆಗಳು! ನೀವು ಕೇಾಸದಿಂದ ಪಾರಾದರು!' },
  playAgain: { en: 'PLAY AGAIN', kn: 'ಮತ್ತೆ ಆಟವಾಡಿ' },
  share: { en: 'SHARE YOUR SCORE', kn: 'ಅಂಕ ಹಂಚಿಕೊಳ್ಳಿ' },
  finalScore: { en: 'FINAL SCORE', kn: 'ಅಂತಿಮ ಅಂಕ' },
  right: { en: 'Correct answers', kn: 'ಸರಿಯಾದ ಉತ್ತರಗಳು' },
  wrongAnswers: { en: 'Wrong answers', kn: 'ತಪ್ಪಾದ ಉತ್ತರಗಳು' },
  quizPoints: { en: 'Quiz points', kn: 'ಕ್ವಿಜ್ ಅಂಕಗಳು' },
  category: { en: 'Your category', kn: 'ನಿಮ್ಮ ಶ್ರೇಣಿ' },
  copied: { en: 'COPIED!', kn: 'ನಕಲಾಗಿದೆ!' },
};

export const SCORE_CATEGORIES: LocalizedText[] = [
  { en: 'ULTIMATE CHAOS LEGEND', kn: 'ಅಂತಿಮ ಕೇಾಸ್ ದಂತಕಥೆ' },
  { en: 'MOUSE DESTROYER', kn: 'ಮೌಸ್ ನಾಶಕ' },
  { en: 'LANGUAGE CONFUSION CHAMPION', kn: 'ಭಾಷಾ ಗೊಂದಲ ಚಾಂಪಿಯನ್' },
  { en: 'PROFESSIONAL BUTTON CLICKER', kn: 'ವೃತ್ತಿಪರ ಬಟನ್ ಒತ್ತುಗ' },
  { en: 'QUIZ SURVIVOR', kn: 'ಕ್ವಿಜ್ ಬದುಕುಳಿದವನು' },
];
