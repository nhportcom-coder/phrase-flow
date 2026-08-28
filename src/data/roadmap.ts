export interface RoadmapTopic {
  id: string;
  title: string;
  titleBangla: string;
}

export interface RoadmapLevel {
  id: string;
  levelNumber: number;
  title: string;
  subtitle: string;
  subtitleBangla: string;
  description: string;
  descriptionBangla: string;
  duration: string;
  dailyPractice: string;
  color: string;
  emoji: string;
  topics: RoadmapTopic[];
}

export const ROADMAP: RoadmapLevel[] = [
  {
    id: "level-1",
    levelNumber: 1,
    title: "Beginner",
    subtitle: "Build your English foundation",
    subtitleBangla: "ইংরেজির ভিত্তি তৈরি করুন",
    description:
      "Start from zero and build the essential building blocks of English — alphabet, basic vocabulary, and simple sentences.",
    descriptionBangla:
      "একদম শুরু থেকে ইংরেজির প্রয়োজনীয় ভিত্তি তৈরি করুন — বর্ণমালা, প্রাথমিক শব্দভাণ্ডার এবং সহজ বাক্য।",
    duration: "4–6 weeks",
    dailyPractice: "20–30 minutes",
    color: "from-emerald-400 to-teal-500",
    emoji: "🌱",
    topics: [
      { id: "alphabet", title: "Alphabet", titleBangla: "বর্ণমালা" },
      { id: "basic-vocab", title: "Basic Vocabulary", titleBangla: "প্রাথমিক শব্দভাণ্ডার" },
      { id: "basic-sentences", title: "Basic Sentences", titleBangla: "সহজ বাক্য" },
      { id: "pronouns", title: "Pronouns", titleBangla: "সর্বনাম" },
      { id: "to-be", title: 'Verb "To Be"', titleBangla: '"To Be" ক্রিয়া' },
      { id: "basic-questions", title: "Basic Questions", titleBangla: "সহজ প্রশ্ন" },
      { id: "greetings", title: "Basic Greetings", titleBangla: "প্রাথমিক শুভেচ্ছা বিনিময়" },
      { id: "daily-expr", title: "Daily Expressions", titleBangla: "দৈনন্দিন এক্সপ্রেশন" },
    ],
  },
  {
    id: "level-2",
    levelNumber: 2,
    title: "Elementary",
    subtitle: "Start forming real conversations",
    subtitleBangla: "বাস্তব কথোপকথন শুরু করুন",
    description:
      "Learn how to talk about the present, past, and future while expanding your everyday vocabulary.",
    descriptionBangla:
      "বর্তমান, অতীত এবং ভবিষ্যৎ নিয়ে কথা বলা শিখুন এবং দৈনন্দিন শব্দভাণ্ডার বৃদ্ধি করুন।",
    duration: "6–8 weeks",
    dailyPractice: "25–35 minutes",
    color: "from-sky-400 to-blue-500",
    emoji: "🌤️",
    topics: [
      { id: "present-simple", title: "Present Simple", titleBangla: "প্রেজেন্ট সিম্পল" },
      { id: "past-simple", title: "Past Simple", titleBangla: "পাস্ট সিম্পল" },
      { id: "future", title: "Future Tense", titleBangla: "ফিউচার টেন্স" },
      { id: "common-vocab", title: "Common Vocabulary", titleBangla: "সাধারণ শব্দভাণ্ডার" },
      { id: "daily-conv", title: "Daily Conversation", titleBangla: "দৈনন্দিন কথোপকথন" },
      { id: "basic-phrases", title: "Basic Phrases", titleBangla: "প্রাথমিক ফ্রেজ" },
      { id: "listening", title: "Listening Practice", titleBangla: "শ্রবণ অনুশীলন" },
    ],
  },
  {
    id: "level-3",
    levelNumber: 3,
    title: "Intermediate",
    subtitle: "Think and speak more naturally",
    subtitleBangla: "আরও স্বাভাবিকভাবে চিন্তা ও কথা বলুন",
    description:
      "Master all major tenses, phrasal verbs, and idioms, and start holding natural, flowing conversations.",
    descriptionBangla:
      "সব প্রধান টেন্স, ফ্রেজাল ভার্ব এবং ইডিয়ম আয়ত্ত করুন এবং স্বাভাবিক কথোপকথন শুরু করুন।",
    duration: "8–12 weeks",
    dailyPractice: "30–45 minutes",
    color: "from-indigo-400 to-violet-500",
    emoji: "🚀",
    topics: [
      { id: "tenses", title: "All Tenses", titleBangla: "সকল টেন্স" },
      { id: "phrasal-verbs", title: "Phrasal Verbs", titleBangla: "ফ্রেজাল ভার্ব" },
      { id: "idioms", title: "Idioms", titleBangla: "ইডিয়ম" },
      { id: "conv-patterns", title: "Conversation Patterns", titleBangla: "কথোপকথনের ধরণ" },
      { id: "grammar-improve", title: "Grammar Improvement", titleBangla: "ব্যাকরণ উন্নয়ন" },
      { id: "speaking-practice", title: "Speaking Practice", titleBangla: "স্পিকিং অনুশীলন" },
      { id: "listening-skills", title: "Listening Skills", titleBangla: "শ্রবণ দক্ষতা" },
    ],
  },
  {
    id: "level-4",
    levelNumber: 4,
    title: "Upper Intermediate",
    subtitle: "Sound polished and professional",
    subtitleBangla: "পরিশীলিত ও পেশাদার শোনান",
    description:
      "Add advanced vocabulary, natural collocations, and workplace-ready English to your toolkit.",
    descriptionBangla:
      "উন্নত শব্দভাণ্ডার, স্বাভাবিক কোলোকেশন এবং কর্মক্ষেত্র-উপযোগী ইংরেজি আয়ত্ত করুন।",
    duration: "10–14 weeks",
    dailyPractice: "35–50 minutes",
    color: "from-amber-400 to-orange-500",
    emoji: "⭐",
    topics: [
      { id: "adv-vocab", title: "Advanced Vocabulary", titleBangla: "উন্নত শব্দভাণ্ডার" },
      { id: "adv-phrases", title: "Advanced Phrases", titleBangla: "উন্নত ফ্রেজ" },
      { id: "collocations", title: "Collocations", titleBangla: "কোলোকেশন" },
      { id: "complex-sentences", title: "Complex Sentences", titleBangla: "জটিল বাক্য" },
      { id: "natural-conv", title: "Natural Conversation", titleBangla: "স্বাভাবিক কথোপকথন" },
      { id: "workplace-eng", title: "Workplace English", titleBangla: "কর্মক্ষেত্রের ইংরেজি" },
    ],
  },
  {
    id: "level-5",
    levelNumber: 5,
    title: "Advanced",
    subtitle: "Speak with real confidence",
    subtitleBangla: "প্রকৃত আত্মবিশ্বাসের সাথে কথা বলুন",
    description:
      "Refine your fluency with native expressions, formal English, and academic and professional communication.",
    descriptionBangla:
      "নেটিভ এক্সপ্রেশন, ফরমাল ইংরেজি এবং একাডেমিক ও পেশাদার যোগাযোগের মাধ্যমে সাবলীলতা বাড়ান।",
    duration: "12–16 weeks",
    dailyPractice: "40–60 minutes",
    color: "from-rose-400 to-pink-500",
    emoji: "🏆",
    topics: [
      { id: "adv-phrasal", title: "Advanced Phrasal Verbs", titleBangla: "উন্নত ফ্রেজাল ভার্ব" },
      { id: "adv-idioms", title: "Idioms & Native Expressions", titleBangla: "ইডিয়ম ও নেটিভ এক্সপ্রেশন" },
      { id: "adv-grammar", title: "Advanced Grammar", titleBangla: "উন্নত ব্যাকরণ" },
      { id: "fluency", title: "Fluency Training", titleBangla: "সাবলীলতা প্রশিক্ষণ" },
      { id: "formal-eng", title: "Formal English", titleBangla: "ফরমাল ইংরেজি" },
      { id: "academic-eng", title: "Academic English", titleBangla: "একাডেমিক ইংরেজি" },
      { id: "professional-eng", title: "Professional English", titleBangla: "পেশাদার ইংরেজি" },
    ],
  },
  {
    id: "level-6",
    levelNumber: 6,
    title: "Fluency",
    subtitle: "Think and live in English",
    subtitleBangla: "ইংরেজিতে চিন্তা করুন ও বাঁচুন",
    description:
      "The final stage — think naturally in English, master native rhythm and pronunciation, and speak with total confidence.",
    descriptionBangla:
      "শেষ ধাপ — ইংরেজিতে স্বাভাবিকভাবে চিন্তা করুন, নেটিভ ছন্দ ও উচ্চারণ আয়ত্ত করুন এবং সম্পূর্ণ আত্মবিশ্বাসের সাথে কথা বলুন।",
    duration: "Ongoing mastery",
    dailyPractice: "45–60 minutes",
    color: "from-fuchsia-500 to-purple-600",
    emoji: "👑",
    topics: [
      { id: "think-english", title: "Think in English", titleBangla: "ইংরেজিতে চিন্তা করা" },
      { id: "speak-naturally", title: "Speak Naturally", titleBangla: "স্বাভাবিকভাবে কথা বলা" },
      { id: "adv-listening", title: "Advanced Listening", titleBangla: "উন্নত শ্রবণ দক্ষতা" },
      { id: "native-expr", title: "Native Expressions", titleBangla: "নেটিভ এক্সপ্রেশন" },
      { id: "conv-mastery", title: "Conversation Mastery", titleBangla: "কথোপকথনে দক্ষতা" },
      { id: "pronunciation", title: "Pronunciation", titleBangla: "উচ্চারণ" },
      { id: "confidence", title: "Confidence Building", titleBangla: "আত্মবিশ্বাস তৈরি" },
    ],
  },
];
