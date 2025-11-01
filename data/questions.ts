
import { Question, QuestionType } from '../types';

export const questions: Question[] = [
  {
    id: 1,
    category: 'Vocabulary',
    type: QuestionType.FILL_IN_THE_BLANK,
    questionText: ['An ', ' app uses AI to transform users\' photos into professional-looking digital images.'],
    options: [
      { text: 'art generator', isCorrect: true },
      { text: 'diet tracker', isCorrect: false },
      { text: 'speaking coach', isCorrect: false },
      { text: 'navigation', isCorrect: false },
    ],
    correctAnswer: 'art generator',
    explanation: 'An "art generator" is an application that creates or modifies images using artificial intelligence.'
  },
  {
    id: 2,
    category: 'Vocabulary',
    type: QuestionType.FILL_IN_THE_BLANK,
    questionText: ['A ', ' app records spoken language and gives users personalised feedback to help them improve their pronunciation.'],
    options: [
      { text: 'navigation', isCorrect: false },
      { text: 'speaking coach', isCorrect: true },
      { text: 'diet tracker', isCorrect: false },
      { text: 'private digital assistant', isCorrect: false },
    ],
    correctAnswer: 'speaking coach',
    explanation: 'A "speaking coach" app focuses on helping users improve their pronunciation and speaking skills.'
  },
  {
    id: 3,
    category: 'Vocabulary',
    type: QuestionType.FILL_IN_THE_BLANK,
    questionText: ['A ', ' app uses smartphone GPS to show users the best route to a location at different times of the day.'],
    options: [
      { text: 'art generator', isCorrect: false },
      { text: 'diet tracker', isCorrect: false },
      { text: 'navigation', isCorrect: true },
      { text: 'speaking coach', isCorrect: false },
    ],
    correctAnswer: 'navigation',
    explanation: 'A "navigation" app is designed to provide directions and find routes, using technologies like GPS.'
  },
  {
    id: 4,
    category: 'Vocabulary',
    type: QuestionType.FILL_IN_THE_BLANK,
    questionText: ['A ', ' app monitors users\' food intake and recommends what they should eat on a daily basis.'],
    options: [
      { text: 'speaking coach', isCorrect: false },
      { text: 'diet tracker', isCorrect: true },
      { text: 'art generator', isCorrect: false },
      { text: 'navigation', isCorrect: false },
    ],
    correctAnswer: 'diet tracker',
    explanation: 'A "diet tracker" app helps users monitor their food consumption for health and fitness goals.'
  },
  {
    id: 5,
    category: 'Vocabulary',
    type: QuestionType.FILL_IN_THE_BLANK,
    questionText: ['A ', ' app responds to questions and performs simple tasks.'],
    options: [
      { text: 'private digital assistant', isCorrect: true },
      { text: 'navigation', isCorrect: false },
      { text: 'diet tracker', isCorrect: false },
      { text: 'art generator', isCorrect: false },
    ],
    correctAnswer: 'private digital assistant',
    explanation: 'A "private digital assistant" (like Siri or Alexa) is designed to assist with tasks and answer questions.'
  },
  {
    id: 6,
    category: 'Vocabulary',
    type: QuestionType.MULTIPLE_CHOICE,
    questionText: 'Which app matches this description: "This app can turn my photos into stunning digital paintings."?',
    options: [
      { text: 'Art Generator', isCorrect: true },
      { text: 'Speaking Coach', isCorrect: false },
      { text: 'Navigation App', isCorrect: false },
      { text: 'Diet Tracker', isCorrect: false },
    ],
    correctAnswer: 'Art Generator',
    explanation: 'Creating "stunning digital paintings" from photos is the primary function of an Art Generator app.'
  },
  {
    id: 7,
    category: 'Vocabulary',
    type: QuestionType.MULTIPLE_CHOICE,
    questionText: 'Which app matches this description: "This app gives me useful tips to help me improve my accent and confidence in communication."?',
    options: [
      { text: 'Private Digital Assistant', isCorrect: false },
      { text: 'Diet Tracker', isCorrect: false },
      { text: 'Speaking Coach', isCorrect: true },
      { text: 'Navigation App', isCorrect: false },
    ],
    correctAnswer: 'Speaking Coach',
    explanation: 'Improving accent and communication confidence are key features of a Speaking Coach app.'
  },
    {
    id: 8,
    category: 'Vocabulary',
    type: QuestionType.MULTIPLE_CHOICE,
    questionText: 'Which app matches this description: "With simple verbal instructions, this app assists me in my daily activities."?',
    options: [
      { text: 'Private Digital Assistant', isCorrect: true },
      { text: 'Art Generator', isCorrect: false },
      { text: 'Speaking Coach', isCorrect: false },
      { text: 'Navigation App', isCorrect: false },
    ],
    correctAnswer: 'Private Digital Assistant',
    explanation: 'Following verbal instructions to assist with daily tasks is the core function of a Private Digital Assistant.'
  },
    {
    id: 9,
    category: 'Vocabulary',
    type: QuestionType.MULTIPLE_CHOICE,
    questionText: 'Which app matches this description: "This app gives me visual directions so that I can easily reach my destination."?',
    options: [
      { text: 'Diet Tracker', isCorrect: false },
      { text: 'Art Generator', isCorrect: false },
      { text: 'Speaking Coach', isCorrect: false },
      { text: 'Navigation App', isCorrect: true },
    ],
    correctAnswer: 'Navigation App',
    explanation: 'Providing visual directions to a destination is the main purpose of a Navigation App.'
  },
  {
    id: 10,
    category: 'Vocabulary',
    type: QuestionType.MULTIPLE_CHOICE,
    questionText: 'Which app matches this description: "This app helps me to ensure that I\'m getting enough nutrients in my meals."?',
    options: [
      { text: 'Navigation App', isCorrect: false },
      { text: 'Diet Tracker', isCorrect: true },
      { text: 'Art Generator', isCorrect: false },
      { text: 'Speaking Coach', isCorrect: false },
    ],
    correctAnswer: 'Diet Tracker',
    explanation: 'Tracking nutrients in meals is a core feature of a Diet Tracker app.'
  },
  {
    id: 11,
    category: 'Grammar',
    type: QuestionType.MULTIPLE_CHOICE,
    questionText: 'Choose the correct option: Sebastian said that he ___ an interesting article about rescue robots the day before.',
    options: [
      { text: 'read', isCorrect: false },
      { text: 'has read', isCorrect: false },
      { text: 'had read', isCorrect: true },
      { text: 'reading', isCorrect: false },
    ],
    correctAnswer: 'had read',
    explanation: 'In reported speech, Past Simple ("read") often changes to Past Perfect ("had read"). Also, "yesterday" changes to "the day before".'
  },
  {
    id: 12,
    category: 'Grammar',
    type: QuestionType.MULTIPLE_CHOICE,
    questionText: 'Choose the correct option: Tammy said that she was going to attend a seminar on AI technology ___.',
    options: [
      { text: 'tomorrow', isCorrect: false },
      { text: 'the next day', isCorrect: true },
      { text: 'the previous day', isCorrect: false },
      { text: 'yesterday', isCorrect: false },
    ],
    correctAnswer: 'the next day',
    explanation: 'In reported speech, time expressions change. "Tomorrow" becomes "the next day" or "the following day".'
  },
  {
    id: 13,
    category: 'Grammar',
    type: QuestionType.MULTIPLE_CHOICE,
    questionText: 'Choose the correct option: Oliver asked me whether I ___ to the robotics convention that weekend.',
    options: [
      { text: 'go', isCorrect: false },
      { text: 'went', isCorrect: false },
      { text: 'had gone', isCorrect: true },
      { text: 'have gone', isCorrect: false },
    ],
    correctAnswer: 'had gone',
    explanation: 'When reporting a past question, the tense shifts back. If the original question was in the past ("Did you go?"), it becomes Past Perfect ("had gone").'
  },
  {
    id: 14,
    category: 'Grammar',
    type: QuestionType.MULTIPLE_CHOICE,
    questionText: 'Choose the correct option: Amanda says that her factory ___ using manufacturing industrial robots next month.',
    options: [
      { text: 'would start', isCorrect: false },
      { text: 'had started', isCorrect: false },
      { text: 'will start', isCorrect: true },
      { text: 'was starting', isCorrect: false },
    ],
    correctAnswer: 'will start',
    explanation: 'The reporting verb is in the present tense ("says"), so there is no tense change for the reported clause. "will start" remains "will start".'
  },
  {
    id: 15,
    category: 'Grammar',
    type: QuestionType.UNSCRAMBLE,
    questionText: 'Rewrite the sentence using reported speech: "I am working on a new navigation app," Tom said.',
    unscrambleWords: ['Tom', 'said', 'that', 'he', 'was', 'working', 'on', 'a', 'new', 'navigation', 'app.'],
    correctAnswer: 'Tom said that he was working on a new navigation app.',
    explanation: 'Present Continuous ("am working") changes to Past Continuous ("was working") in reported speech.'
  },
  {
    id: 16,
    category: 'Grammar',
    type: QuestionType.UNSCRAMBLE,
    questionText: 'Rewrite the sentence using reported speech: "I haven\'t installed my digital assistant yet," Jake said to me.',
    unscrambleWords: ['Jake', 'told', 'me', 'that', 'he', 'hadn\'t', 'installed', 'his', 'digital', 'assistant', 'yet.'],
    correctAnswer: 'Jake told me that he hadn\'t installed his digital assistant yet.',
    explanation: 'Present Perfect ("haven\'t installed") changes to Past Perfect ("hadn\'t installed"). "my" changes to "his". "said to me" can become "told me".'
  },
  {
    id: 17,
    category: 'Grammar',
    type: QuestionType.UNSCRAMBLE,
    questionText: 'Rewrite the sentence using reported speech: "Where did you download your navigation app from?" he asked me.',
    unscrambleWords: ['He', 'asked', 'me', 'where', 'I', 'had', 'downloaded', 'my', 'navigation', 'app', 'from.'],
    correctAnswer: 'He asked me where I had downloaded my navigation app from.',
    explanation: 'For Wh-questions, we use the same question word ("where"). The direct question\'s Past Simple ("did...download") becomes Past Perfect ("had downloaded"), and the word order changes to a statement form (subject + verb).'
  },
  {
    id: 18,
    category: 'Grammar',
    type: QuestionType.UNSCRAMBLE,
    questionText: 'Rewrite the sentence using reported speech: "Will you study robotics if you go to university next year?" I asked Allan.',
    unscrambleWords: ['I', 'asked', 'Allan', 'if', 'he', 'would', 'study', 'robotics', 'if', 'he', 'went', 'to', 'university', 'the', 'following', 'year.'],
    correctAnswer: 'I asked Allan if he would study robotics if he went to university the following year.',
    explanation: '"Will" changes to "would", "go" changes to "went", and "next year" changes to "the following year" in reported speech for a Yes/No question.'
  },
  {
    id: 19,
    category: 'Grammar',
    type: QuestionType.MULTIPLE_CHOICE,
    questionText: 'Choose the correct option: Greg asked Paul why he had deleted the diet tracker app ___.',
     options: [
      { text: 'today', isCorrect: false },
      { text: 'yesterday', isCorrect: false },
      { text: 'the day before', isCorrect: true },
      { text: 'a day ago', isCorrect: false },
    ],
    correctAnswer: 'the day before',
    explanation: 'When reporting, "yesterday" becomes "the day before" or "the previous day".'
  },
  {
    id: 20,
    category: 'Grammar',
    type: QuestionType.UNSCRAMBLE,
    questionText: 'Rewrite the sentence using reported speech: "How has AI changed human society in the last decade?" they asked the scientist.',
    unscrambleWords: ['They', 'asked', 'the', 'scientist', 'how', 'AI', 'had', 'changed', 'human', 'society', 'in', 'the', 'previous', 'decade.'],
    correctAnswer: 'They asked the scientist how AI had changed human society in the previous decade.',
    explanation: 'In a reported Wh-question, Present Perfect ("has changed") becomes Past Perfect ("had changed"), and "last decade" becomes "the previous decade".'
  }
];
