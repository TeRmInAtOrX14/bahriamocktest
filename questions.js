// 100 BBA MCQs Database
const bbaQuestions = [
  // ==========================================
  // VERBAL ABILITY (Questions 1 - 50)
  // ==========================================
  {
    id: 1,
    category: "Verbal Ability",
    question: "Choose the word most nearly opposite in meaning to **ABSTAIN**.",
    options: ["Indulge", "Avoid", "Refuse", "Dismiss"],
    answer: 0,
    explanation: "To 'abstain' means to restrain oneself from doing or enjoying something. Its opposite is 'indulge'."
  },
  {
    id: 2,
    category: "Verbal Ability",
    question: "Identify the synonym of the word **MITIGATE**.",
    options: ["Aggravate", "Alleviate", "Irritate", "Confirm"],
    answer: 1,
    explanation: "To 'mitigate' means to make less severe, serious, or painful. 'Alleviate' is the closest synonym."
  },
  {
    id: 3,
    category: "Verbal Ability",
    question: "Complete the sentence: 'Despite the professor's ________ explanation, the students remained confused.'",
    options: ["lucid", "ambiguous", "redundant", "tedious"],
    answer: 0,
    explanation: "'Despite' indicates a contrast. 'Lucid' (clear, easy to understand) contrasts with the students remaining confused."
  },
  {
    id: 4,
    category: "Verbal Ability",
    question: "Choose the word that best completes the analogy: **Elated : Depressed :: Plentiful : ______**",
    options: ["Abundant", "Scarse", "Scarce", "Redundant"],
    answer: 2,
    explanation: "The analogy represents antonyms. Elated is the opposite of depressed, and Plentiful is the opposite of Scarce."
  },
  {
    id: 5,
    category: "Verbal Ability",
    question: "Which of the following sentences is grammatically CORRECT?",
    options: [
      "Neither the teacher nor the students was present.",
      "Each of the candidates have submitted their resume.",
      "Between you and I, this plan is bound to fail.",
      "Neither the teacher nor the students were present."
    ],
    answer: 3,
    explanation: "With 'neither... nor...', the verb agrees with the closer subject. 'Students' is plural, so 'were' is correct."
  },
  {
    id: 6,
    category: "Verbal Ability",
    question: "Find the synonym of **CAPRICIOUS**.",
    options: ["Stable", "Unpredictable", "Merciful", "Decisive"],
    answer: 1,
    explanation: "'Capricious' means given to sudden and unaccountable changes of mood or behavior; hence, 'unpredictable'."
  },
  {
    id: 7,
    category: "Verbal Ability",
    question: "Select the antonym of **EPHEMERAL**.",
    options: ["Fleeting", "Eternal", "Weak", "Modern"],
    answer: 1,
    explanation: "'Ephemeral' means lasting for a very short time. The opposite is 'eternal' (lasting forever)."
  },
  {
    id: 8,
    category: "Verbal Ability",
    question: "Complete the sentence: 'The politician's speech was full of ________, lacking any concrete policy proposals.'",
    options: ["rhetoric", "veracity", "brevity", "clarity"],
    answer: 0,
    explanation: "'Rhetoric' refers to language designed to have a persuasive or impressive effect, but which is often regarded as lacking in sincerity or meaningful content."
  },
  {
    id: 9,
    category: "Verbal Ability",
    question: "Choose the word that best completes the analogy: **Hostility : Peace :: Chaos : ______**",
    options: ["Order", "Anarchy", "Noise", "Confusion"],
    answer: 0,
    explanation: "Hostility is the opposite of peace, and chaos is the opposite of order."
  },
  {
    id: 10,
    category: "Verbal Ability",
    question: "Identify the option that corrects the underlined portion: 'The team would have won if they **would have practiced** more.'",
    options: ["had practiced", "would practice", "practiced", "will practice"],
    answer: 0,
    explanation: "In conditional sentences referring to past unfulfilled actions (third conditional), the 'if'-clause uses the past perfect tense ('had practiced')."
  },
  {
    id: 11,
    category: "Verbal Ability",
    question: "Choose the word most nearly opposite in meaning to **OBSTINATE**.",
    options: ["Stubborn", "Flexible", "Rigid", "Dogmatic"],
    answer: 1,
    explanation: "'Obstinate' means stubbornly refusing to change one's opinion or chosen course of action. 'Flexible' is the opposite."
  },
  {
    id: 12,
    category: "Verbal Ability",
    question: "What is the meaning of the idiom **'To burn the midnight oil'**?",
    options: ["To waste resources", "To work late into the night", "To start a fire", "To express anger"],
    answer: 1,
    explanation: "The idiom refers to reading or working late into the night, derived from using an oil lamp."
  },
  {
    id: 13,
    category: "Verbal Ability",
    question: "Complete the sentence: 'Because she was ________ by nature, she preferred quiet libraries to noisy parties.'",
    options: ["gregarious", "introverted", "extroverted", "loquacious"],
    answer: 1,
    explanation: "Someone who prefers quiet libraries to noisy parties is 'introverted'."
  },
  {
    id: 14,
    category: "Verbal Ability",
    question: "Identify the synonym of **APATHY**.",
    options: ["Empathy", "Indifference", "Enthusiasm", "Hostility"],
    answer: 1,
    explanation: "'Apathy' means lack of interest, enthusiasm, or concern. 'Indifference' is a direct synonym."
  },
  {
    id: 15,
    category: "Verbal Ability",
    question: "Choose the grammatically correct sentence.",
    options: [
      "Whom did you invite to the party?",
      "Who did you invite to the party?",
      "To who did you give the letter?",
      "Whom is going to the market?"
    ],
    answer: 0,
    explanation: "'Whom' is used as the object of a verb or preposition. 'Did you invite whom?' makes it the object, so 'Whom did you invite' is grammatically correct."
  },
  {
    id: 16,
    category: "Verbal Ability",
    question: "Choose the word most nearly opposite in meaning to **AMELIORATE**.",
    options: ["Improve", "Worsen", "Soothe", "Tolerate"],
    answer: 1,
    explanation: "'Ameliorate' means to make something bad better. The opposite is to make it worse, i.e., 'worsen'."
  },
  {
    id: 17,
    category: "Verbal Ability",
    question: "Complete the sentence: 'The committee was ________ in its decision; everyone voted in favor.'",
    options: ["divided", "unanimous", "hesitant", "ambivalent"],
    answer: 1,
    explanation: "'Everyone voted in favor' indicates that the decision was 'unanimous'."
  },
  {
    id: 18,
    category: "Verbal Ability",
    question: "Select the word that best completes the analogy: **Cacophony : Sound :: Glare : ______**",
    options: ["Sight", "Light", "Noise", "Color"],
    answer: 1,
    explanation: "Cacophony is a harsh, discordant sound. A glare is a harsh, dazzling light."
  },
  {
    id: 19,
    category: "Verbal Ability",
    question: "Identify the spelling error among the options:",
    options: ["Occurrence", "Necessary", "Maintenance", "Conscence"],
    answer: 3,
    explanation: "The correct spelling is 'Conscience'."
  },
  {
    id: 20,
    category: "Verbal Ability",
    question: "Complete the sentence: 'His arguments were so ________ that they easily persuaded the skeptical jury.'",
    options: ["cogent", "specious", "flimsy", "verbose"],
    answer: 0,
    explanation: "'Cogent' means clear, logical, and convincing."
  },
  {
    id: 21,
    category: "Verbal Ability",
    question: "Choose the word most nearly opposite in meaning to **GREGARIOUS**.",
    options: ["Sociable", "Aloof", "Friendly", "Garrulous"],
    answer: 1,
    explanation: "'Gregarious' means fond of company. 'Aloof' means cool and distant, which is the opposite."
  },
  {
    id: 22,
    category: "Verbal Ability",
    question: "Identify the synonym of **MANDATORY**.",
    options: ["Optional", "Compulsory", "Voluntary", "Advisory"],
    answer: 1,
    explanation: "'Mandatory' means required by law or rules; 'compulsory' has the same meaning."
  },
  {
    id: 23,
    category: "Verbal Ability",
    question: "Complete the sentence: 'The manager's ________ style of leadership alienated many employees.'",
    options: ["benevolent", "authoritarian", "democratic", "conciliatory"],
    answer: 1,
    explanation: "An 'authoritarian' style (strict obedience) is most likely to alienate employees."
  },
  {
    id: 24,
    category: "Verbal Ability",
    question: "Select the word that completes the analogy: **Doctor : Stethoscope :: Astronomer : ______**",
    options: ["Microscope", "Telescope", "Scalpel", "Compass"],
    answer: 1,
    explanation: "A stethoscope is a tool used by a doctor. A telescope is a tool used by an astronomer."
  },
  {
    id: 25,
    category: "Verbal Ability",
    question: "Find the misspelt word:",
    options: ["Exaggerate", "Separate", "Privilege", "Calender"],
    answer: 3,
    explanation: "The correct spelling is 'Calendar' with an 'a' at the end."
  },
  {
    id: 26,
    category: "Verbal Ability",
    question: "What is the meaning of the word **VORACIOUS**?",
    options: ["Truthful", "Very hungry or eager", "Harmful", "Spiteful"],
    answer: 1,
    explanation: "'Voracious' means wanting or devouring great quantities of food, or having a very eager approach to an activity."
  },
  {
    id: 27,
    category: "Verbal Ability",
    question: "Choose the word most nearly opposite in meaning to **LOQUACIOUS**.",
    options: ["Talkative", "Taciturn", "Eloquent", "Articulate"],
    answer: 1,
    explanation: "'Loquacious' means talkative. 'Taciturn' means reserved or uncommunicative in speech, making it the opposite."
  },
  {
    id: 28,
    category: "Verbal Ability",
    question: "Identify the sentence that contains a dangling modifier:",
    options: [
      "Having finished the assignment, the TV was turned on.",
      "Having finished the assignment, Jack turned on the TV.",
      "Jack turned on the TV after finishing the assignment.",
      "After finishing the assignment, Jack watched TV."
    ],
    answer: 0,
    explanation: "In option A, 'Having finished...' grammatically modifies 'the TV', which makes no sense because a TV cannot finish an assignment."
  },
  {
    id: 29,
    category: "Verbal Ability",
    question: "Complete the sentence: 'The novel was so ________ that I finished it in a single sitting.'",
    options: ["monotonous", "captivating", "convoluted", "pedestrian"],
    answer: 1,
    explanation: "'Captivating' means attracting and holding interest."
  },
  {
    id: 30,
    category: "Verbal Ability",
    question: "Choose the word that best completes the analogy: **Penury : Wealth :: Sickness : ______**",
    options: ["Illness", "Health", "Medicine", "Doctor"],
    answer: 1,
    explanation: "Penury (extreme poverty) is the opposite of wealth. Sickness is the opposite of health."
  },
  {
    id: 31,
    category: "Verbal Ability",
    question: "Find the synonym of **SUPERFLUOUS**.",
    options: ["Essential", "Redundant", "Deficient", "Inadequate"],
    answer: 1,
    explanation: "'Superfluous' means unnecessary; 'redundant' is the closest synonym."
  },
  {
    id: 32,
    category: "Verbal Ability",
    question: "Choose the word most nearly opposite in meaning to **VAGUE**.",
    options: ["Obscure", "Ambiguous", "Precise", "Hazy"],
    answer: 2,
    explanation: "'Vague' means uncertain or unclear. 'Precise' means exact and clear, which is the opposite."
  },
  {
    id: 33,
    category: "Verbal Ability",
    question: "Identify the meaning of the idiom: **'Take it with a grain of salt'**.",
    options: [
      "To add flavor to food",
      "To accept something with skepticism",
      "To take something very seriously",
      "To be offended"
    ],
    answer: 1,
    explanation: "To take something with a grain of salt means to view it with skepticism."
  },
  {
    id: 34,
    category: "Verbal Ability",
    question: "Complete the sentence: 'Scientific theories are subject to change as ________ evidence becomes available.'",
    options: ["outdated", "empirical", "anecdotal", "insufficient"],
    answer: 1,
    explanation: "Scientific theories adapt in response to 'empirical' (observed or experimental) evidence."
  },
  {
    id: 35,
    category: "Verbal Ability",
    question: "Choose the grammatically correct sentence.",
    options: [
      "She sings beautiful.",
      "The dog wagged its tail.",
      "The dog wagged it's tail.",
      "He runned fast to catch the bus."
    ],
    answer: 1,
    explanation: "'Its' is the possessive pronoun. 'It's' is a contraction for 'it is' or 'it has'."
  },
  {
    id: 36,
    category: "Verbal Ability",
    question: "Select the word that completes the analogy: **Architect : Building :: Sculptor : ______**",
    options: ["Chisel", "Stone", "Statue", "Museum"],
    answer: 2,
    explanation: "An architect designs and creates a building. A sculptor creates a statue."
  },
  {
    id: 37,
    category: "Verbal Ability",
    question: "Find the synonym of **PROLIFIC**.",
    options: ["Productive", "Scarce", "Barren", "Sluggish"],
    answer: 0,
    explanation: "'Prolific' means producing much fruit or foliage or many works; hence, 'productive'."
  },
  {
    id: 38,
    category: "Verbal Ability",
    question: "Choose the word most nearly opposite in meaning to **FRUGAL**.",
    options: ["Thrifty", "Extravagant", "Prudent", "Miserly"],
    answer: 1,
    explanation: "'Frugal' means sparing or economical. The opposite is 'extravagant'."
  },
  {
    id: 39,
    category: "Verbal Ability",
    question: "Complete the sentence: 'The lawyer was able to ________ the claims of the prosecutor with solid evidence.'",
    options: ["corroborate", "refute", "ignore", "endorse"],
    answer: 1,
    explanation: "To 'refute' means to prove a statement or theory to be wrong or false."
  },
  {
    id: 40,
    category: "Verbal Ability",
    question: "Identify the misspelt word among the options:",
    options: ["Maintenance", "Lieutenaunt", "Liaison", "Archaeology"],
    answer: 1,
    explanation: "The correct spelling is 'Lieutenant'."
  },
  {
    id: 41,
    category: "Verbal Ability",
    question: "What is the meaning of the word **PLACID**?",
    options: ["Angry", "Calm and peaceful", "Turbulent", "Acidic"],
    answer: 1,
    explanation: "'Placid' means not easily upset or excited; calm and peaceful."
  },
  {
    id: 42,
    category: "Verbal Ability",
    question: "Choose the word most nearly opposite in meaning to **CANDID**.",
    options: ["Frank", "Guarded", "Honest", "Sincere"],
    answer: 1,
    explanation: "'Candid' means truthful and straightforward. 'Guarded' means cautious and reserved, which is the opposite."
  },
  {
    id: 43,
    category: "Verbal Ability",
    question: "Identify the correct usage of the semicolon:",
    options: [
      "I went to the store; and bought some milk.",
      "The weather was freezing; however, we still went for a walk.",
      "Since it was raining; we decided to stay home.",
      "He likes apple; orange; and banana."
    ],
    answer: 1,
    explanation: "A semicolon is used to connect independent clauses."
  },
  {
    id: 44,
    category: "Verbal Ability",
    question: "Complete the sentence: 'Her explanation was so ________ that it left no room for doubt.'",
    options: ["equivocal", "unequivocal", "enigmatic", "ambiguous"],
    answer: 1,
    explanation: "'Unequivocal' means leaving no doubt; unambiguous."
  },
  {
    id: 45,
    category: "Verbal Ability",
    question: "Select the word that completes the analogy: **Scale : Weight :: Thermometer : ______**",
    options: ["Heat", "Temperature", "Mercury", "Fahrenheit"],
    answer: 1,
    explanation: "A scale is used to measure weight. A thermometer is used to measure temperature."
  },
  {
    id: 46,
    category: "Verbal Ability",
    question: "Find the synonym of **REDUNDANT**.",
    options: ["Essential", "Superfluous", "Scant", "Precise"],
    answer: 1,
    explanation: "'Redundant' means not or no longer needed or useful; superfluous."
  },
  {
    id: 47,
    category: "Verbal Ability",
    question: "Choose the word most nearly opposite in meaning to **AUGMENT**.",
    options: ["Increase", "Diminish", "Supplement", "Magnify"],
    answer: 1,
    explanation: "To 'augment' means to make something greater. The opposite is to 'diminish'."
  },
  {
    id: 48,
    category: "Verbal Ability",
    question: "Identify the error in the sentence: 'Every student must bring their own laptop.'",
    options: [
      "No error",
      "Replace 'student' with 'students'",
      "Replace 'their' with 'his or her'",
      "Replace 'must' with 'should'"
    ],
    answer: 2,
    explanation: "In formal traditional grammar, 'every student' is singular and requires a singular pronoun like 'his or her'."
  },
  {
    id: 49,
    category: "Verbal Ability",
    question: "Complete the sentence: 'The novel's plot was so ________ that many readers struggled to follow the timeline.'",
    options: ["linear", "convoluted", "straightforward", "simplistic"],
    answer: 1,
    explanation: "'Convoluted' means extremely complex and difficult to follow."
  },
  {
    id: 50,
    category: "Verbal Ability",
    question: "What is the meaning of the word **EPITOME**?",
    options: [
      "A perfect example of a quality or class",
      "A short poem",
      "A state of sleepiness",
      "A complete failure"
    ],
    answer: 0,
    explanation: "An 'epitome' is a person or thing that is a perfect example of a particular quality or type."
  },

  // ==========================================
  // QUANTITATIVE REASONING (Questions 51 - 65)
  // ==========================================
  {
    id: 51,
    category: "Quantitative Reasoning",
    question: "If a jacket's original price is $80 and it is sold at a 25% discount, what is the sale price?",
    options: ["$60", "$55", "$65", "$70"],
    answer: 0,
    explanation: "25% of $80 is $20. The sale price is original price minus discount: $80 - $20 = $60."
  },
  {
    id: 52,
    category: "Quantitative Reasoning",
    question: "A car travels at a speed of 60 miles per hour. How many minutes will it take to travel 15 miles?",
    options: ["10 minutes", "15 minutes", "20 minutes", "25 minutes"],
    answer: 1,
    explanation: "Time = Distance / Speed = 15/60 = 0.25 hours. 0.25 * 60 = 15 minutes."
  },
  {
    id: 53,
    category: "Quantitative Reasoning",
    question: "If 3x + 7 = 22, what is the value of 2x - 3?",
    options: ["5", "7", "9", "11"],
    answer: 1,
    explanation: "Solve for x: 3x = 15 => x = 5. Now find 2x - 3: 2(5) - 3 = 7."
  },
  {
    id: 54,
    category: "Quantitative Reasoning",
    question: "The ratio of boys to girls in a class is 3:4. If there are 28 students in total, how many girls are there?",
    options: ["12", "16", "14", "18"],
    answer: 1,
    explanation: "Total parts = 7. Total students = 28. 1 part = 4. Girls (4 parts) = 16."
  },
  {
    id: 55,
    category: "Quantitative Reasoning",
    question: "What is the average (arithmetic mean) of the numbers: 15, 20, 25, 30, and 40?",
    options: ["25", "26", "28", "30"],
    answer: 1,
    explanation: "Sum = 130. Count = 5. Average = 130 / 5 = 26."
  },
  {
    id: 56,
    category: "Quantitative Reasoning",
    question: "A rectangular field has a length of 12 meters and a width of 8 meters. What is its perimeter?",
    options: ["96 meters", "40 meters", "20 meters", "48 meters"],
    answer: 1,
    explanation: "Perimeter = 2 * (length + width) = 2 * (12 + 8) = 40 meters."
  },
  {
    id: 57,
    category: "Quantitative Reasoning",
    question: "If a fair six-sided die is rolled, what is the probability of rolling an even number?",
    options: ["1/6", "1/3", "1/2", "2/3"],
    answer: 2,
    explanation: "Even numbers are 2, 4, 6 (3 outcomes). Total outcomes = 6. Probability = 3/6 = 1/2."
  },
  {
    id: 58,
    category: "Quantitative Reasoning",
    question: "If 5 workers can build a wall in 12 days, how many days would it take 6 workers to build the same wall at the same rate?",
    options: ["10 days", "14.4 days", "8 days", "9 days"],
    answer: 0,
    explanation: "Inverse proportion: 5 * 12 = 60 worker-days. 60 / 6 = 10 days."
  },
  {
    id: 59,
    category: "Quantitative Reasoning",
    question: "What is the value of 2 to the power of 5 minus 3 squared?",
    options: ["7", "23", "27", "1"],
    answer: 1,
    explanation: "2^5 = 32. 3^2 = 9. 32 - 9 = 23."
  },
  {
    id: 60,
    category: "Quantitative Reasoning",
    question: "If the area of a circle is 49π, what is its circumference?",
    options: ["7π", "14π", "49π", "21π"],
    answer: 1,
    explanation: "Area = π * r^2 = 49π, so r = 7. Circumference = 2 * π * r = 14π."
  },
  {
    id: 61,
    category: "Quantitative Reasoning",
    question: "A shopkeeper buys an item for $50 and sells it for $75. What is the profit percentage?",
    options: ["25%", "50%", "33.3%", "75%"],
    answer: 1,
    explanation: "Profit = $75 - $50 = $25. Profit % = (25/50) * 100 = 50%."
  },
  {
    id: 62,
    category: "Quantitative Reasoning",
    question: "What is the next number in the geometric sequence: 3, 6, 12, 24, ...?",
    options: ["30", "36", "48", "60"],
    answer: 2,
    explanation: "The common ratio is 2. 24 * 2 = 48."
  },
  {
    id: 63,
    category: "Quantitative Reasoning",
    question: "If log10(x) = 3, what is the value of x?",
    options: ["30", "100", "1000", "300"],
    answer: 2,
    explanation: "x = 10^3 = 1000."
  },
  {
    id: 64,
    category: "Quantitative Reasoning",
    question: "An item costs $120 including a 20% sales tax. What was the price of the item before tax?",
    options: ["$100", "$96", "$108", "$102"],
    answer: 0,
    explanation: "Price * 1.2 = 120 => Price = 120 / 1.2 = $100."
  },
  {
    id: 65,
    category: "Quantitative Reasoning",
    question: "If a triangle has sides of lengths 5, 12, and 13, what is its area?",
    options: ["30", "60", "65", "78"],
    answer: 0,
    explanation: "It is a right-angled triangle. Area = 0.5 * 5 * 12 = 30."
  },

  // ==========================================
  // ANALYTICAL REASONING (Questions 66 - 80)
  // ==========================================
  {
    id: 66,
    category: "Analytical Reasoning",
    question: "Complete the pattern: **SCD, TEF, UGH, ____, WKL**",
    options: ["VIJ", "VIK", "UJI", "IJV"],
    answer: 0,
    explanation: "S->T->U->V->W. CD->EF->GH->IJ->KL. Thus, VIJ."
  },
  {
    id: 67,
    category: "Analytical Reasoning",
    question: "Pointing to a photograph, a man says, 'The woman in this photo is the mother of my father's only son's daughter.' How is the woman related to the man?",
    options: ["Sister", "Mother", "Wife", "Daughter"],
    answer: 2,
    explanation: "'My father's only son' is the man himself. The mother of the man's daughter is the man's wife."
  },
  {
    id: 68,
    category: "Analytical Reasoning",
    question: "All dogs are animals. Some animals are friendly. Based on these premises, which statement MUST be true?",
    options: [
      "All dogs are friendly.",
      "Some dogs are friendly.",
      "Some animals are dogs.",
      "No dogs are friendly."
    ],
    answer: 2,
    explanation: "Since 'All dogs are animals', any dog is an animal, which means there exists a subset of animals that are dogs. Therefore, 'Some animals are dogs' must be true."
  },
  {
    id: 69,
    category: "Analytical Reasoning",
    question: "A is taller than B, but shorter than C. D is taller than E, but shorter than B. Who is the tallest among them?",
    options: ["A", "B", "C", "D"],
    answer: 2,
    explanation: "Heights: C > A > B > D > E. C is the tallest."
  },
  {
    id: 70,
    category: "Analytical Reasoning",
    question: "In a certain code, 'TIGER' is written as 'SHFDQ'. How is 'HORSE' written in that code?",
    options: ["GNQRD", "IPSTF", "GNSQD", "GPQRD"],
    answer: 0,
    explanation: "Each letter is shifted backward by one step in the alphabet (letter - 1). H->G, O->N, R->Q, S->R, E->D, giving GNQRD."
  },
  {
    id: 71,
    category: "Analytical Reasoning",
    question: "If a clock shows 3:15, what is the angle between the hour hand and the minute hand?",
    options: ["0 degrees", "7.5 degrees", "15 degrees", "22.5 degrees"],
    answer: 1,
    explanation: "The hour hand moves 0.5 degrees per minute. In 15 minutes, it moves 15 * 0.5 = 7.5 degrees away from the 3 o'clock mark."
  },
  {
    id: 72,
    category: "Analytical Reasoning",
    question: "Four friends (Alice, Bob, Chris, and David) sit in an adjacent row of four seats. Bob is not next to Chris. Alice is next to Bob. If Chris is on the far left seat (seat 1) and David is on seat 2, who is sitting next to David on seat 3?",
    options: ["Alice", "Bob", "Chris", "Cannot be determined"],
    answer: 0,
    explanation: "Chris is on seat 1, David is on 2. Seats 3 and 4 must hold Alice and Bob. Since Alice is next to Bob, Bob must be on 4 and Alice on 3. So Alice is next to David."
  },
  {
    id: 73,
    category: "Analytical Reasoning",
    question: "If all Zags are Zigs, and all Zigs are Zogs, then which of the following must be true?",
    options: ["All Zags are Zogs", "All Zogs are Zags", "Some Zigs are not Zogs", "No Zags are Zogs"],
    answer: 0,
    explanation: "Zags ⊆ Zigs and Zigs ⊆ Zogs implies Zags ⊆ Zogs. Thus, All Zags are Zogs."
  },
  {
    id: 74,
    category: "Analytical Reasoning",
    question: "Find the odd one out from the following list:",
    options: ["Mercury", "Venus", "Mars", "Moon"],
    answer: 3,
    explanation: "Mercury, Venus, and Mars are planets, whereas the Moon is a natural satellite."
  },
  {
    id: 75,
    category: "Analytical Reasoning",
    question: "If Monday is the 1st of the month, what day of the week will the 25th of the same month be?",
    options: ["Wednesday", "Thursday", "Friday", "Tuesday"],
    answer: 1,
    explanation: "The 1st, 8th, 15th, and 22nd are Mondays. 23rd is Tuesday, 24th is Wednesday, and 25th is Thursday."
  },
  {
    id: 76,
    category: "Analytical Reasoning",
    question: "In a code, 'BLUE' is written as 2-12-21-5. How is 'RED' written?",
    options: ["18-5-4", "18-4-5", "19-5-4", "17-5-4"],
    answer: 0,
    explanation: "Letter position numbers: R=18, E=5, D=4."
  },
  {
    id: 77,
    category: "Analytical Reasoning",
    question: "A man walks 3 km North, then turns East and walks 4 km. How far is he from his starting point in a straight line?",
    options: ["5 km", "7 km", "1 km", "6 km"],
    answer: 0,
    explanation: "Using Pythagoras theorem: sqrt(3^2 + 4^2) = 5 km."
  },
  {
    id: 78,
    category: "Analytical Reasoning",
    question: "Six books are stacked. History is above Chemistry. English is below Physics. Chemistry is above Physics. History is below Math. Biology is at the bottom. Which book is at the top?",
    options: ["Math", "History", "Chemistry", "Physics"],
    answer: 0,
    explanation: "Stack: Math > History > Chemistry > Physics > English > Biology. Math is at the top."
  },
  {
    id: 79,
    category: "Analytical Reasoning",
    question: "If 'A + B' means A is the brother of B, and 'A - B' means A is the sister of B, what does 'X + Y - Z' mean?",
    options: [
      "X is the brother of Z",
      "X is the sister of Z",
      "X is the father of Z",
      "Z is the brother of X"
    ],
    answer: 0,
    explanation: "X is brother of Y, and Y is sister of Z. So X, Y, and Z are siblings, and X is a male. Thus, X is the brother of Z."
  },
  {
    id: 80,
    category: "Analytical Reasoning",
    question: "Complete the number series: 2, 6, 12, 20, 30, ____",
    options: ["40", "42", "44", "46"],
    answer: 1,
    explanation: "Differences are: +4, +6, +8, +10. Next is +12: 30 + 12 = 42."
  },

  // ==========================================
  // GENERAL KNOWLEDGE (Questions 81 - 100)
  // ==========================================
  {
    id: 81,
    category: "General Knowledge",
    question: "Which planet in our solar system is known as the 'Red Planet'?",
    options: ["Venus", "Mars", "Jupiter", "Saturn"],
    answer: 1,
    explanation: "Mars is known as the Red Planet due to the iron oxide on its surface."
  },
  {
    id: 82,
    category: "General Knowledge",
    question: "Who wrote the famous play 'Romeo and Juliet'?",
    options: ["Geoffrey Chaucer", "William Shakespeare", "Charles Dickens", "Jane Austen"],
    answer: 1,
    explanation: "Romeo and Juliet was written by William Shakespeare."
  },
  {
    id: 83,
    category: "General Knowledge",
    question: "What is the chemical symbol for the element Gold?",
    options: ["Gd", "Ag", "Au", "Fe"],
    answer: 2,
    explanation: "The chemical symbol for Gold is Au (aurum)."
  },
  {
    id: 84,
    category: "General Knowledge",
    question: "Which organ in the human body is responsible for pumping blood?",
    options: ["Lungs", "Brain", "Liver", "Heart"],
    answer: 3,
    explanation: "The heart pumps blood throughout the circulatory system."
  },
  {
    id: 85,
    category: "General Knowledge",
    question: "What is the capital city of Australia?",
    options: ["Sydney", "Melbourne", "Canberra", "Brisbane"],
    answer: 2,
    explanation: "Canberra is the capital city of Australia."
  },
  {
    id: 86,
    category: "General Knowledge",
    question: "Which gas do plants absorb from the atmosphere for photosynthesis?",
    options: ["Oxygen", "Carbon Dioxide", "Nitrogen", "Hydrogen"],
    answer: 1,
    explanation: "Plants absorb Carbon Dioxide (CO2) during photosynthesis."
  },
  {
    id: 87,
    category: "General Knowledge",
    question: "Who is credited with inventing the World Wide Web (WWW) in 1989?",
    options: ["Bill Gates", "Steve Jobs", "Tim Berners-Lee", "Alan Turing"],
    answer: 2,
    explanation: "Tim Berners-Lee invented the World Wide Web in 1989."
  },
  {
    id: 88,
    category: "General Knowledge",
    question: "Which is the largest ocean on Earth?",
    options: ["Atlantic Ocean", "Indian Ocean", "Southern Ocean", "Pacific Ocean"],
    answer: 3,
    explanation: "The Pacific Ocean is the largest ocean on Earth."
  },
  {
    id: 89,
    category: "General Knowledge",
    question: "In which year did the Titanic sink?",
    options: ["1905", "1912", "1918", "1923"],
    answer: 1,
    explanation: "The Titanic sank on April 15, 1912."
  },
  {
    id: 90,
    category: "General Knowledge",
    question: "What is the unit of electric resistance?",
    options: ["Volt", "Ampere", "Ohm", "Watt"],
    answer: 2,
    explanation: "The SI unit of electrical resistance is the Ohm (Ω)."
  },
  {
    id: 91,
    category: "General Knowledge",
    question: "Which country is the home of the Kangaroo?",
    options: ["South Africa", "Australia", "New Zealand", "Kenya"],
    answer: 1,
    explanation: "Kangaroos are native and endemic to Australia."
  },
  {
    id: 92,
    category: "General Knowledge",
    question: "Who painted the famous 'Mona Lisa'?",
    options: ["Michelangelo", "Vincent van Gogh", "Leonardo da Vinci", "Pablo Picasso"],
    answer: 2,
    explanation: "The Mona Lisa was painted by Leonardo da Vinci."
  },
  {
    id: 93,
    category: "General Knowledge",
    question: "What is the approximate speed of light in a vacuum?",
    options: ["150,000 km/s", "300,000 km/s", "450,000 km/s", "600,000 km/s"],
    answer: 1,
    explanation: "The speed of light in a vacuum is approximately 300,000 km/s."
  },
  {
    id: 94,
    category: "General Knowledge",
    question: "Which is the tallest mountain above sea level on Earth?",
    options: ["K2", "Mount Kilimanjaro", "Mount Everest", "Mount Denali"],
    answer: 2,
    explanation: "Mount Everest is Earth's highest mountain above sea level."
  },
  {
    id: 95,
    category: "General Knowledge",
    question: "Which country gifted the Statue of Liberty to the United States?",
    options: ["Great Britain", "France", "Spain", "Germany"],
    answer: 1,
    explanation: "The Statue of Liberty was a gift from France."
  },
  {
    id: 96,
    category: "General Knowledge",
    question: "What is the main gas found in the air we breathe?",
    options: ["Oxygen", "Carbon Dioxide", "Nitrogen", "Argon"],
    answer: 2,
    explanation: "Nitrogen makes up about 78% of Earth's atmosphere."
  },
  {
    id: 97,
    category: "General Knowledge",
    question: "Who was the first person to step onto the surface of the Moon?",
    options: ["Buzz Aldrin", "Yuri Gagarin", "Neil Armstrong", "Michael Collins"],
    answer: 2,
    explanation: "Neil Armstrong became the first person to walk on the Moon on July 21, 1969."
  },
  {
    id: 98,
    category: "General Knowledge",
    question: "Which organelle is known as the 'powerhouse of the cell'?",
    options: ["Nucleus", "Ribosome", "Mitochondrion", "Golgi apparatus"],
    answer: 2,
    explanation: "Mitochondria generate most of the cell's supply of ATP (energy)."
  },
  {
    id: 99,
    category: "General Knowledge",
    question: "What is the capital city of Japan?",
    options: ["Kyoto", "Osaka", "Hiroshima", "Tokyo"],
    answer: 3,
    explanation: "Tokyo is the capital city of Japan."
  },
  {
    id: 100,
    category: "General Knowledge",
    question: "Which of the following is the largest planet in our solar system?",
    options: ["Saturn", "Neptune", "Jupiter", "Uranus"],
    answer: 2,
    explanation: "Jupiter is the largest planet in our solar system."
  }
];

// ==========================================
// PHYSICS QUESTIONS FOR CS TEST (10 MCQs)
// ==========================================
const physicsQuestions = [
  {
    id: 1,
    category: "Physics",
    question: "A car accelerates uniformly from rest at 2 m/s² for 5 seconds. How far does it travel in this time?",
    options: ["10 meters", "20 meters", "25 meters", "50 meters"],
    answer: 2,
    explanation: "Using equations of motion: Distance (s) = ut + 0.5*a*t² = 0 + 0.5 * 2 * (5)² = 25 meters."
  },
  {
    id: 2,
    category: "Physics",
    question: "A force of 20 N acts on an object of mass 4 kg. What is the resulting acceleration of the object?",
    options: ["0.2 m/s²", "5 m/s²", "16 m/s²", "80 m/s²"],
    answer: 1,
    explanation: "By Newton's second law: F = ma => a = F/m = 20 N / 4 kg = 5 m/s²."
  },
  {
    id: 3,
    category: "Physics",
    question: "What is the kinetic energy of a 2 kg object moving at a constant speed of 5 m/s?",
    options: ["5 Joules", "10 Joules", "25 Joules", "50 Joules"],
    answer: 2,
    explanation: "Kinetic Energy (KE) = 0.5 * m * v² = 0.5 * 2 kg * (5 m/s)² = 25 Joules."
  },
  {
    id: 4,
    category: "Physics",
    question: "According to the Ideal Gas Law, if the temperature of a gas is doubled while the volume is kept constant, what happens to the pressure?",
    options: ["It is halved", "It remains constant", "It is doubled", "It is quadrupled"],
    answer: 2,
    explanation: "Ideal Gas Law: PV = nRT. At constant volume (V), pressure (P) is directly proportional to temperature (T). Hence, doubling T doubles P."
  },
  {
    id: 5,
    category: "Physics",
    question: "If the distance between two electric charges is doubled, what happens to the electrostatic force between them?",
    options: ["It is doubled", "It is halved", "It becomes one-fourth", "It remains unchanged"],
    answer: 2,
    explanation: "Coulomb's Law states F ∝ 1/r². If distance r is doubled (2r), the force becomes 1/(2)² = 1/4th of the original force."
  },
  {
    id: 6,
    category: "Physics",
    question: "Two resistors with resistances of 6 ohms and 3 ohms are connected in parallel. What is their equivalent resistance?",
    options: ["9 ohms", "2 ohms", "4.5 ohms", "18 ohms"],
    answer: 1,
    explanation: "For parallel connection: 1/Rp = 1/R1 + 1/R2 = 1/6 + 1/3 = 3/6 = 1/2. Therefore, Rp = 2 ohms."
  },
  {
    id: 7,
    category: "Physics",
    question: "The refractive index of a glass block is 1.5. If the speed of light in a vacuum is 3.0 × 10⁸ m/s, what is the speed of light in the glass?",
    options: ["4.5 × 10⁸ m/s", "3.0 × 10⁸ m/s", "2.0 × 10⁸ m/s", "1.5 × 10⁸ m/s"],
    answer: 2,
    explanation: "Speed in medium (v) = c / n = 3.0 × 10⁸ / 1.5 = 2.0 × 10⁸ m/s."
  },
  {
    id: 8,
    category: "Physics",
    question: "Which of the following best describes the nature of sound waves in air?",
    options: ["Transverse and electromagnetic", "Longitudinal and mechanical", "Transverse and mechanical", "Longitudinal and electromagnetic"],
    answer: 1,
    explanation: "Sound waves require a medium to propagate (mechanical) and propagate through compressions and rarefactions in the direction of the wave (longitudinal)."
  },
  {
    id: 9,
    category: "Physics",
    question: "The photoelectric effect provides key evidence that light possesses which property?",
    options: ["Wave nature", "Continuous spectral energy", "Particle nature", "Reflection and refraction properties"],
    answer: 2,
    explanation: "The photoelectric effect shows that light behaves as discrete packets of energy called photons, confirming the particle nature of light."
  },
  {
    id: 10,
    category: "Physics",
    question: "The half-life of a radioactive substance is 10 days. What fraction of the original substance remains unchanged after 30 days?",
    options: ["1/3", "1/6", "1/8", "1/16"],
    answer: 2,
    explanation: "Number of half-lives elapsed (n) = 30 / 10 = 3. Remaining fraction = (1/2)^n = (1/2)³ = 1/8."
  }
];

// ==========================================
// MATHS QUESTIONS FOR CS TEST (30 MCQs)
// ==========================================
const mathsQuestions = [
  {
    id: 1,
    category: "Maths",
    question: "What are the roots of the quadratic equation x² - 5x + 6 = 0?",
    options: ["x = 1, x = 6", "x = -2, x = -3", "x = 2, x = 3", "x = -1, x = 5"],
    answer: 2,
    explanation: "Factoring the equation: x² - 5x + 6 = 0 => (x - 2)(x - 3) = 0. Therefore, the roots are x = 2 and x = 3."
  },
  {
    id: 2,
    category: "Maths",
    question: "What is the value of log₂ (32)?",
    options: ["3", "4", "5", "6"],
    answer: 2,
    explanation: "log₂ (32) = log₂ (2⁵) = 5 * log₂ (2) = 5 * 1 = 5."
  },
  {
    id: 3,
    category: "Maths",
    question: "What is the determinant of the 2×2 matrix: A = [[3, 4], [1, 2]]?",
    options: ["10", "2", "-2", "6"],
    answer: 1,
    explanation: "Det(A) = ad - bc = (3 * 2) - (4 * 1) = 6 - 4 = 2."
  },
  {
    id: 4,
    category: "Maths",
    question: "Find the 10th term of the arithmetic progression (AP): 2, 5, 8, 11, ...",
    options: ["27", "29", "31", "33"],
    answer: 1,
    explanation: "First term (a) = 2, common difference (d) = 3. The nth term is given by: a_n = a + (n - 1)d. For n=10: a_10 = 2 + 9(3) = 29."
  },
  {
    id: 5,
    category: "Maths",
    question: "Express the complex number (1 + i)² in simplified form.",
    options: ["2", "2i", "-2i", "1 + 2i"],
    answer: 1,
    explanation: "(1 + i)² = 1 + 2i + i² = 1 + 2i - 1 = 2i."
  },
  {
    id: 6,
    category: "Maths",
    question: "What is the exact value of sin(150°)?",
    options: ["1/2", "-1/2", "√3/2", "-√3/2"],
    answer: 0,
    explanation: "sin(150°) = sin(180° - 30°) = sin(30°) = 1/2. In the second quadrant, sin is positive."
  },
  {
    id: 7,
    category: "Maths",
    question: "Which of the following is equivalent to sin(2x)?",
    options: ["2 sin(x)", "sin²(x) - cos²(x)", "2 sin(x) cos(x)", "cos²(x) - sin²(x)"],
    answer: 2,
    explanation: "This is a standard trigonometric double-angle identity: sin(2x) = 2 sin(x) cos(x)."
  },
  {
    id: 8,
    category: "Maths",
    question: "If cos(θ) = 3/5 and θ lies in Quadrant IV, what is the value of sin(θ)?",
    options: ["4/5", "-4/5", "3/4", "-3/4"],
    answer: 1,
    explanation: "sin²(θ) + cos²(θ) = 1 => sin²(θ) = 1 - 9/25 = 16/25 => sin(θ) = ±4/5. In Quadrant IV, sin is negative, so sin(θ) = -4/5."
  },
  {
    id: 9,
    category: "Maths",
    question: "What is the period of the function y = sin(3x)?",
    options: ["2π", "2π/3", "6π", "π/3"],
    answer: 1,
    explanation: "The period of sin(bx) is 2π / |b|. For y = sin(3x), period is 2π/3."
  },
  {
    id: 10,
    category: "Maths",
    question: "If a line has a slope of 2/3, what is the slope of any line perpendicular to it?",
    options: ["2/3", "-2/3", "3/2", "-3/2"],
    answer: 3,
    explanation: "The slopes of perpendicular lines are negative reciprocals: m1 * m2 = -1 => m2 = -1 / (2/3) = -3/2."
  },
  {
    id: 11,
    category: "Maths",
    question: "What is the center of the circle defined by the equation: x² + y² - 4x + 6y - 12 = 0?",
    options: ["(-2, 3)", "(2, -3)", "(-4, 6)", "(4, -6)"],
    answer: 1,
    explanation: "Standard circle form: x² + y² + 2gx + 2fy + c = 0. Center is (-g, -f). Here 2g = -4 => g = -2, 2f = 6 => f = 3. Center = (2, -3)."
  },
  {
    id: 12,
    category: "Maths",
    question: "What is the perpendicular distance from the point (3, 4) to the line 3x - 4y + 2 = 0?",
    options: ["1", "2", "3", "5"],
    answer: 0,
    explanation: "Distance = |Ax1 + By1 + C| / sqrt(A² + B²) = |3(3) - 4(4) + 2| / sqrt(3² + 4²) = |9 - 16 + 2| / 5 = |-5|/5 = 1."
  },
  {
    id: 13,
    category: "Maths",
    question: "If set A = {1, 2, 3} and set B = {3, 4, 5}, what is the intersection set A ∩ B?",
    options: ["{1, 2, 3, 4, 5}", "{3}", "{1, 2, 4, 5}", "Ø"],
    answer: 1,
    explanation: "The intersection contains elements that are common to both sets, which is {3}."
  },
  {
    id: 14,
    category: "Maths",
    question: "What is the domain of the real-valued function f(x) = √(x - 4)?",
    options: ["x > 4", "All real numbers", "x ≥ 4", "x ≤ 4"],
    answer: 2,
    explanation: "For the square root to be real-valued, the expression under the root must be non-negative: x - 4 ≥ 0 => x ≥ 4."
  },
  {
    id: 15,
    category: "Maths",
    question: "Evaluate the limit: lim (x → 3) of (x² - 9) / (x - 3).",
    options: ["0", "3", "6", "does not exist"],
    answer: 2,
    explanation: "Factor the numerator: (x² - 9)/(x - 3) = (x - 3)(x + 3) / (x - 3) = x + 3. Evaluating limit as x → 3: 3 + 3 = 6."
  },
  {
    id: 16,
    category: "Maths",
    question: "Evaluate the limit: lim (x → 0) of sin(x) / x.",
    options: ["0", "1", "undefined", "infinity"],
    answer: 1,
    explanation: "This is a standard trigonometric limit result: lim (x → 0) sin(x)/x = 1."
  },
  {
    id: 17,
    category: "Maths",
    question: "What is the derivative of the function f(x) = x * ln(x) with respect to x?",
    options: ["1/x", "ln(x)", "ln(x) + 1", "ln(x) - 1"],
    answer: 2,
    explanation: "Using the product rule: d/dx [u*v] = u'*v + u*v'. Here, d/dx [x * ln(x)] = 1 * ln(x) + x * (1/x) = ln(x) + 1."
  },
  {
    id: 18,
    category: "Maths",
    question: "Find the derivative of the function y = sin(x²) with respect to x.",
    options: ["cos(x²)", "2x * cos(x²)", "-cos(x²)", "2x * sin(x²)"],
    answer: 1,
    explanation: "Using the chain rule: dy/dx = cos(x²) * d/dx(x²) = 2x * cos(x²)."
  },
  {
    id: 19,
    category: "Maths",
    question: "What is the slope of the tangent to the curve y = 2x³ - 5 at the point where x = 2?",
    options: ["12", "16", "20", "24"],
    answer: 3,
    explanation: "The slope is the first derivative: dy/dx = 6x². For x = 2, slope = 6 * (2)² = 24."
  },
  {
    id: 20,
    category: "Maths",
    question: "Find the indefinite integral: ∫ e^(2x) dx.",
    options: ["e^(2x) + C", "2 e^(2x) + C", "0.5 e^(2x) + C", "e^x + C"],
    answer: 2,
    explanation: "Using substitution or standard integration rule: ∫ e^(ax) dx = (1/a) * e^(ax) + C. Here a=2, so 0.5 e^(2x) + C."
  },
  {
    id: 21,
    category: "Maths",
    question: "Evaluate the definite integral of x² dx from x = 1 to x = 3.",
    options: ["26/3", "8", "27/3", "26"],
    answer: 0,
    explanation: "∫x² dx = [x³/3] evaluated from 1 to 3: (3³/3) - (1³/3) = 27/3 - 1/3 = 26/3."
  },
  {
    id: 22,
    category: "Maths",
    question: "Find the area of the region bounded by the curve y = x², the x-axis, and the vertical lines x = 0 and x = 2.",
    options: ["2", "4/3", "8/3", "4"],
    answer: 2,
    explanation: "Area = Definite integral from 0 to 2 of x² dx = [x³/3] from 0 to 2 = 2³/3 - 0 = 8/3."
  },
  {
    id: 23,
    category: "Maths",
    question: "Calculate the dot product of vectors A = 2i + 3j - k and B = i - j + 2k.",
    options: ["-3", "3", "7", "-5"],
    answer: 0,
    explanation: "Dot product = AxBx + AyBy + AzBz = (2 * 1) + (3 * -1) + (-1 * 2) = 2 - 3 - 2 = -3."
  },
  {
    id: 24,
    category: "Maths",
    question: "If the dot product of two non-zero vectors is zero, what is the angle between them?",
    options: ["0 degrees", "45 degrees", "90 degrees", "180 degrees"],
    answer: 2,
    explanation: "A · B = |A||B| cos(θ). If A · B = 0 and |A|, |B| ≠ 0, then cos(θ) = 0, which means θ = 90° (perpendicular)."
  },
  {
    id: 25,
    category: "Maths",
    question: "What is the distance of the 3D coordinate point (2, 3, 6) from the origin?",
    options: ["5", "7", "9", "sqrt(11)"],
    answer: 1,
    explanation: "Distance = sqrt(x² + y² + z²) = sqrt(2² + 3² + 6²) = sqrt(4 + 9 + 36) = sqrt(49) = 7."
  },
  {
    id: 26,
    category: "Maths",
    question: "In how many different ways can the letters of the word 'MATH' be arranged?",
    options: ["4", "12", "24", "48"],
    answer: 2,
    explanation: "The word has 4 distinct letters. The number of permutations is 4! = 4 * 3 * 2 * 1 = 24."
  },
  {
    id: 27,
    category: "Maths",
    question: "In how many ways can a committee of 3 members be selected from a group of 8 people?",
    options: ["24", "56", "336", "112"],
    answer: 1,
    explanation: "This is a combination problem: 8C3 = 8! / (3! * 5!) = (8 * 7 * 6) / (3 * 2 * 1) = 56."
  },
  {
    id: 28,
    category: "Maths",
    question: "What is the probability of drawing a red card OR an Ace from a standard deck of 52 playing cards?",
    options: ["1/2", "7/13", "15/26", "9/13"],
    answer: 1,
    explanation: "Red cards = 26. Aces = 4. Since 2 Aces are red, they are counted already. Total favorable cards = 26 + 2 (black aces) = 28. P = 28/52 = 7/13."
  },
  {
    id: 29,
    category: "Maths",
    question: "If A is a 3×3 matrix and determinant of A is 4, what is the determinant of the matrix 2A?",
    options: ["8", "16", "32", "64"],
    answer: 2,
    explanation: "For an n×n matrix, det(k A) = k^n * det(A). Here n=3, k=2, so det(2A) = 2³ * det(A) = 8 * 4 = 32."
  },
  {
    id: 30,
    category: "Maths",
    question: "For the curve defined by y = x³ - 3x², find the x-coordinate of the point of inflection.",
    options: ["x = 0", "x = 1", "x = 2", "x = 3"],
    answer: 1,
    explanation: "First derivative: y' = 3x² - 6x. Second derivative: y'' = 6x - 6. Inflection point occurs where y'' = 0 => 6x - 6 = 0 => x = 1."
  }
];

// ==========================================
// ASSEMBLE CS QUESTIONS DYNAMICALLY
// ==========================================
const csQuestions = [
  ...bbaQuestions.slice(0, 30).map(q => ({...q})), // 30 Verbal
  ...bbaQuestions.slice(50, 65).map(q => ({...q})), // 15 Quant
  ...bbaQuestions.slice(65, 80).map(q => ({...q})), // 15 Analytical
  ...physicsQuestions.map(q => ({...q})),           // 10 Physics
  ...mathsQuestions.map(q => ({...q}))              // 30 Maths
];

// Re-index IDs for CS questions to be sequential 1 - 100
csQuestions.forEach((q, idx) => {
  q.id = idx + 1;
});

// Export globally for browser or Node environment
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { bbaQuestions, csQuestions };
}
