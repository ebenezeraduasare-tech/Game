// To add more questions, simply add a new object to this 'allQuestions' array.
// Ensure the 'category' property matches one of the category IDs in 'constants.ts'.
// - question: The question text.
// - answer: The correct answer. The app will perform a case-insensitive check.
// - explanation: A brief, interesting fact related to the answer.
// - category: Must match a category 'id' from constants.ts (e.g., 'science_nature').
// - difficulty: Can be 'easy', 'medium', or 'hard'.

import type { Question } from './types';

export const allQuestions: Question[] = [
  // Riddles & Logic
  {
    question: "I have cities, but no houses. I have mountains, but no trees. I have water, but no fish. What am I?",
    answer: "A map",
    explanation: "A map is a representation of an area, showing features like cities and mountains, but not the physical objects themselves.",
    category: "riddles_logic",
    difficulty: "easy",
  },
  {
    question: "What has an eye, but cannot see?",
    answer: "A needle",
    explanation: "The hole in a needle for the thread is called the 'eye'.",
    category: "riddles_logic",
    difficulty: "easy",
  },
  {
    question: "A man is looking at a portrait. Someone asks him whose portrait he is looking at. He replies, 'Brothers and sisters I have none, but that man's father is my father's son.' Who is in the portrait?",
    answer: "His son",
    explanation: "'My father's son' is the speaker himself (since he has no brothers). So he's saying 'that man's father is me'.",
    category: "riddles_logic",
    difficulty: "medium",
  },
  {
    question: "What is always in front of you but can’t be seen?",
    answer: "The future",
    explanation: "The future is a concept that is always ahead of us in time, but we cannot physically see it.",
    category: "riddles_logic",
    difficulty: "medium",
  },
  {
    question: "There are three switches outside a windowless room. One of them controls a light bulb inside the room. You can flip the switches however you like, but you can only enter the room once. How can you determine which switch controls the light?",
    answer: "Flip one switch on, wait, turn it off, turn another on, and go in",
    explanation: "Flip switch 1 on for a minute, then turn it off. Flip switch 2 on and enter. If the light is on, it's switch 2. If it's off but warm, it's switch 1. If it's off and cold, it's switch 3.",
    category: "riddles_logic",
    difficulty: "hard",
  },

  // Science & Nature
  {
    question: "What is the chemical symbol for Gold?",
    answer: "Au",
    explanation: "The symbol 'Au' comes from the Latin word for gold, 'aurum'.",
    category: "science_nature",
    difficulty: "easy",
  },
  {
    question: "What is the largest planet in our solar system?",
    answer: "Jupiter",
    explanation: "Jupiter is a gas giant and is more than twice as massive as all the other planets in our solar system combined.",
    category: "science_nature",
    difficulty: "easy",
  },
  {
    question: "What process do plants use to convert light into energy?",
    answer: "Photosynthesis",
    explanation: "Photosynthesis is the process used by plants, algae, and certain bacteria to harness energy from sunlight and turn it into chemical energy.",
    category: "science_nature",
    difficulty: "medium",
  },
  {
    question: "What is the hardest known natural material?",
    answer: "Diamond",
    explanation: "Diamonds are made of carbon atoms arranged in a crystal lattice, which makes them extremely hard.",
    category: "science_nature",
    difficulty: "medium",
  },
  {
    question: "What is the name of the galaxy that contains our Solar System?",
    answer: "The Milky Way",
    explanation: "Our galaxy is called the Milky Way because it appears as a milky band of light in the night sky.",
    category: "science_nature",
    difficulty: "hard",
  },

  // History & Culture
  {
    question: "In which country did the Renaissance begin?",
    answer: "Italy",
    explanation: "The Renaissance was a fervent period of European cultural, artistic, political and economic 'rebirth' following the Middle Ages, beginning in Florence, Italy.",
    category: "history_culture",
    difficulty: "easy",
  },
  {
    question: "Who was the first woman to win a Nobel Prize?",
    answer: "Marie Curie",
    explanation: "Marie Curie received the Nobel Prize in Physics in 1903. She later won a second Nobel Prize, in Chemistry, in 1911.",
    category: "history_culture",
    difficulty: "medium",
  },
  {
    question: "What ancient wonder of the world was located in Alexandria, Egypt?",
    answer: "The Lighthouse of Alexandria",
    explanation: "Also known as the Pharos of Alexandria, it was one of the tallest man-made structures in the world for many centuries.",
    category: "history_culture",
    difficulty: "medium",
  },
  {
    question: "The Magna Carta, a foundational document for modern law, was signed in which country?",
    answer: "England",
    explanation: "King John of England was forced to sign the 'Great Charter' in 1215, which established that everyone is subject to the law, even the king.",
    category: "history_culture",
    difficulty: "hard",
  },

  // Geography
  {
    question: "What is the longest river in the world?",
    answer: "The Nile",
    explanation: "The Nile River, located in Africa, is approximately 6,650 kilometers (4,132 miles) long.",
    category: "geography",
    difficulty: "easy",
  },
  {
    question: "What is the capital of Japan?",
    answer: "Tokyo",
    explanation: "Tokyo is the world's most populous metropolis.",
    category: "geography",
    difficulty: "easy",
  },
  {
    question: "The Andes mountain range runs along the west coast of which continent?",
    answer: "South America",
    explanation: "The Andes are the longest continental mountain range in the world, passing through seven countries.",
    category: "geography",
    difficulty: "medium",
  },
  {
    question: "What is the name of the largest desert in the world?",
    answer: "The Antarctic Polar Desert",
    explanation: "While people often think of sandy deserts like the Sahara, a desert is defined by low precipitation. The Antarctic is the largest and driest.",
    category: "geography",
    difficulty: "hard",
  },
  
  // Math & Numbers
  {
    question: "What is the value of Pi to two decimal places?",
    answer: "3.14",
    explanation: "Pi is the ratio of a circle's circumference to its diameter, a fundamental constant in mathematics.",
    category: "math_numbers",
    difficulty: "easy",
  },
  {
    question: "How many sides does a dodecahedron have?",
    answer: "12",
    explanation: "A dodecahedron is a polyhedron with twelve flat faces.",
    category: "math_numbers",
    difficulty: "medium",
  },
  {
    question: "What is the next prime number after 7?",
    answer: "11",
    explanation: "A prime number is a number greater than 1 that has no positive divisors other than 1 and itself.",
    category: "math_numbers",
    difficulty: "medium",
  },
  {
    question: "What is the term for a number system with a base of 2?",
    answer: "Binary",
    explanation: "The binary system is used in virtually all modern computers and computer-based devices.",
    category: "math_numbers",
    difficulty: "hard",
  },

  // Pop Culture
  {
    question: "Who wrote the 'Harry Potter' series?",
    answer: "J.K. Rowling",
    explanation: "Joanne Rowling is the British author behind the immensely popular Harry Potter series.",
    category: "pop_culture",
    difficulty: "easy",
  },
  {
    question: "What is the name of the fictional city where Batman operates?",
    answer: "Gotham City",
    explanation: "Gotham City is the dark, crime-ridden metropolis protected by the vigilante Batman in DC Comics.",
    category: "pop_culture",
    difficulty: "easy",
  },
  {
    question: "Which movie won the first-ever Academy Award for Best Picture?",
    answer: "Wings",
    explanation: "'Wings' was a 1927 American silent war film that won the first Oscar for Best Picture at the ceremony in 1929.",
    category: "pop_culture",
    difficulty: "medium",
  },
  {
    question: "In the TV show 'Friends', what is the name of the coffee shop the main characters frequent?",
    answer: "Central Perk",
    explanation: "Central Perk served as one of the primary settings for the show outside of the main characters' apartments.",
    category: "pop_culture",
    difficulty: "medium",
  },
  {
    question: "What artist is known as 'The King of Pop'?",
    answer: "Michael Jackson",
    explanation: "Michael Jackson's unprecedented success and influence earned him the widely recognized title 'The King of Pop'.",
    category: "pop_culture",
    difficulty: "hard",
  },

  // General Knowledge
  {
    question: "How many colors are in a rainbow?",
    answer: "7",
    explanation: "The colors of the rainbow are typically listed as red, orange, yellow, green, blue, indigo, and violet (ROYGBIV).",
    category: "general_knowledge",
    difficulty: "easy",
  },
  {
    question: "What is the most consumed manufactured drink in the world?",
    answer: "Tea",
    explanation: "After water, tea is the most widely consumed beverage worldwide.",
    category: "general_knowledge",
    difficulty: "medium",
  },
  {
    question: "In which sport would you perform a 'slam dunk'?",
    answer: "Basketball",
    explanation: "A slam dunk is a type of basketball shot that is performed when a player jumps in the air and scores by forcing the ball through the hoop.",
    category: "general_knowledge",
    difficulty: "easy",
  },
  {
    question: "Which country is known for inventing pasta?",
    answer: "Italy",
    explanation: "While many cultures have noodle-like foods, modern pasta as we know it is most famously associated with Italy.",
    category: "general_knowledge",
    difficulty: "medium",
  },
  {
    question: "What do the letters 'GPS' stand for?",
    answer: "Global Positioning System",
    explanation: "The Global Positioning System is a satellite-based radionavigation system owned by the United States government.",
    category: "general_knowledge",
    difficulty: "hard",
  },
];
