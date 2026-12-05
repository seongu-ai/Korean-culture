export interface StoryCard {
  id: string;
  chapterLabel: string;
  title: string;
  summary: string;
  culturalNote: string;
  imageSrc: string;
  imageAlt: string;
  relatedExpressionIndex?: number;
}

export interface MeaningClue {
  id: string;
  stepTitle: string;
  headline: string;
  explanation: string;
  keyFact: string;
  koreanTerm?: {
    word: string;
    meaning: string;
  };
}

export interface QuizQuestion {
  id: string;
  statement: string;
  answer: 'myth' | 'fact';
  explanation: string;
  sourceTag: string;
}

export interface EnglishExpression {
  id: string;
  expression: string;
  meaning: string;
  example: string;
  culturalConnection: string;
}

export const APP_SOURCE_ATTRIBUTION =
  'Encyclopedia of Korean Folk Culture – Gosa (Traditional Korean Ritual)';

export const STORY_CARDS: StoryCard[] = [
  {
    id: 'what-is-gosa',
    chapterLabel: 'Chapter 1 · The Ritual',
    title: 'A Celebration of New Beginnings',
    summary:
      'In Korea, opening a new restaurant, launching a creative project, or moving into a new home often begins with Gosa—a traditional folk ritual where people offer food and sincere wishes for peace, safety, and good fortune.',
    culturalNote:
      'Even today, modern film crews and small business owners gather around a Gosa table before their first day of work.',
    imageSrc: '/src/assets/images/gosa_shop_opening_1796452151657.jpg',
    imageAlt:
      'Neighbors and business owners gathered cheerfully under warm red lanterns around a Gosa offering table.',
    relatedExpressionIndex: 1,
  },
  {
    id: 'ritual-table',
    chapterLabel: 'Chapter 2 · Sacred Objects',
    title: 'What Sits on the Gosa Table?',
    summary:
      'Each item on the table carries a quiet wish. Families arrange brass candle holders, fragrant incense, steamed layered rice cake, dried pollack, fresh fruit, and traditional bowls—creating an altar of gratitude.',
    culturalNote:
      'The red-bean layered rice cake (sirutteok) is shared with neighbors afterward to spread good luck across the community.',
    imageSrc: '/src/assets/images/gosa_ritual_objects_1796452149318.jpg',
    imageAlt:
      'Traditional Korean Gosa ritual objects including a brass incense burner, layered rice cake, candles, ceramic cups, and brass coins on a deep red silk cloth.',
  },
  {
    id: 'goguryeo-roots',
    chapterLabel: 'Chapter 3 · Ancient Roots',
    title: 'Sacred Offerings Since Goguryeo',
    summary:
      'Why does a pig’s head take the place of honor in the center? Pigs have been used as sacred offerings in Korean rituals since the time of the ancient Goguryeo Kingdom, nearly two thousand years ago.',
    culturalNote:
      'Historically, offering a whole pig was rare and precious, making it one of the highest symbols of respect during major ceremonies.',
    imageSrc: '/src/assets/images/gosa_goguryeo_scroll_1796452148832.jpg',
    imageAlt:
      'Ink wash storybook scene of an ancient Goguryeo Kingdom stone altar ceremony with pine trees, lanterns, and a sacred pig offering.',
    relatedExpressionIndex: 0,
  },
  {
    id: 'smiling-pig',
    chapterLabel: 'Chapter 4 · The Mystery',
    title: 'Why the Money in the Mouth?',
    summary:
      'Visitors are often surprised to see guests lining up to bow and gently tuck crisp banknotes or coins into the pig’s smiling mouth. It looks playful—almost mysterious—yet everyone treats it with warm anticipation.',
    culturalNote:
      'Ready to uncover what this unusual gesture really symbolizes, and what even many locals do not know?',
    imageSrc: '/src/assets/images/gosa_pig_coins_1796452151366.jpg',
    imageAlt:
      'A smiling traditional Korean ceremonial pig head on a crimson cushion with folded banknotes and antique brass coins tucked in its mouth.',
    relatedExpressionIndex: 2,
  },
];

export const MEANING_CLUES: MeaningClue[] = [
  {
    id: 'symbol-of-wealth',
    stepTitle: '01. Symbol of Prosperity',
    headline: 'Wealth, Good Fortune, and Abundance',
    explanation:
      'In Korean folk culture, pigs symbolize wealth, good fortune, and prosperity. Dreaming of a pig is even seen as a classic sign of upcoming financial luck.',
    keyFact:
      'During Gosa, people place money into the pig’s mouth as a symbolic offering and a wish for success—especially when starting a new business or a new project.',
  },
  {
    id: 'wordplay-connection',
    stepTitle: '02. The Playful Sound Link',
    headline: 'Why Pig Sounds Like Money',
    explanation:
      'Language may have deepened the tradition over generations. The Korean word for pig sounds remarkably close to the Korean word for money, linking the two in everyday folk imagination.',
    keyFact:
      'Putting real money inside the pig’s mouth turns that cheerful wordplay into a shared visual blessing for prosperity.',
    koreanTerm: {
      word: 'dwaeji (pig) ↔ don (money)',
      meaning: 'Similar-sounding words that may have strengthened the lucky association',
    },
  },
  {
    id: 'hidden-origin',
    stepTitle: '03. What Even Locals Rarely Know',
    headline: 'An Origin Shrouded in Mystery',
    explanation:
      'Although the ceremony feels timeless, historians note something surprising: the exact origin of putting money into the pig’s mouth is not clearly documented.',
    keyFact:
      'Like many beloved folk customs, the ritual evolved organically from ancient Goguryeo offerings into a lively modern wish for good luck.',
  },
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'q1-goguryeo',
    statement:
      'Pigs have been used as sacred offerings in Korean rituals since the time of the Goguryeo Kingdom.',
    answer: 'fact',
    explanation:
      'Fact! Historical records show that pigs were used as sacred ritual offerings stretching back to the Goguryeo Kingdom.',
    sourceTag: 'Ancient Tradition',
  },
  {
    id: 'q2-exact-origin',
    statement:
      'Ancient royal court scrolls record the exact date and inventor of putting money in a pig’s mouth.',
    answer: 'myth',
    explanation:
      'Myth! Even though the custom is widely practiced, the exact origin of placing money into the pig’s mouth is not clearly documented.',
    sourceTag: 'Hidden Fact',
  },
  {
    id: 'q3-wealth-symbol',
    statement:
      'In Korean folk culture, pigs symbolize wealth, good fortune, and prosperity.',
    answer: 'fact',
    explanation:
      'Fact! Pigs have long represented abundance and financial good luck in Korean folk beliefs.',
    sourceTag: 'Cultural Symbolism',
  },
  {
    id: 'q4-new-business',
    statement:
      'Gosa is only performed for ancient harvest festivals and is never used for starting a new business or project.',
    answer: 'myth',
    explanation:
      'Myth! People commonly hold Gosa when starting a new business, opening a shop, or launching a new project to wish for success.',
    sourceTag: 'Modern Practice',
  },
  {
    id: 'q5-wordplay',
    statement:
      'The Korean word for pig (dwaeji) sounds similar to the Korean word for money (don), which may have strengthened this lucky association.',
    answer: 'fact',
    explanation:
      'Fact! The phonetic similarity between dwaeji (pig) and don (money) helped reinforce the playful link between pigs and wealth.',
    sourceTag: 'Language & Culture',
  },
];

export const ENGLISH_EXPRESSIONS: EnglishExpression[] = [
  {
    id: 'old-wives-tale',
    expression: 'An old wives’ tale',
    meaning: 'A traditional belief that may not be based on facts',
    example:
      'Some people believe that putting money in a pig’s mouth brings good luck, but it may be an old wives’ tale.',
    culturalConnection:
      'Useful when talking respectfully about folk customs whose historical origins are uncertain.',
  },
  {
    id: 'knock-on-wood',
    expression: 'Knock on wood',
    meaning: 'To say or do something to avoid bad luck after mentioning good fortune',
    example: 'We hope our new business will be successful. Knock on wood!',
    culturalConnection:
      'Much like holding a Gosa ritual before opening a shop, English speakers knock on wood to invite steady luck.',
  },
  {
    id: 'grain-of-salt',
    expression: 'Take it with a grain of salt',
    meaning: 'To not completely believe something because it may not be true',
    example:
      'You should take some stories about the origin of Gosa with a grain of salt.',
    culturalConnection:
      'Helpful when legends grow around traditions whose exact origins are not clearly documented.',
  },
];
