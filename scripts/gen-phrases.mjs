// Generates src/data/phrases.ts with 250+ curated English phrases
// bilingual (English/Bangla) content for the PhraseFlow learning app.
import fs from "fs";

const SMALL_WORDS = {
  a: "uh", an: "uhn", the: "dhuh", of: "uhv", to: "tuh", and: "n", is: "iz",
  are: "ar", in: "in", on: "on", for: "fer", with: "with", at: "uht",
  your: "yer", you: "yoo", it: "it", its: "its", "it's": "its", i: "eye",
  do: "doo", be: "bee", as: "az", by: "bye", or: "or", my: "my",
  me: "mee", we: "wee", up: "uhp", out: "owt", off: "awf", into: "in-too",
  than: "dhan", that: "dhat", this: "dhis", their: "dhair", them: "dhem",
};

function pron(phrase) {
  return phrase
    .split(" ")
    .map((w) => {
      const clean = w.toLowerCase().replace(/[^a-z']/g, "");
      if (SMALL_WORDS[clean]) return SMALL_WORDS[clean];
      return clean;
    })
    .join(" ");
}

function slugify(phrase) {
  return phrase
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

function lowerFirst(s) {
  if (!s) return s;
  return s.charAt(0).toLowerCase() + s.slice(1);
}

const teacherEN = [
  (p, en) =>
    `Think of "${p}" as a natural way native speakers talk. ${en} Once you notice it in real conversations, you will start using it naturally too.`,
  (p, en) =>
    `Here's a simple way to remember "${p}": ${lowerFirst(en)} Don't translate it word for word — just remember the whole idea behind it.`,
  (p, en) =>
    `When you want to sound natural in English, "${p}" is a great expression to use. It simply means that ${lowerFirst(en)}`,
  (p, en) =>
    `Native speakers use "${p}" all the time in everyday speech. Remember: ${lowerFirst(en)} Try saying it out loud a few times so it feels natural.`,
];

const teacherBN = [
  (p, bn) =>
    `"${p}" এক্সপ্রেশনটি নেটিভ স্পিকাররা খুব স্বাভাবিকভাবে ব্যবহার করেন। এর মানে হলো — ${bn} একবার বাস্তব কথোপকথনে খেয়াল করলে, আপনি নিজেও সহজেই এটি ব্যবহার করতে পারবেন।`,
  (p, bn) =>
    `"${p}" শব্দ ধরে ধরে অনুবাদ করার দরকার নেই। মূল ভাবটা মনে রাখুন — ${bn} এভাবেই ইংরেজি ভাষাভাষীরা এটি ব্যবহার করে থাকেন।`,
  (p, bn) =>
    `স্বাভাবিকভাবে ইংরেজি বলতে চাইলে "${p}" এক্সপ্রেশনটি খুব কাজে আসবে। এর সহজ অর্থ হলো — ${bn}`,
  (p, bn) =>
    `নেটিভ স্পিকাররা কথায় কথায় "${p}" ব্যবহার করেন। মনে রাখবেন — ${bn} কয়েকবার জোরে বলে অনুশীলন করুন, তাহলে সহজেই আয়ত্ত হয়ে যাবে।`,
];

const usageByCategory = {
  Idioms: "Use this idiom in casual and everyday conversations when you want to sound more natural and fluent.",
  "Daily Conversation": "This is a common everyday expression used in informal spoken English with friends and family.",
  Workplace: "Commonly used in offices, meetings, and professional emails to sound polished and professional.",
  Travel: "Perfect for conversations while traveling, at airports, hotels, or when talking about trips.",
  Social: "Used in social settings when chatting with friends, at parties, or in group conversations.",
  Study: "Frequently used by students and teachers when talking about studying, exams, and academic life.",
  Emotions: "Use this expression to describe how you or someone else is feeling in a natural, native-like way.",
  "Native Expressions": "A very natural, native-like expression — great for sounding fluent and confident.",
  "Phrasal Verbs": "An essential phrasal verb used constantly in spoken and written English.",
  Relationships: "Commonly used when talking about friendships, romance, and personal relationships.",
  Money: "Used when discussing finances, spending, saving, and budgeting.",
  Time: "Used when talking about schedules, deadlines, and how time passes.",
  "Success & Failure": "Motivational expression used when talking about achievements, goals, and setbacks.",
  Health: "Used when talking about physical condition, illness, or wellbeing.",
  Food: "A fun expression often used in conversations about food and eating habits.",
  Weather: "Used when talking about weather conditions or describing situations using weather imagery.",
  Technology: "Modern expression commonly used when talking about the internet, gadgets, and digital life.",
};

const usageByCategoryBN = {
  Idioms: "ঘরোয়া ও দৈনন্দিন কথোপকথনে এই ইডিয়মটি ব্যবহার করলে আপনার ইংরেজি আরও স্বাভাবিক ও সাবলীল শোনাবে।",
  "Daily Conversation": "বন্ধু ও পরিবারের সাথে ঘরোয়া কথাবার্তায় এই এক্সপ্রেশনটি খুবই সাধারণভাবে ব্যবহৃত হয়।",
  Workplace: "অফিস, মিটিং এবং পেশাদার ইমেইলে পেশাদারিত্ব বোঝাতে এটি বহুল ব্যবহৃত।",
  Travel: "ভ্রমণের সময়, বিমানবন্দরে, হোটেলে বা ভ্রমণ নিয়ে কথা বলার সময় এটি ব্যবহার করা যায়।",
  Social: "বন্ধুদের সাথে আড্ডায়, পার্টিতে বা দলগত কথোপকথনে এই এক্সপ্রেশনটি ব্যবহৃত হয়।",
  Study: "শিক্ষার্থী ও শিক্ষকরা পড়াশোনা, পরীক্ষা ও একাডেমিক জীবন নিয়ে কথা বলার সময় এটি প্রায়ই ব্যবহার করেন।",
  Emotions: "নিজের বা অন্য কারো অনুভূতি স্বাভাবিকভাবে প্রকাশ করতে এই এক্সপ্রেশনটি ব্যবহার করুন।",
  "Native Expressions": "খুবই স্বাভাবিক ও নেটিভ-স্টাইল একটি এক্সপ্রেশন — সাবলীলভাবে কথা বলতে দারুণ কাজে দেয়।",
  "Phrasal Verbs": "কথ্য ও লিখিত ইংরেজিতে প্রতিনিয়ত ব্যবহৃত একটি গুরুত্বপূর্ণ ফ্রেজাল ভার্ব।",
  Relationships: "বন্ধুত্ব, প্রেম এবং ব্যক্তিগত সম্পর্ক নিয়ে কথা বলার সময় এটি সাধারণত ব্যবহৃত হয়।",
  Money: "অর্থ, খরচ, সঞ্চয় ও বাজেট নিয়ে আলোচনার সময় এই এক্সপ্রেশনটি ব্যবহার করা হয়।",
  Time: "সময়সূচি, ডেডলাইন এবং সময়ের গতি নিয়ে কথা বলার সময় এটি ব্যবহৃত হয়।",
  "Success & Failure": "সাফল্য, লক্ষ্য এবং ব্যর্থতা নিয়ে কথা বলার সময় এই অনুপ্রেরণামূলক এক্সপ্রেশনটি ব্যবহৃত হয়।",
  Health: "শারীরিক অবস্থা, অসুস্থতা বা সুস্থতা নিয়ে কথা বলার সময় এটি ব্যবহার করা হয়।",
  Food: "খাবার ও খাওয়ার অভ্যাস নিয়ে কথোপকথনে এই মজার এক্সপ্রেশনটি প্রায়ই ব্যবহৃত হয়।",
  Weather: "আবহাওয়া নিয়ে কথা বলার সময় বা আবহাওয়ার উপমা ব্যবহার করে পরিস্থিতি বোঝাতে এটি ব্যবহৃত হয়।",
  Technology: "ইন্টারনেট, গ্যাজেট এবং ডিজিটাল জীবন নিয়ে কথা বলার সময় এই আধুনিক এক্সপ্রেশনটি ব্যবহৃত হয়।",
};

function genExamples(phrase, meaningEnglish, meaningBangla, overrides) {
  if (overrides) return overrides;
  return [
    {
      en: `In conversation, someone might say: "${phrase}."`,
      bn: `কথোপকথনে কেউ বলতে পারেন: "${phrase}."`,
    },
    {
      en: `For example: "${phrase}" — that's exactly what people mean when they use this expression in daily English.`,
      bn: `উদাহরণস্বরূপ: "${phrase}" — এভাবেই native speakers-রা এই অর্থে expression-টি ব্যবহার করেন, যার মানে ${lowerFirst(
        meaningBangla
      )}`,
    },
  ];
}

const commonMistakeEN = (p) =>
  `Many learners try to translate "${p}" word-by-word into Bangla, which changes the real meaning. Always learn it as one complete expression, not word-by-word.`;
const commonMistakeBN = (p) =>
  `অনেক শিক্ষার্থী "${p}" কে শব্দ ধরে ধরে বাংলায় অনুবাদ করার চেষ্টা করেন, যা প্রকৃত অর্থ পরিবর্তন করে দেয়। সবসময় পুরো এক্সপ্রেশনটি একসাথে মনে রাখুন।`;

// [phrase, meaningEnglish, meaningBangla]
const buckets = {
  Idioms: {
    diffCycle: ["Intermediate", "Beginner", "Advanced", "Intermediate"],
    items: [
      ["A Piece of Cake", "Something that is very easy to do.", "কোনো কাজ খুব সহজ হওয়া।"],
      ["Under the Weather", "Feeling slightly sick or unwell.", "শরীর একটু খারাপ লাগা বা অসুস্থ বোধ করা।"],
      ["Break the Ice", "To do or say something that relaxes people in a social situation.", "নতুন পরিবেশে জড়তা কাটিয়ে কথাবার্তা শুরু করা।"],
      ["Hit the Nail on the Head", "To describe exactly what is causing a situation or problem.", "ঠিক জায়গায় সঠিক কথাটি বলা।"],
      ["Once in a Blue Moon", "Something that happens very rarely.", "খুব কালেভদ্রে ঘটে এমন কিছু।"],
      ["Cost an Arm and a Leg", "Something that is very expensive.", "খুব বেশি দাম, প্রচুর ব্যয়বহুল।"],
      ["Spill the Beans", "To reveal secret information.", "গোপন কথা ফাঁস করে দেওয়া।"],
      ["Let the Cat Out of the Bag", "To accidentally reveal a secret.", "অসাবধানতাবশত গোপন তথ্য প্রকাশ করে ফেলা।"],
      ["On the Same Page", "Having the same understanding or opinion as someone else.", "একই মত বা বোঝাপড়ায় থাকা।"],
      ["Get Cold Feet", "To become nervous about doing something you had planned.", "কোনো কাজ করার আগে ভয় বা নার্ভাস হয়ে পড়া।"],
      ["Bite the Bullet", "To accept and face something difficult or unpleasant with courage.", "কঠিন পরিস্থিতি সাহস করে মেনে নেওয়া।"],
      ["Call It a Day", "To stop working on something for the rest of the day.", "দিনের কাজ এখানেই শেষ করা।"],
      ["Speak of the Devil", "Said when a person you were just talking about suddenly appears.", "যার কথা বলছিলাম, সে হঠাৎ চলে আসা।"],
      ["Hang in There", "Stay strong and don't give up during a difficult situation.", "কঠিন সময়ে ধৈর্য ধরে থাকা।"],
      ["Better Late Than Never", "It's better to do something late than to not do it at all.", "দেরিতে হলেও কাজটি করা, না করার চেয়ে ভালো।"],
      ["Peace of Mind", "A feeling of calm with no worry.", "মনের শান্তি।"],
      ["Break a Leg", "A way of wishing someone good luck, especially before a performance.", "শুভকামনা জানানো, বিশেষ করে পারফরম্যান্সের আগে।"],
      ["Kill Two Birds with One Stone", "To solve two problems with a single action.", "একটি কাজেই দুটি সমস্যার সমাধান করা।"],
      ["The Ball Is in Your Court", "It is now your turn to take action or make a decision.", "এখন সিদ্ধান্ত নেওয়ার পালা তোমার।"],
      ["Cut Corners", "To do something in the easiest or cheapest way, often reducing quality.", "কম খরচ বা কম পরিশ্রমে কাজ সেরে ফেলা, প্রায়ই মান খারাপ করে।"],
      ["Under the Radar", "Without being noticed by others.", "কারো নজরে না পড়ে।"],
      ["Go the Extra Mile", "To make a special effort to do something really well.", "প্রয়োজনের চেয়ে বেশি চেষ্টা করা।"],
      ["Jump on the Bandwagon", "To join others in doing something that has become popular.", "জনপ্রিয় কোনো কিছুতে অন্যদের সাথে যোগ দেওয়া।"],
      ["Miss the Boat", "To lose a chance to do something.", "সুযোগ হাতছাড়া করা।"],
      ["On Thin Ice", "In a risky or dangerous situation where things could easily go wrong.", "ঝুঁকিপূর্ণ পরিস্থিতিতে থাকা।"],
      ["Play It by Ear", "To decide how to handle something as it happens, without a fixed plan.", "আগে থেকে পরিকল্পনা না করে পরিস্থিতি অনুযায়ী সিদ্ধান্ত নেওয়া।"],
      ["Pull Someone's Leg", "To joke with someone, often by telling them something untrue.", "কাউকে মজা করে বোকা বানানো।"],
      ["Add Fuel to the Fire", "To do or say something that makes a bad situation even worse.", "খারাপ পরিস্থিতিকে আরও খারাপ করে তোলা।"],
      ["Beat Around the Bush", "To avoid saying what you really mean, usually because it is unpleasant.", "সরাসরি না বলে ঘুরিয়ে কথা বলা।"],
      ["Burn the Midnight Oil", "To work or study late into the night.", "রাত জেগে কাজ বা পড়াশোনা করা।"],
      ["By the Skin of Your Teeth", "Just barely succeeding at something.", "অতি কষ্টে বা কোনোমতে সফল হওয়া।"],
      ["Every Cloud Has a Silver Lining", "Something good can be found even in a difficult situation.", "খারাপ পরিস্থিতিতেও ভালো কিছু লুকিয়ে থাকে।"],
      ["Get Out of Hand", "To become uncontrollable.", "নিয়ন্ত্রণের বাইরে চলে যাওয়া।"],
      ["Give Someone the Benefit of the Doubt", "To trust or believe someone even without full proof.", "প্রমাণ ছাড়াও কাউকে বিশ্বাস করা।"],
      ["Hit the Sack", "To go to bed and sleep.", "ঘুমাতে যাওয়া।"],
      ["In Hot Water", "In trouble or a difficult situation.", "বিপদে বা সমস্যায় পড়া।"],
      ["It Takes Two to Tango", "Both people involved in a situation share the responsibility.", "দুজনের অংশগ্রহণেই কোনো ঘটনা ঘটে।"],
      ["Keep Your Chin Up", "Stay positive and confident during a difficult time.", "কঠিন সময়েও মনোবল ধরে রাখা।"],
      ["Let Sleeping Dogs Lie", "To avoid bringing up an old problem that could cause new trouble.", "পুরনো ঝামেলা নতুন করে না তোলা।"],
      ["Method to My Madness", "There is a good, logical reason behind actions that seem strange.", "অদ্ভুত মনে হলেও কাজের পেছনে যুক্তি থাকা।"],
      ["No Pain, No Gain", "You must work hard and sometimes suffer to achieve good results.", "পরিশ্রম ছাড়া সফলতা আসে না।"],
      ["Piece Together", "To combine small pieces of information to understand the whole story.", "বিভিন্ন তথ্য জোড়া দিয়ে পুরো বিষয় বোঝা।"],
      ["Pull Yourself Together", "To calm down and control your emotions.", "নিজেকে সামলে নেওয়া, শান্ত হওয়া।"],
      ["See Eye to Eye", "To agree with someone completely.", "কারো সাথে সম্পূর্ণভাবে একমত হওয়া।"],
      ["Sit on the Fence", "To avoid making a decision or choosing a side.", "সিদ্ধান্ত না নিয়ে দুই পক্ষের মাঝে থাকা।"],
      ["Speak Your Mind", "To say honestly and openly what you really think.", "নিজের মনের কথা খোলাখুলি বলা।"],
      ["Steal Someone's Thunder", "To take credit for something someone else achieved.", "অন্যের কৃতিত্ব নিজে নিয়ে নেওয়া।"],
      ["Take It with a Grain of Salt", "To not fully believe something you hear.", "পুরোপুরি বিশ্বাস না করে কিছুটা সন্দেহ রাখা।"],
      ["The Best of Both Worlds", "Enjoying the benefits of two very different things at the same time.", "দুটি ভালো বিষয়ের সুবিধাই একসাথে পাওয়া।"],
      ["Through Thick and Thin", "Supporting someone in both good times and bad times.", "ভালো-মন্দ সব সময়ে পাশে থাকা।"],
      ["Time Flies", "Time passes very quickly, especially when you are enjoying yourself.", "সময় খুব দ্রুত চলে যাওয়া।"],
      ["Turn a Blind Eye", "To deliberately ignore something you know is wrong.", "ইচ্ছাকৃতভাবে কোনো ভুল উপেক্ষা করা।"],
      ["Water Under the Bridge", "Something from the past that is no longer important now.", "অতীতের বিষয় যা আর গুরুত্বপূর্ণ নয়।"],
      ["When Pigs Fly", "Used to say that something will almost certainly never happen.", "কখনোই ঘটবে না এমন কিছু।"],
      ["Wrap Your Head Around Something", "To finally understand a difficult idea.", "কঠিন কোনো বিষয় বুঝতে পারা।"],
      ["You Can't Judge a Book by Its Cover", "You shouldn't judge someone or something only by appearance.", "বাহ্যিক রূপ দেখে কাউকে বিচার না করা।"],
      ["Actions Speak Louder Than Words", "What a person actually does matters more than what they say.", "কথার চেয়ে কাজের গুরুত্ব বেশি।"],
      ["Barking Up the Wrong Tree", "Pursuing a mistaken idea or blaming the wrong person.", "ভুল দিকে বা ভুল ব্যক্তির প্রতি অভিযোগ করা।"],
      ["Curiosity Killed the Cat", "Being too curious about something can get you into trouble.", "অতিরিক্ত কৌতূহল বিপদ ডেকে আনতে পারে।"],
      ["Don't Count Your Chickens Before They Hatch", "Don't assume something will succeed before it actually happens.", "ফলাফল আসার আগেই সফলতা ধরে না নেওয়া।"],
    ],
  },
  "Daily Conversation": {
    diffCycle: ["Beginner", "Beginner", "Intermediate"],
    items: [
      ["How's It Going", "A casual, friendly way to ask how someone is doing.", "কেমন আছো, একটি ঘরোয়া জিজ্ঞাসা।"],
      ["Long Time No See", "Said when you meet someone you haven't seen in a long time.", "অনেকদিন পর দেখা হলে বলা হয়।"],
      ["What's Up", "A casual greeting asking what someone is doing or how they are.", "কী খবর, একটি ঘরোয়া অভিবাদন।"],
      ["Take Care", "Said when saying goodbye, wishing someone well.", "বিদায় জানানোর সময় ভালো থাকার শুভকামনা।"],
      ["No Worries", "A relaxed, friendly way of saying it's okay or no problem.", "কোনো সমস্যা নেই, নিশ্চিন্ত থাকো।"],
      ["My Bad", "An informal way of admitting you made a mistake.", "নিজের ভুল স্বীকার করার ঘরোয়া উপায়।"],
      ["I'm Down", "An informal way of agreeing to join in an activity.", "কোনো কাজে রাজি হওয়া।"],
      ["Catch You Later", "A casual way of saying goodbye.", "পরে দেখা হবে, একটি ঘরোয়া বিদায়।"],
      ["Sounds Good", "Used to agree with a plan or suggestion.", "কোনো পরিকল্পনায় সম্মতি জানানো।"],
      ["Let Me Know", "Asking someone to inform you later about something.", "পরে জানানোর অনুরোধ করা।"],
      ["What Do You Mean", "Asking someone to explain or clarify what they said.", "কী বোঝাতে চাইছ তা জিজ্ঞাসা করা।"],
      ["Never Mind", "Telling someone to forget what was just said.", "যা বলা হয়েছে তা ভুলে যেতে বলা।"],
      ["I Guess So", "A weak or uncertain way of agreeing with something.", "অনিশ্চিতভাবে সম্মতি জানানো।"],
      ["Not a Big Deal", "Something that is not very important or serious.", "খুব গুরুত্বপূর্ণ বিষয় নয়।"],
      ["Give Me a Second", "Asking someone to wait for a short moment.", "একটু অপেক্ষা করতে বলা।"],
      ["I'm All Ears", "Ready and eager to listen carefully to someone.", "মনোযোগ দিয়ে শোনার জন্য প্রস্তুত থাকা।"],
      ["It Is What It Is", "Accepting a situation that cannot be changed.", "পরিস্থিতি যেমন আছে তেমনই মেনে নেওয়া।"],
      ["Keep Me Posted", "Asking someone to keep giving you updates.", "নিয়মিত খবরাখবর জানাতে বলা।"],
      ["Fingers Crossed", "Hoping for good luck for something.", "ভালো কিছুর জন্য শুভকামনা রাখা।"],
      ["A Piece of Advice", "A single helpful suggestion given to someone.", "একটি সহায়ক পরামর্শ।"],
      ["Make Yourself at Home", "Inviting a guest to feel comfortable and relaxed.", "নিজের বাড়ির মতো স্বচ্ছন্দ থাকতে বলা।"],
      ["That Makes Sense", "Understanding and agreeing with an explanation.", "ব্যাখ্যাটি বোঝা ও তার সাথে একমত হওয়া।"],
      ["I Couldn't Agree More", "Fully and completely agreeing with someone.", "সম্পূর্ণভাবে কারো সাথে একমত হওয়া।"],
      ["Long Story Short", "A way to summarize a long explanation quickly.", "দীর্ঘ ঘটনাকে সংক্ষেপে বলা।"],
      ["To Be Honest", "Used to introduce an honest, sincere opinion.", "সত্যি কথা বলতে গেলে।"],
    ],
  },
  Workplace: {
    diffCycle: ["Intermediate", "Advanced", "Intermediate"],
    items: [
      ["Think Outside the Box", "To think creatively, in new and unusual ways.", "সৃজনশীলভাবে চিন্তা করা।"],
      ["Get the Ball Rolling", "To start a process or activity.", "কোনো কাজ শুরু করা।"],
      ["Back to Square One", "Starting over again from the very beginning.", "একদম শুরু থেকে আবার শুরু করা।"],
      ["Touch Base", "To make brief contact with someone, usually for an update.", "কারো সাথে সংক্ষিপ্ত যোগাযোগ করা।"],
      ["Learning Curve", "The rate at which someone learns a new skill.", "নতুন কোনো দক্ষতা শেখার গতি বা প্রক্রিয়া।"],
      ["Get Down to Business", "To start focusing seriously on important work.", "গুরুত্বপূর্ণ কাজে মনোযোগ দেওয়া শুরু করা।"],
      ["Cut to the Chase", "To get to the main point quickly, without wasting time.", "মূল বিষয়ে দ্রুত চলে আসা।"],
      ["Bring to the Table", "The value or skills that someone can offer to a project.", "কোনো কাজে কেউ যা অবদান রাখতে পারে।"],
      ["Close the Deal", "To successfully complete a business agreement.", "ব্যবসায়িক চুক্তি সফলভাবে সম্পন্ন করা।"],
      ["In the Loop", "Being kept informed about what is happening.", "কোনো বিষয়ে নিয়মিত তথ্য পাওয়া।"],
      ["Out of Pocket", "Paying for something using your own personal money.", "নিজের টাকা থেকে খরচ করা।"],
      ["Team Player", "Someone who works well and cooperatively with others.", "যে দলের সাথে ভালোভাবে কাজ করতে পারে।"],
      ["Raise the Bar", "To set a higher standard or expectation.", "মান বা প্রত্যাশা বাড়িয়ে দেওয়া।"],
      ["Corporate Ladder", "The series of promotions and positions within a company.", "কোম্পানিতে পদোন্নতির ধাপ।"],
      ["Red Tape", "Excessive official rules and procedures that slow things down.", "অতিরিক্ত সরকারি বা প্রাতিষ্ঠানিক নিয়মকানুন যা কাজ ধীর করে দেয়।"],
      ["Run a Tight Ship", "To manage something in a strict and highly organized way.", "কঠোরভাবে ও দক্ষতার সাথে কিছু পরিচালনা করা।"],
      ["Think on Your Feet", "To make quick decisions without any preparation.", "প্রস্তুতি ছাড়াই দ্রুত সিদ্ধান্ত নেওয়া।"],
      ["Under the Table", "Done secretly, and often illegally.", "গোপনে বা অবৈধভাবে করা।"],
      ["Win-Win Situation", "A situation where everyone involved benefits.", "এমন পরিস্থিতি যেখানে সবাই লাভবান হয়।"],
      ["Wear Many Hats", "To have many different roles or responsibilities.", "একসাথে অনেক দায়িত্ব পালন করা।"],
      ["Ahead of the Curve", "Being more advanced or informed than others.", "অন্যদের চেয়ে এগিয়ে থাকা।"],
      ["Down to the Wire", "Continuing until the very last possible moment.", "একদম শেষ মুহূর্ত পর্যন্ত।"],
      ["Get the Green Light", "To receive official approval to start something.", "কোনো কাজ শুরু করার অনুমতি পাওয়া।"],
      ["Hold the Fort", "To take charge and manage things while someone is away.", "কেউ না থাকা অবস্থায় দায়িত্ব সামলানো।"],
      ["On the Ball", "Alert, quick, and efficient at your work.", "কাজে সজাগ এবং দক্ষ থাকা।"],
    ],
  },
  Travel: {
    diffCycle: ["Beginner", "Intermediate"],
    items: [
      ["Off the Beaten Path", "A place that is not commonly visited by tourists.", "পর্যটকদের কম চেনা জায়গা।"],
      ["Hit the Road", "To start a journey or trip.", "যাত্রা শুরু করা।"],
      ["Live Out of a Suitcase", "To travel so often that you have no permanent home base.", "ঘন ঘন ভ্রমণ করা এবং স্থায়ী বাসস্থান না থাকা।"],
      ["Home Away from Home", "A place that feels as comfortable as your own home.", "নিজের বাড়ির মতোই আরামদায়ক আরেকটি জায়গা।"],
      ["Pack Your Bags", "To prepare your belongings for travel.", "ভ্রমণের জন্য প্রস্তুতি নেওয়া।"],
      ["Jet Lag", "Tiredness and confusion caused by traveling across time zones.", "বিভিন্ন সময় অঞ্চলে ভ্রমণের কারণে হওয়া ক্লান্তি।"],
      ["Bon Voyage", "A friendly phrase used to wish someone a good trip.", "কারো ভালো যাত্রার শুভকামনা জানানো।"],
      ["Catch a Flight", "To arrive on time and board a plane.", "সময়মতো বিমানে ওঠা।"],
      ["Round Trip", "A journey that goes to a place and then back again.", "যাওয়া এবং ফিরে আসার সম্পূর্ণ যাত্রা।"],
      ["See the Sights", "To visit famous or interesting places in an area.", "বিখ্যাত বা আকর্ষণীয় স্থান পরিদর্শন করা।"],
      ["Get Away From It All", "To take a relaxing break away from daily life.", "দৈনন্দিন জীবন থেকে একটু বিরতি নেওয়া।"],
      ["Travel Light", "To travel while carrying only a small amount of luggage.", "অল্প জিনিসপত্র নিয়ে ভ্রমণ করা।"],
      ["On the Road", "Traveling from place to place, often for a long time.", "দীর্ঘ সময় ধরে ভ্রমণে থাকা।"],
      ["Culture Shock", "The confusion felt when experiencing a very different culture.", "সম্পূর্ণ ভিন্ন সংস্কৃতির মুখোমুখি হয়ে বিভ্রান্ত হওয়া।"],
      ["Make a Beeline For", "To go directly and quickly toward something.", "সরাসরি কোনো কিছুর দিকে দ্রুত যাওয়া।"],
    ],
  },
  Social: {
    diffCycle: ["Beginner", "Intermediate", "Intermediate"],
    items: [
      ["Break the News", "To tell someone important information, often bad news.", "কাউকে গুরুত্বপূর্ণ খবর জানানো, প্রায়ই খারাপ খবর।"],
      ["Small Talk", "Casual, light conversation about unimportant topics.", "সাধারণ ও হালকা বিষয় নিয়ে কথোপকথন।"],
      ["Read the Room", "To notice the mood of a group before speaking or acting.", "কথা বলার আগে পরিবেশ বা মানুষের মনোভাব বুঝে নেওয়া।"],
      ["Rub Someone the Wrong Way", "To annoy or irritate someone without meaning to.", "কাউকে অজান্তেই বিরক্ত করে ফেলা।"],
      ["Put Yourself in Someone's Shoes", "To imagine how another person feels in their situation.", "অন্যের জায়গায় নিজেকে কল্পনা করা।"],
      ["Party Animal", "Someone who really loves going to parties.", "যে মানুষ পার্টি করতে খুব পছন্দ করে।"],
      ["Break the Silence", "To be the first person to speak after a quiet moment.", "নীরবতার পর প্রথম কথা বলা।"],
      ["Hit It Off", "To immediately get along well with someone you just met.", "কারো সাথে প্রথম দেখাতেই ভালো সম্পর্ক তৈরি হওয়া।"],
      ["Keep Someone in the Loop", "To keep someone regularly informed about something.", "কাউকে নিয়মিত খবরাখবর জানানো।"],
      ["Make Small Talk", "To chat casually about unimportant, everyday topics.", "সাধারণ বিষয় নিয়ে হালকা কথাবার্তা বলা।"],
      ["Get Along With", "To have a friendly, comfortable relationship with someone.", "কারো সাথে বন্ধুত্বপূর্ণ সম্পর্কে থাকা।"],
      ["Crack a Joke", "To tell a joke, usually to make people laugh.", "রসিকতা করা বা মজার কথা বলা।"],
      ["Blow Off Steam", "To release built-up stress, energy, or anger.", "মানসিক চাপ বা রাগ কমানো।"],
      ["Fit In", "To feel comfortable and accepted within a group.", "কোনো দলে মানিয়ে নেওয়া বা গ্রহণযোগ্য হওয়া।"],
      ["Out of the Loop", "Not informed about what is currently happening.", "কোনো ঘটনার খবর না জানা।"],
    ],
  },
  Study: {
    diffCycle: ["Intermediate", "Beginner", "Advanced"],
    items: [
      ["Hit the Books", "To study hard and seriously.", "মন দিয়ে পড়াশোনা করা।"],
      ["Cram for an Exam", "To study very intensively right before a test.", "পরীক্ষার ঠিক আগে অনেক পড়া মুখস্থ করা।"],
      ["Pass with Flying Colors", "To succeed at something easily and impressively.", "দারুণভাবে ও সহজে সফল হওয়া।"],
      ["Learn by Heart", "To memorize something completely and perfectly.", "সম্পূর্ণভাবে মুখস্থ করা।"],
      ["Brainstorm Ideas", "To quickly think of many ideas, often as a group.", "দ্রুত অনেক ধারণা নিয়ে চিন্তা করা।"],
      ["Get an A for Effort", "To be recognized for trying hard, even without full success.", "সফল না হলেও চেষ্টার জন্য প্রশংসিত হওয়া।"],
      ["Draw a Blank", "To be unable to remember or think of anything.", "কিছু মনে করতে না পারা।"],
      ["Food for Thought", "Something that makes you think seriously about it.", "এমন কিছু যা গভীরভাবে ভাবতে বাধ্য করে।"],
      ["Know Something Inside Out", "To understand something completely and thoroughly.", "কোনো বিষয় সম্পূর্ণভাবে জানা।"],
      ["On the Right Track", "Making good progress toward achieving a goal.", "লক্ষ্যের দিকে সঠিকভাবে এগিয়ে যাওয়া।"],
      ["Ace an Exam", "To get an excellent, top score on a test.", "পরীক্ষায় খুব ভালো ফলাফল করা।"],
      ["Go Back to the Drawing Board", "To start planning something again from the beginning.", "নতুন করে পরিকল্পনা শুরু করা।"],
      ["Put Two and Two Together", "To understand something by combining small clues.", "বিভিন্ন তথ্য মিলিয়ে বুঝে ফেলা।"],
      ["Rack Your Brain", "To think very hard while trying to remember or solve something.", "কোনো বিষয় নিয়ে খুব চিন্তাভাবনা করা।"],
      ["Sharp as a Tack", "Very intelligent and quick-thinking.", "অত্যন্ত বুদ্ধিমান।"],
    ],
  },
  Emotions: {
    diffCycle: ["Beginner", "Intermediate"],
    items: [
      ["Over the Moon", "Extremely happy about something.", "অত্যন্ত খুশি হওয়া।"],
      ["Down in the Dumps", "Feeling sad or depressed.", "মন খারাপ থাকা।"],
      ["On Cloud Nine", "Feeling extremely happy and joyful.", "অত্যন্ত আনন্দিত থাকা।"],
      ["Butterflies in My Stomach", "A nervous, fluttery feeling before something important.", "গুরুত্বপূর্ণ কিছুর আগে নার্ভাস অনুভূতি হওয়া।"],
      ["Cry Your Eyes Out", "To cry very hard for a long time.", "খুব কাঁদা।"],
      ["Feel Like a Million Bucks", "To feel absolutely wonderful.", "দারুণ অনুভব করা।"],
      ["Green with Envy", "Very jealous of someone or something.", "প্রচণ্ড ঈর্ষান্বিত হওয়া।"],
      ["Have a Heart of Gold", "To be a very kind and generous person.", "অত্যন্ত দয়ালু হওয়া।"],
      ["Lose Your Cool", "To suddenly become angry or lose your temper.", "হঠাৎ রেগে যাওয়া।"],
      ["Scared Stiff", "Extremely frightened.", "প্রচণ্ড ভয় পাওয়া।"],
      ["Walking on Air", "Feeling extremely happy and light-hearted.", "অত্যন্ত আনন্দিত অনুভব করা।"],
      ["At the End of My Rope", "Having no more patience or strength left.", "ধৈর্যের একদম শেষ প্রান্তে থাকা।"],
      ["Break Down in Tears", "To suddenly start crying uncontrollably.", "হঠাৎ কান্নায় ভেঙে পড়া।"],
      ["Fired Up", "Feeling excited, energetic, and motivated.", "উৎসাহী ও অনুপ্রাণিত বোধ করা।"],
      ["Bottle Up Your Feelings", "To hide your emotions instead of expressing them.", "অনুভূতি প্রকাশ না করে চেপে রাখা।"],
    ],
  },
  "Native Expressions": {
    diffCycle: ["Advanced", "Intermediate"],
    items: [
      ["My Two Cents", "A humble way of giving your own personal opinion.", "কারো ব্যক্তিগত মতামত বিনীতভাবে প্রকাশ করা।"],
      ["Give Someone a Piece of My Mind", "To tell someone honestly and angrily what you think of them.", "কাউকে সরাসরি ও রাগের সাথে নিজের মতামত জানানো।"],
      ["Ballpark Figure", "An approximate number or rough estimate.", "আনুমানিক একটি সংখ্যা বা হিসাব।"],
      ["Down the Line", "At some point later in the future.", "ভবিষ্যতে পরবর্তী কোনো সময়ে।"],
      ["Get the Hang of It", "To learn how to do something after practicing.", "কোনো কাজ করার কৌশল আয়ত্ত করা।"],
      ["Not My Cup of Tea", "Something that you personally don't enjoy.", "এমন কিছু যা তোমার পছন্দ নয়।"],
      ["Give It a Shot", "To try doing something, even if you're unsure of success.", "কোনো কিছু চেষ্টা করে দেখা।"],
      ["Hang Tight", "To wait patiently for a short amount of time.", "অল্প সময় ধৈর্য ধরে অপেক্ষা করা।"],
      ["Throw in the Towel", "To give up on something completely.", "হাল ছেড়ে দেওয়া।"],
      ["Right Off the Bat", "Immediately, without any delay.", "সাথে সাথে, বিলম্ব ছাড়াই।"],
      ["Ring a Bell", "To sound familiar, reminding you of something.", "পরিচিত মনে হওয়া।"],
      ["Cut Someone Some Slack", "To not judge or criticize someone too harshly.", "কাউকে কড়াভাবে বিচার না করে কিছুটা ছাড় দেওয়া।"],
      ["In a Nutshell", "Explained simply and briefly, in a few words.", "সংক্ষেপে বলতে গেলে।"],
      ["Sleep on It", "To think about a decision overnight before deciding.", "সিদ্ধান্ত নেওয়ার আগে একরাত ভেবে দেখা।"],
      ["Take a Rain Check", "To politely postpone an invitation to a later time.", "কোনো আমন্ত্রণ পরে গ্রহণ করার প্রতিশ্রুতি দেওয়া।"],
    ],
  },
  "Phrasal Verbs": {
    diffCycle: ["Intermediate", "Beginner"],
    items: [
      ["Bring Up", "To mention a topic in a conversation.", "কোনো বিষয় কথোপকথনে উল্লেখ করা।"],
      ["Carry Out", "To perform, do, or complete a task.", "কোনো কাজ সম্পন্ন করা।"],
      ["Come Across", "To find or meet something by chance.", "হঠাৎ কিছু খুঁজে পাওয়া।"],
      ["Cut Down On", "To reduce the amount of something.", "কোনো কিছুর পরিমাণ কমানো।"],
      ["Figure Out", "To understand or solve something after thinking.", "কোনো কিছু বুঝে ফেলা বা সমাধান করা।"],
      ["Get Away With", "To do something wrong without being caught or punished.", "কোনো ভুল কাজ করেও শাস্তি এড়িয়ে যাওয়া।"],
      ["Give Up", "To stop trying to do something.", "চেষ্টা বন্ধ করে দেওয়া।"],
      ["Go Over", "To review or examine something carefully.", "ভালোভাবে পর্যালোচনা করা।"],
      ["Look Into", "To investigate or examine a matter.", "কোনো বিষয় খতিয়ে দেখা।"],
      ["Put Off", "To delay or postpone something.", "কোনো কাজ পিছিয়ে দেওয়া।"],
      ["Run Into", "To meet someone unexpectedly.", "অপ্রত্যাশিতভাবে কারো সাথে দেখা হওয়া।"],
      ["Set Up", "To arrange, prepare, or establish something.", "কোনো কিছু ব্যবস্থা বা প্রতিষ্ঠা করা।"],
      ["Take Over", "To assume control of something.", "কোনো কিছুর দায়িত্ব নিজের হাতে নেওয়া।"],
      ["Turn Down", "To reject or refuse an offer.", "কোনো প্রস্তাব প্রত্যাখ্যান করা।"],
      ["Work Out", "To exercise, or to develop and end successfully.", "ব্যায়াম করা, অথবা সফলভাবে সমাধান হওয়া।"],
      ["Break Down", "To stop functioning, or to become very upset emotionally.", "কাজ করা বন্ধ হয়ে যাওয়া, অথবা প্রচণ্ড মন খারাপ হওয়া।"],
      ["Bring About", "To cause something to happen.", "কোনো কিছু ঘটার কারণ হওয়া।"],
      ["Call Off", "To cancel a planned event.", "কোনো কিছু বাতিল করা।"],
      ["Check In", "To register your arrival at a hotel or airport.", "হোটেল বা বিমানবন্দরে নিবন্ধন করা।"],
      ["Check Out", "To leave a hotel after paying, or to look at something.", "হোটেল থেকে বিল মিটিয়ে চলে যাওয়া, বা কিছু দেখা।"],
      ["Deal With", "To manage, handle, or take action on a situation.", "কোনো পরিস্থিতি সামলানো।"],
      ["Drop By", "To visit someone briefly and casually.", "হঠাৎ করে কারো কাছে অল্প সময়ের জন্য যাওয়া।"],
      ["Fill Out", "To complete the information on a form.", "কোনো ফর্ম পূরণ করা।"],
      ["Get Over", "To recover emotionally from something difficult.", "কোনো কঠিন পরিস্থিতি থেকে সেরে ওঠা।"],
      ["Hang Out", "To spend relaxed, casual time with friends.", "বন্ধুদের সাথে আরামে সময় কাটানো।"],
      ["Hold On", "To wait for a short moment.", "একটু অপেক্ষা করা।"],
      ["Keep Up With", "To stay at the same pace as someone or something.", "কারো বা কোনো কিছুর সাথে তাল মিলিয়ে চলা।"],
      ["Point Out", "To indicate or mention something specific.", "কোনো নির্দিষ্ট বিষয় উল্লেখ করা বা দেখিয়ে দেওয়া।"],
      ["Show Up", "To arrive somewhere, sometimes unexpectedly.", "কোথাও উপস্থিত হওয়া।"],
      ["Sort Out", "To organize something or resolve a problem.", "কোনো সমস্যা সমাধান করা বা গুছিয়ে ফেলা।"],
    ],
  },
  Relationships: {
    diffCycle: ["Beginner", "Intermediate"],
    items: [
      ["Fall for Someone", "To start having strong romantic feelings for someone.", "কারো প্রতি প্রেমে পড়ে যাওয়া।"],
      ["Pop the Question", "To ask someone to marry you.", "বিয়ের প্রস্তাব দেওয়া।"],
      ["Tie the Knot", "To get married.", "বিয়ে করা।"],
      ["Make Up", "To resolve an argument and become friendly again.", "ঝগড়ার পর আবার মিটমাট করে নেওয়া।"],
      ["Break Up", "To end a romantic relationship.", "প্রেমের সম্পর্ক শেষ করা।"],
      ["Go Way Back", "To have known someone for a very long time.", "অনেক দিন ধরে কাউকে চেনা।"],
      ["Best Friends Forever", "Close friends who will remain friends for their whole lives.", "আজীবনের ঘনিষ্ঠ বন্ধু।"],
      ["On Good Terms", "Having a friendly relationship with someone.", "কারো সাথে বন্ধুত্বপূর্ণ সম্পর্কে থাকা।"],
      ["Patch Things Up", "To resolve a disagreement and repair a relationship.", "মনোমালিন্য মিটিয়ে ফেলা।"],
      ["See Someone", "To be in an early or casual romantic relationship with someone.", "কারো সাথে প্রেমের সম্পর্কে থাকা।"],
    ],
  },
  Money: {
    diffCycle: ["Intermediate", "Beginner"],
    items: [
      ["Break the Bank", "To cost far too much money.", "অতিরিক্ত ব্যয়বহুল হওয়া।"],
      ["Tighten Your Belt", "To start spending less money than before.", "খরচ কমিয়ে ফেলা।"],
      ["Money Doesn't Grow on Trees", "Money is limited and must be earned through hard work.", "টাকা সহজে আসে না, কষ্ট করে উপার্জন করতে হয়।"],
      ["Make Ends Meet", "To have just enough money to cover your basic needs.", "প্রয়োজনীয় খরচ চালানোর মতো যথেষ্ট আয় করা।"],
      ["Save for a Rainy Day", "To save money now for possible future emergencies.", "ভবিষ্যতের প্রয়োজনের জন্য টাকা সঞ্চয় করা।"],
      ["Live Beyond Your Means", "To spend more money than you actually earn.", "আয়ের চেয়ে বেশি খরচ করা।"],
      ["Nest Egg", "A sum of money saved for the future.", "ভবিষ্যতের জন্য জমানো টাকা।"],
      ["Cash Strapped", "Having very little money available.", "হাতে টাকা খুব কম থাকা।"],
      ["Foot the Bill", "To pay the cost of something.", "কোনো কিছুর খরচ বহন করা।"],
      ["In the Red", "Owing more money than you have; in debt.", "ঋণের মধ্যে থাকা।"],
    ],
  },
  Time: {
    diffCycle: ["Beginner", "Intermediate"],
    items: [
      ["Around the Clock", "All day and all night, without stopping.", "সারাদিন-রাত অবিরাম।"],
      ["In the Nick of Time", "Just before it becomes too late.", "একদম শেষ মুহূর্তে।"],
      ["Time Is Money", "Time is valuable, so it should not be wasted.", "সময় মূল্যবান, নষ্ট করা উচিত নয়।"],
      ["Once in a While", "Occasionally, but not often.", "মাঝে মাঝে।"],
      ["Ahead of Time", "Earlier than expected or planned.", "পরিকল্পনার চেয়ে আগে।"],
      ["Behind the Times", "Not aware of current, modern ideas or trends.", "আধুনিক ধ্যানধারণা সম্পর্কে অজ্ঞ থাকা।"],
      ["Race Against Time", "To try hard to finish something before a deadline.", "নির্দিষ্ট সময়ের আগে কাজ শেষ করার চেষ্টা করা।"],
      ["Take Your Time", "To do something without hurrying.", "তাড়াহুড়ো না করা।"],
      ["Time Will Tell", "The truth or result will become clear in the future.", "সময়ই সত্য প্রকাশ করবে।"],
      ["Buy Some Time", "To delay something in order to gain more time.", "বেশি সময় পাওয়ার জন্য কোনো কিছু বিলম্বিত করা।"],
    ],
  },
  "Success & Failure": {
    diffCycle: ["Intermediate", "Advanced"],
    items: [
      ["Make It Big", "To become very successful and well known.", "অনেক বড় সফলতা অর্জন করা।"],
      ["Rome Wasn't Built in a Day", "Great achievements take a long time to accomplish.", "বড় সাফল্য অর্জনে অনেক সময় লাগে।"],
      ["Learn from Your Mistakes", "To improve in the future by understanding your past errors.", "অতীতের ভুল থেকে শিক্ষা নিয়ে উন্নতি করা।"],
      ["Go Down in Flames", "To fail completely and very dramatically.", "সম্পূর্ণভাবে ও নাটকীয়ভাবে ব্যর্থ হওয়া।"],
      ["Climb the Ladder of Success", "To gradually achieve more and more success.", "ধীরে ধীরে সাফল্যের দিকে এগিয়ে যাওয়া।"],
      ["Hit Rock Bottom", "To reach the lowest, worst point in life or a situation.", "জীবনের সবচেয়ে খারাপ অবস্থায় পৌঁছানো।"],
      ["Turn the Tables", "To completely reverse a situation in your favor.", "পরিস্থিতি সম্পূর্ণভাবে নিজের অনুকূলে পরিবর্তন করা।"],
      ["Against All Odds", "Succeeding despite great difficulty or unlikely chances.", "অনেক প্রতিকূলতা সত্ত্বেও সফল হওয়া।"],
      ["Bounce Back", "To recover quickly after a failure or setback.", "ব্যর্থতার পর দ্রুত ঘুরে দাঁড়ানো।"],
      ["Beginner's Luck", "Unexpected success when trying something for the very first time.", "প্রথমবার চেষ্টাতেই অপ্রত্যাশিত সাফল্য পাওয়া।"],
    ],
  },
  Health: {
    diffCycle: ["Beginner", "Intermediate"],
    items: [
      ["Fit as a Fiddle", "In very good physical health.", "খুবই সুস্থ ও সবল থাকা।"],
      ["On the Mend", "Recovering and getting better after an illness.", "অসুস্থতা থেকে সুস্থ হয়ে ওঠা।"],
      ["Catch a Cold", "To become sick with a common cold.", "ঠান্ডা লেগে অসুস্থ হয়ে পড়া।"],
      ["Come Down with Something", "To start suffering from an illness.", "কোনো অসুখে আক্রান্ত হওয়া।"],
      ["Full of Beans", "Full of energy and enthusiasm.", "প্রচুর শক্তি ও উদ্যমে ভরপুর।"],
      ["Sick as a Dog", "Extremely ill.", "প্রচণ্ড অসুস্থ।"],
      ["Get Some Shut Eye", "To get some sleep.", "কিছুক্ষণ ঘুমানো।"],
      ["Feel Under Par", "To feel slightly unwell or not at your best.", "কিছুটা অসুস্থ বোধ করা।"],
      ["In Good Shape", "In good physical health and fitness.", "শারীরিকভাবে সুস্থ ও ফিট থাকা।"],
      ["Recharge Your Batteries", "To rest in order to regain energy.", "বিশ্রাম নিয়ে শক্তি ফিরে পাওয়া।"],
    ],
  },
  Food: {
    diffCycle: ["Beginner"],
    items: [
      ["Bring Home the Bacon", "To earn money to support your family.", "পরিবারের জন্য উপার্জন করা।"],
      ["Spice Things Up", "To make something more interesting or exciting.", "কোনো কিছু আরও আকর্ষণীয় করে তোলা।"],
      ["Have a Sweet Tooth", "To love eating sweet food very much.", "মিষ্টি খাবার খুব পছন্দ করা।"],
      ["Sell Like Hotcakes", "To sell very quickly and in large quantities.", "খুব দ্রুত এবং প্রচুর পরিমাণে বিক্রি হওয়া।"],
      ["Icing on the Cake", "An extra good thing added to an already good situation.", "ইতিমধ্যে ভালো কোনো কিছুর ওপর বাড়তি ভালো কিছু যোগ হওয়া।"],
    ],
  },
  Weather: {
    diffCycle: ["Beginner", "Intermediate"],
    items: [
      ["It's Raining Cats and Dogs", "Raining very heavily.", "প্রচণ্ড বৃষ্টি হওয়া।"],
      ["Come Rain or Shine", "Whatever the circumstances or weather might be.", "যে কোনো পরিস্থিতিতেই।"],
      ["Chase Rainbows", "To pursue something unrealistic or impossible.", "অবাস্তব কোনো কিছুর পেছনে ছোটা।"],
      ["Under a Cloud", "Suspected of having done something wrong.", "সন্দেহের মধ্যে থাকা।"],
      ["Weather the Storm", "To survive a very difficult period successfully.", "কঠিন সময় পার করে টিকে থাকা।"],
    ],
  },
  Technology: {
    diffCycle: ["Beginner", "Intermediate"],
    items: [
      ["Go Viral", "To become extremely popular online very quickly.", "অনলাইনে খুব দ্রুত ব্যাপকভাবে জনপ্রিয় হয়ে ওঠা।"],
      ["Tech Savvy", "Skilled and comfortable with using technology.", "প্রযুক্তি ব্যবহারে দক্ষ ও স্বচ্ছন্দ।"],
      ["Off the Grid", "Not connected to the internet or public utilities.", "ইন্টারনেট বা সাধারণ পরিষেবা থেকে সম্পূর্ণ বিচ্ছিন্ন।"],
      ["Glued to the Screen", "Spending a very long time looking at a screen.", "স্ক্রিনের দিকে অনেক সময় ধরে তাকিয়ে থাকা।"],
      ["Ghost Someone", "To suddenly stop replying to someone without any explanation.", "কোনো ব্যাখ্যা ছাড়াই হঠাৎ কারো সাথে যোগাযোগ বন্ধ করে দেওয়া।"],
    ],
  },
};

const overrides = {
  "a piece of cake": [
    { en: "This exam was a piece of cake.", bn: "এই পরীক্ষাটি খুবই সহজ ছিল।" },
    { en: "Don't worry about the interview, it will be a piece of cake for you.", bn: "ইন্টারভিউ নিয়ে চিন্তা করো না, এটা তোমার জন্য খুব সহজ হবে।" },
  ],
  "under the weather": [
    { en: "I'm feeling a bit under the weather today, so I might stay home.", bn: "আজ আমার শরীরটা একটু খারাপ লাগছে, তাই হয়তো বাসায় থাকব।" },
    { en: "She looked under the weather this morning, so we sent her home early.", bn: "আজ সকালে তাকে অসুস্থ লাগছিল, তাই আমরা তাকে তাড়াতাড়ি বাসায় পাঠিয়ে দিয়েছিলাম।" },
  ],
  "break the ice": [
    { en: "He told a funny joke to break the ice at the meeting.", bn: "মিটিংয়ে জড়তা কাটাতে সে একটা মজার কৌতুক বলল।" },
    { en: "A simple question can be a great way to break the ice with new people.", bn: "নতুন মানুষের সাথে জড়তা কাটানোর জন্য একটি সাধারণ প্রশ্নই যথেষ্ট হতে পারে।" },
  ],
  "hit the nail on the head": [
    { en: "You hit the nail on the head when you said the project failed due to poor planning.", bn: "তুমি একদম সঠিক কথাটি বলেছ যে দুর্বল পরিকল্পনার কারণেই প্রজেক্টটি ব্যর্থ হয়েছে।" },
    { en: "Her comment about the team's communication problem really hit the nail on the head.", bn: "টিমের যোগাযোগ সমস্যা নিয়ে তার মন্তব্যটি একদম সঠিক জায়গায় আঘাত করেছিল।" },
  ],
  "once in a blue moon": [
    { en: "We only meet once in a blue moon since he moved abroad.", bn: "সে বিদেশে চলে যাওয়ার পর থেকে আমাদের দেখা হয় কালেভদ্রে।" },
    { en: "I eat fast food once in a blue moon; I prefer home-cooked meals.", bn: "আমি ফাস্ট ফুড খুব কমই খাই; ঘরে রান্না করা খাবারই আমার পছন্দ।" },
  ],
  "cost an arm and a leg": [
    { en: "That new phone cost an arm and a leg.", bn: "নতুন ফোনটার দাম আকাশছোঁয়া ছিল।" },
    { en: "Renting an apartment in the city center can cost an arm and a leg.", bn: "শহরের কেন্দ্রে বাসা ভাড়া নেওয়া অনেক ব্যয়বহুল হতে পারে।" },
  ],
  "spill the beans": [
    { en: "Come on, spill the beans! What happened at the party?", bn: "চলো, গোপন কথা বলে ফেলো! পার্টিতে কী হয়েছিল?" },
    { en: "He accidentally spilled the beans about the surprise party.", bn: "সে অসাবধানতাবশত সারপ্রাইজ পার্টির কথা ফাঁস করে দিয়েছিল।" },
  ],
  "let the cat out of the bag": [
    { en: "She let the cat out of the bag about their engagement.", bn: "সে তাদের এনগেজমেন্টের কথা ফাঁস করে দিয়েছিল।" },
    { en: "Try not to let the cat out of the bag before the announcement.", bn: "ঘোষণা দেওয়ার আগে গোপন কথাটি প্রকাশ না করার চেষ্টা করো।" },
  ],
  "on the same page": [
    { en: "Let's make sure we're on the same page before the presentation.", bn: "উপস্থাপনার আগে আমরা যেন একই বোঝাপড়ায় থাকি তা নিশ্চিত করি।" },
    { en: "After the meeting, the whole team was finally on the same page.", bn: "মিটিংয়ের পর পুরো টিম অবশেষে একই মতামতে পৌঁছাল।" },
  ],
  "get cold feet": [
    { en: "He got cold feet right before his wedding speech.", bn: "বিয়ের বক্তৃতা দেওয়ার ঠিক আগে সে নার্ভাস হয়ে পড়েছিল।" },
    { en: "Don't get cold feet now; you've prepared so well for this.", bn: "এখন ভয় পেয়ো না; তুমি এর জন্য অনেক ভালোভাবে প্রস্তুতি নিয়েছ।" },
  ],
  "bite the bullet": [
    { en: "I decided to bite the bullet and finish the difficult project alone.", bn: "আমি সাহস করে কঠিন প্রজেক্টটি একাই শেষ করার সিদ্ধান্ত নিলাম।" },
    { en: "Sometimes you just have to bite the bullet and make the tough decision.", bn: "মাঝে মাঝে কঠিন সিদ্ধান্ত নিতেই হয়, সাহস করে এগিয়ে যেতে হয়।" },
  ],
  "call it a day": [
    { en: "We've worked hard enough; let's call it a day.", bn: "আমরা অনেক পরিশ্রম করেছি; আজকের মতো কাজ এখানেই শেষ করি।" },
    { en: "After finishing the report, the team decided to call it a day.", bn: "রিপোর্ট শেষ করার পর টিম আজকের কাজ শেষ করার সিদ্ধান্ত নিল।" },
  ],
  "speak of the devil": [
    { en: "Speak of the devil! We were just talking about you.", bn: "যার কথা বলছিলাম! আমরা এইমাত্র তোমার কথাই বলছিলাম।" },
    { en: "Speak of the devil, here comes our teacher now.", bn: "কথায় আছে না, এই তো আমাদের শিক্ষক চলে এসেছেন।" },
  ],
  "hang in there": [
    { en: "Hang in there, the exam results will be out soon.", bn: "ধৈর্য ধরো, পরীক্ষার ফলাফল শীঘ্রই আসবে।" },
    { en: "I know things are tough right now, but just hang in there.", bn: "জানি এখন পরিস্থিতি কঠিন, কিন্তু ধৈর্য ধরে থাকো।" },
  ],
  "better late than never": [
    { en: "He finally apologized after two years — better late than never.", bn: "দুই বছর পর অবশেষে সে ক্ষমা চাইল — দেরিতে হলেও ভালো, না করার চেয়ে।" },
    { en: "She started learning English at 40, but better late than never.", bn: "সে ৪০ বছর বয়সে ইংরেজি শেখা শুরু করেছিল, তবুও দেরিতে হলেও ভালো।" },
  ],
  "bring up": [{ en: "Please don't bring up that topic again.", bn: "দয়া করে ঐ বিষয়টি আবার তুলো না।" }],
  "carry out": [{ en: "The scientists carried out several experiments.", bn: "বিজ্ঞানীরা বেশ কয়েকটি পরীক্ষা সম্পন্ন করেছিলেন।" }],
  "come across": [{ en: "I came across an old photo while cleaning my room.", bn: "ঘর পরিষ্কার করার সময় আমি একটা পুরনো ছবি খুঁজে পেলাম।" }],
  "cut down on": [{ en: "I'm trying to cut down on sugar these days.", bn: "আজকাল আমি চিনি খাওয়া কমানোর চেষ্টা করছি।" }],
  "figure out": [{ en: "Can you figure out how this machine works?", bn: "তুমি কি বুঝতে পারবে এই মেশিনটা কীভাবে কাজ করে?" }],
  "give up": [{ en: "Never give up on your dreams.", bn: "কখনো তোমার স্বপ্নের প্রতি হাল ছেড়ো না।" }],
  "go over": [{ en: "Let's go over the report one more time before submitting.", bn: "জমা দেওয়ার আগে আরেকবার রিপোর্টটি পর্যালোচনা করি।" }],
  "look into": [{ en: "The manager promised to look into the complaint.", bn: "ম্যানেজার অভিযোগটি খতিয়ে দেখার প্রতিশ্রুতি দিয়েছেন।" }],
  "put off": [{ en: "We had to put off the meeting until next week.", bn: "আমাদের মিটিংটি পরের সপ্তাহ পর্যন্ত পিছিয়ে দিতে হয়েছিল।" }],
  "run into": [{ en: "I ran into my old friend at the mall yesterday.", bn: "গতকাল মলে আমার পুরনো বন্ধুর সাথে হঠাৎ দেখা হয়ে গেল।" }],
  "set up": [{ en: "They set up a new office in Dhaka.", bn: "তারা ঢাকায় একটি নতুন অফিস স্থাপন করেছে।" }],
  "take over": [{ en: "She will take over the project next month.", bn: "সে পরের মাস থেকে প্রজেক্টের দায়িত্ব নেবে।" }],
  "turn down": [{ en: "He turned down the job offer.", bn: "সে চাকরির প্রস্তাবটি প্রত্যাখ্যান করেছিল।" }],
  "work out": [{ en: "I hope everything works out well for you.", bn: "আশা করি তোমার সব কিছু ভালোভাবে সমাধান হবে।" }],
  "get away with": [{ en: "You won't get away with lying to me.", bn: "আমার কাছে মিথ্যা বলে তুমি পার পাবে না।" }],
};

const all = [];
let order = 0;

for (const [category, { diffCycle, items }] of Object.entries(buckets)) {
  items.forEach(([phrase, en, bn], idx) => {
    order += 1;
    const difficulty = diffCycle[idx % diffCycle.length];
    const tIdx = idx % teacherEN.length;
    const key = phrase.toLowerCase();
    const examples = genExamples(phrase, en, bn, overrides[key]);
    all.push({
      id: slugify(phrase),
      phrase,
      meaningEnglish: en,
      meaningBangla: bn,
      teacherExplanationEnglish: teacherEN[tIdx](phrase, en),
      teacherExplanationBangla: teacherBN[tIdx](phrase, bn),
      pronunciation: pron(phrase),
      examples,
      usage: usageByCategory[category],
      usageBangla: usageByCategoryBN[category],
      category,
      difficulty,
      commonMistakeEnglish: commonMistakeEN(phrase),
      commonMistakeBangla: commonMistakeBN(phrase),
      order,
      popularity: ((order * 37) % 100) + 1,
    });
  });
}

// attach related/similar phrases (2-3 from same category)
const byCategory = {};
for (const p of all) {
  byCategory[p.category] = byCategory[p.category] || [];
  byCategory[p.category].push(p);
}
for (const p of all) {
  const siblings = byCategory[p.category].filter((s) => s.id !== p.id);
  const related = [];
  const startIdx = p.order % siblings.length;
  for (let i = 0; i < Math.min(3, siblings.length); i++) {
    related.push(siblings[(startIdx + i) % siblings.length].phrase);
  }
  p.similarPhrases = related;
}

console.log(`Generated ${all.length} phrases`);

const header = `// AUTO-GENERATED FILE. Run \`node scripts/gen-phrases.mjs\` to regenerate.
export type Difficulty = "Beginner" | "Intermediate" | "Advanced";

export interface PhraseExample {
  en: string;
  bn: string;
}

export interface Phrase {
  id: string;
  phrase: string;
  meaningEnglish: string;
  meaningBangla: string;
  teacherExplanationEnglish: string;
  teacherExplanationBangla: string;
  pronunciation: string;
  examples: PhraseExample[];
  usage: string;
  usageBangla: string;
  category: string;
  difficulty: Difficulty;
  commonMistakeEnglish: string;
  commonMistakeBangla: string;
  similarPhrases: string[];
  order: number;
  popularity: number;
}

export const CATEGORIES = [
${Object.keys(buckets)
  .map((c) => `  "${c}",`)
  .join("\n")}
] as const;

export const PHRASES: Phrase[] = ${JSON.stringify(all, null, 2)};
`;

fs.writeFileSync("src/data/phrases.ts", header);
fs.writeFileSync("src/data/phrases.json", JSON.stringify(all, null, 2));
console.log("Wrote src/data/phrases.ts and src/data/phrases.json");
