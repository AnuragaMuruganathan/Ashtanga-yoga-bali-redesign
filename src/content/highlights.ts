// Short lines for the one-page site. Every line is taken from the original
// ashtangayogabali.com copy (trimmed, never rewritten into new claims).

export const hero = {
  facts: {
    experience: { big: "70 years", text: "combined experience in practicing and teaching these arts." },
    place: { big: "Pejeng", text: "15 minutes through the rice paddies and coconut palms from Ubud Market." },
    practice: { big: "Mysore", text: "A daily and year round traditional Mysore practice." },
  },
};

export const programDetails: Record<string, { points: string[]; note?: string }> = {
  "renew-restart": {
    points: ["3 weeks of daily Mysore classes", "Private yoga session and lifestyle & nutrition consult", "1 pranayama session"],
    note: "Space limited",
  },
  "teacher-intensive-course": {
    points: ["For a consistent daily Mysore practice of 6+ months", "Practice, theory, Ayurveda and teaching", "Certificate of completion"],
  },
  "ashtanga-pranayama-intensive": {
    points: ["Mysore 7:30–9:30 am, workshop 10:00–12:30", "Primary series, breath, bandha and pranayama", "All levels are welcome"],
  },
  "practice-intensive": {
    points: ["1, 2, 3 or 4 weeks (best value)", "Monday to Friday, 7:30–9:30 am", "All ages and levels welcome"],
  },
};

export const priceNote = "Price varies depending on length of time and how many sessions.";

export const teacherPoints = {
  prem: [
    "Began with Guruji, Sri K. Pattabhi Jois, in 1978",
    "Studied with Dr. Vasant Lad, 1983⁠–⁠1987",
    "Considered a “Doctor of Ayurveda” by Dr. Lad",
    "Tantra, meditation, pranayama and Pancha Karma",
  ],
  radha: [
    "Began in 1990 with Chuck Miller at Yoga Works",
    "First trip to Mysore in 1995",
    "Authorized to teach by Guruji in 2005",
    "Ayurvedic nutrition and cooking",
  ],
};

export const endorsement = {
  quote: "He is a lovely guy and a great teacher, and everyone would benefit from taking lessons with him.",
  name: "Chris Martin",
  role: "Lead Singer of Coldplay",
};

export const shala = {
  text: "Tucked away at the top of the picturesque Pejeng Village, on the Island of the Gods, Bali. We found the land and built the space. Now we invite students into our home studio in the jungle.",
  method:
    "We teach the traditional “Mysore style” method, as we learned it from our Guru, Sri K. Pattabhi Jois. It is one of the only styles of Yoga asana practice that honors each individual.",
  facts: [
    { big: "7:30 am", text: "Daily practice, Monday to Friday, 7:30 to 9:30 am." },
    { big: "35", text: "Students at most, with plenty of room to move and breathe." },
    { big: "Coconut", text: "After practice, a refreshing coconut from Eddie, a local Balinese friend." },
  ],
  studies: ["Ayurveda", "Pranayama", "Meditation"],
};

/** Short testimonials (complete, as published on the original Testimonials page). */
export const shortVoices = [
  { quote: "One of my favourite places on the planet, that says it all.", name: "Avi Basuki" },
  { quote: "Wonderful new yogashala, with still the most attentive, lovely and great teacher you can wish for. I got exactly what I needed and a good laugh every day!", name: "Julie Louwman" },
  { quote: "Prem and Radha. Enough said.", name: "Eagle Yoga" },
];

/** Excerpts of Google reviews shown on the original home page. */
export const reviewExcerpts = [
  {
    // The reviewer signed with initials only, so the quote is credited to Google reviews.
    name: "",
    excerpt:
      "This is not a Yoga studio where classes run back to back and everything blends into one. There is a different rhythm here — slower, grounded, and somehow very honest in the way Ashtanga is held.",
  },
  {
    name: "Laura Morris",
    excerpt:
      "In the middle of the jungle, a mere twenty minutes from central Ubud, the yoga shala emanates peace, calm, and a safe space for meditation, reflection, and yoga asana.",
  },
  {
    name: "Cristine",
    excerpt: "My approach to practice has changed for the better. No pain. Sustainable.",
  },
];

export const bookQuote = {
  quote: "Prem has poured his heart into the pages of his book. Dive in and enjoy the ride of his life!",
  name: "David Swenson",
  role: "Author of Ashtanga Yoga Practice Manual",
};

export const listen = {
  youtube: "https://www.youtube.com/ashtangayogabali1",
  spotify: "https://open.spotify.com/episode/6TByeT0jjeEs5137ntri4N",
};

export const faqShort = [
  {
    q: "How many students are in the room?",
    a: "Maximum is 35 students and in most cases there are less than this. There is plenty of room to move and breathe.",
  },
  {
    q: "What is a Mysore style self-practice?",
    a: "A method using honest observation of your own personal samskaras (past patterns) within your body/mind as you move through the brilliantly designed sequence of postures, with guided suggestions and adjustments from your teachers.",
  },
  {
    q: "What is the experience of the teachers?",
    a: "Prem began practicing in 1978 and Radha in 1990. Both studied with Guruji personally for many years: 70 years of combined experience.",
  },
  {
    q: "I have an injury, can I still join the classes?",
    a: "Yes, of course! We focus on quality, not how many poses you can race through. The Primary Series of Ashtanga is set up to heal the body and mind if used properly.",
  },
  {
    q: "How would you define your way of teaching?",
    a: "Yoga asanas were never taught as a “one size fits all” approach. We meet you where you are at in the moment, whether you are a beginner or “advanced” practitioner.",
  },
];

export const travel = {
  title: "AYB Travel Services",
  lead: "Run by Eddie Nyoman and his Uncle Sana: airport transfers, the shuttle to the shala, accommodation help, motorbike rental and Bali tours.",
  points: ["Shuttle from Ubud to the shala, about $3.00 per round trip", "Most students stay in Ubud, with accommodation for all budgets"],
  whatsapp: { label: "WhatsApp Eddie", href: "https://api.whatsapp.com/send?phone=628124677091" },
  bali: ["Rice field walks", "Balinese dance", "Monkey Forest", "Temples", "Hot springs & waterfalls", "Beach, 45 minutes away"],
};

export const applyNotes = [
  "We recommend a three-week minimum stay; three weeks is the very minimum for students new to the method.",
  "Costs depend on length of stay, dates, competency and services.",
  "Your space is held once your application is approved and the deposit is paid.",
  "Replies may take up to 7 days. Please check your spam folder.",
];

export const consultationsShort = [
  { title: "Ayurvedic Consultation", text: "Determining your constitution, with advice on lifestyle practices to enhance your health." },
  { title: "Pranayama and Meditation", text: "What and how to actually do Pranayama and or Meditation for you." },
  { title: "Private Ashtanga Yoga Asana", text: "Insights into what you can do to improve your personal practice." },
];

/** Opening sentence of Peter Boydell's testimonial from the original Our Shala page. */
export const shalaVoice = {
  excerpt: "Broken sunlight filters through the leafy gaps in the jungle onto my morning Mysore practice…",
  name: "Peter Boydell",
};
