import type { StaticImageData } from "next/image";
import { images } from "./images";

export type ProgramSection = {
  /** Only headings that exist on the original page. */
  heading?: string;
  /** Paragraphs; inline links use [label](href). */
  body?: string[];
  list?: string[];
};

export type Program = {
  slug: string;
  href: string;
  title: string;
  /** Short name used in navigation, indexes and the application form. */
  name: string;
  /** One-line label for tight places (the season calendar). */
  short?: string;
  dates?: string;
  /** ISO dates for the season calendar (inclusive). Omitted for ongoing programs. */
  start?: string;
  end?: string;
  summary: string;
  metaDescription: string;
  image: StaticImageData;
  imageAlt: string;
  /** Flyer-style artwork is shown whole instead of cropped. */
  imageFit?: "cover" | "contain";
  intro: string[];
  includes?: { heading?: string; items: string[]; note?: string };
  sections?: ProgramSection[];
  showTeachers?: boolean;
  showShala?: boolean;
  testimonials?: { name: string; text: string[] }[];
  signup: { heading: string; text: string; cta: string; note?: string };
  /** Listed in the Programs menu and on the home page index. */
  current: boolean;
};

const standardSignup = {
  heading: "Sign up",
  text: "Please fill in our application form with your dates, details, and queries. One of our warm and friendly team will get straight back to you.",
  cta: "Application Form",
  note: "*Price varies depending on length of time and how many sessions. Please advise us your needs on the application above.",
};

export const programs: Program[] = [
  {
    slug: "renew-restart",
    href: "/renew-restart/",
    title: "Renew and Restart Program",
    name: "Renew and Restart Program",
    short: "Renew & Restart",
    dates: "Sep 1 – Oct 31, 2026",
    start: "2026-09-01",
    end: "2026-10-31",
    summary: "Perfect for students struggling with maintaining a daily practice, or, restarting a practice you lost.",
    metaDescription:
      "Renew and Restart Program at Ashtanga Yoga Bali Research Center: 3 weeks of daily Mysore classes with private yoga, lifestyle and pranayama sessions.",
    image: images.renewRestart,
    imageAlt: "Renew & Restart Program",
    imageFit: "contain",
    intro: [
      "Perfect for students struggling with maintaining a daily practice, or, restarting a practice you lost.",
      "How to hone it according to your individual needs; and your lifestyle.",
    ],
    includes: {
      heading: "Includes",
      items: [
        "3 weeks of daily mysore classes",
        "1 private one on one yoga session",
        "1 Private lifestyle and nutrition consult",
        "1 pranayama session",
      ],
      note: "As it involves private sessions, space is limited ❤️",
    },
    signup: standardSignup,
    current: true,
  },
  {
    slug: "teacher-intensive-course",
    href: "/teacher-intensive-course/",
    title: "The Art of Daily Practice and Healthy Lifestyle",
    name: "Teacher Intensive",
    dates: "Nov 16–27, 2026",
    start: "2026-11-16",
    end: "2026-11-27",
    summary: "A 2 week Ashtanga Yoga Teacher Immersion; with Ayurveda Lifestyle Modules.",
    metaDescription:
      "Join us on Ashtanga Yoga Teacher Intensive Course in Bali. Understanding the fundamental principles of Ashtanga Yoga Mysore style practice.",
    image: images.group2026,
    imageAlt: "Prem and Radha with students in the AYBRC shala, 2026",
    intro: ["A 2 week Ashtanga Yoga Teacher Immersion; with Ayurveda Lifestyle Modules."],
    sections: [
      {
        heading: "What you’ll learn",
        body: [
          "This training is designed for Ashtanga Vinyasa ‘Mysore Style’ practitioners with a consistent Mysore practice (not led practice) of at least 6 months who are ready to deepen their practice and step into the role of the teacher.",
          "If you complete the course, you will receive a certificate of completion from the Ashtanga Yoga Bali Research Center.",
          "Note: this program is a prerequisite to the mentoring / apprenticeship teacher immersion. Please see our requirements below for more information.",
        ],
      },
      {
        heading: "Daily Practice",
        body: [
          "During this training, you will learn the fundamental principles of the Ashtanga Yoga Mysore style while immersing yourself in daily practice.",
          "Concepts we review are Breath, Bandha, Dristi, Energetic Alignment and Adjustments.",
        ],
      },
      {
        heading: "Theory",
        body: [
          "Supplementary classes will cover philosophy, pranayama, meditation, and mantra work. These classes will be geared towards using these techniques in a daily, practical way.",
        ],
      },
      {
        heading: "Ayurvedic Lifestyle Education",
        body: [
          "Together, we will explore personal lifestyle practices and Ayurvedic principles.",
          "You will learn how to use diet, nutrition, cooking, cleansing, and other lifestyle practices to support your yoga practice. There will be a cooking session with Radha on how to prepare and cook using Ayurvedic principles.",
        ],
      },
      {
        heading: "Teaching Education",
        body: [
          "We will focus on the practical use of the foundational principles and experience these methods, rather than memorizing text and information.",
          "You will learn how to communicate information for adjusting and teaching purposes. Prem and Radha will provide you with coaching and feedback.",
        ],
      },
      {
        heading: "A Message to Our Prospective Students",
        body: [
          "This training is much more than just Asanas (postures). The main emphasis of this training is to show you how to fully integrate these practices into everything you do.",
          "We encourage those who have experienced the above to apply to this program. Those who have not experienced the above are encouraged to join our [Practice Intensive Training](/practice-intensive/).",
        ],
      },
      {
        heading: "Requirements",
        body: [
          "We are only accepting dedicated Ashtanga Vinyasa Yoga ‘Mysore style’ practitioners. It is expected you have an established and consistent daily Mysore practice of 6 months, not led classes.",
          "If this is your practice, please carefully read the following items:",
        ],
        list: [
          "If you are a first-time student with us, we ask for a personal reference in an email from your primary teacher if you have one. If you do not have a personal reference, we will request a Skype interview to get to know you and your practice better.",
          "Additionally, if you are a first-time student with us, we will ask that you arrive at least one week prior to the course, preferably more. In this way, we can work with you in the Mysore room and get to know your practice prior to the beginning of the 2-Week Teacher and Lifestyle Training.",
          "This course is about building your wisdom and experience, rather than gathering more information. Teaching requires much more than a 2-week course, but rather years of consistent, solid practice and dedication with a qualified teacher.",
          "This program is a prerequisite to the mentoring/apprenticeship teacher immersion.",
          "Once the 2-week program is completed, if Prem and Radha feel you are ready from watching your daily practice and ability to absorb material for teaching, you will be invited to assist in future “Mysore” classes with them, receiving personal guidance and hands-on experience with adjusting students.",
        ],
      },
      {
        body: ["This is the only way they feel is most appropriate for learning to be a teacher of the Ashtanga Mysore method."],
      },
    ],
    showTeachers: true,
    showShala: true,
    signup: {
      heading: "Begin Your Journey Toward Becoming a Teacher Today",
      text: "Please fill in our application form with your dates, details, and queries. One of our warm and friendly team will get straight back to you.",
      cta: "Apply Now",
    },
    current: true,
  },
  {
    slug: "ashtanga-pranayama-intensive",
    href: "/ashtanga-pranayama-intensive/",
    title: "5 Days Ashtanga and Pranayama Short Intensive",
    name: "5 Days Ashtanga and Pranayama Short Intensive",
    short: "5 Days Ashtanga & Pranayama",
    dates: "Jan 4–8, 2027",
    start: "2027-01-04",
    end: "2027-01-08",
    summary: "Start the New Year right with this 5 day immersion to jumpstart your daily self practice!",
    metaDescription:
      "5 Days Ashtanga and Pranayama Short Intensive at AYBRC, Jan 4–8, 2027: daily Mysore practice followed by workshops on primary series, breath, bandha and pranayama.",
    image: images.pranayamaIntensive,
    imageAlt: "Students of the Ashtanga Pranayama Intensive with Prem and Radha",
    intro: ["Start the New Year right with this 5 day immersion to jumpstart your daily self practice!"],
    includes: {
      items: [
        "All levels are welcome to join 5 days of mysore practice from 7:30 to 9:30 am followed by a workshop from 10:00 – 12:30",
        "The 5 days will go in-depth about primary series, breath and bandha, as well as foundational work for developing a pranayama practice.",
        "It includes an additional week of mysore either the week before or the week after the intensive.",
      ],
    },
    signup: standardSignup,
    current: true,
  },
  {
    slug: "practice-intensive",
    href: "/practice-intensive/",
    title: "Self Practice Intensive",
    name: "Practice Intensive",
    dates: "1, 2, 3 or 4 weeks",
    summary: "Sign up for 1, 2, 3 or 4 weeks (best value) Practice Intensive Training.",
    metaDescription:
      "Practice Intensive Training at Ashtanga Yoga Bali Research Center: traditional Mysore Ashtanga Yoga with one-on-one guidance from Prem and Radha, for 1 to 4 weeks.",
    image: images.practiceStudent,
    imageAlt: "Ashtanga Yoga student practicing in the AYBRC shala",
    intro: ["Sign up for 1, 2, 3 or 4 weeks (best value) Practice Intensive Training."],
    sections: [
      {
        heading: "About this course",
        body: [
          "Whether your goal is to begin and develop a self-practice or deepen your current practice, this training will guide you further into your fullest potential.",
          "Within the Practice Intensive Training, we teach Mysore Ashtanga Yoga. Mysore is the traditional way to experience Ashtanga Yoga. At Ashtanga Yoga Bali Research Center, we teach each student, from beginner to advanced, an individualized practice with love and compassion based on each individual’s body and mind.",
          "Students of all levels are taught together, at their own pace, with one-on-one guidance. All ages and experience levels are welcome.",
        ],
      },
      {
        heading: "What can you expect to experience",
        body: [
          "During these four weeks, you will establish yourself in daily practice and technique for the principle postures of the Ashtanga Yoga Primary Series. For more experienced practitioners, we will help further your Intermediate Series or Advanced Series practice.",
          "You will learn at your own pace in a group setting that offers one-on-one guidance and proper technique adjustments from your teachers, [Prem](/about-us/prem/) and [Radha](/about-us/radha/).",
          "Prem and Radha offer 70+ years of combined experience practicing and teaching these arts. They are trained and authorized to teach by Sri. K. Pattabhi Jois, founder of Ashtanga Yoga.",
          "AYBRC’s focus is providing information to educate each individual on how to live an optimal, healthy, and well-balanced life. Subjects covered during weekly discussions include Ayurveda (lifestyle information that helps us understand how to balance body, mind and consciousness), pranayama (breathing techniques), and meditation (stilling of the mind).",
          "Daily Practice will be held at the Yoga Shala from Monday to Friday at 7:30 AM to 9:30 AM.",
        ],
      },
      {
        heading: "Ayurvedic Education",
        body: [
          "Ayurveda offers a chance for students to learn about their individual Ayurvedic constitution (Dosha) and the basics of Ayurveda to connect back to nature and identify a path of healing and balance for the body, mind and consciousness.",
          "Ashtanga Yoga Bali Research Center offers one-on-one Ayurvedic consultations to determine what your constitution is and advice on lifestyle practices to enhance your health in areas such as energy, immune system, digestion, and more.",
          "Learn more about [Ayurvedic Consultations](/ashtanga-private-consultations/). For additional Ayurvedic offerings or for more information, please [contact Radha](/contact/).",
        ],
      },
    ],
    showTeachers: true,
    showShala: true,
    testimonials: [
      {
        name: "Lana",
        text: [
          "After practicing with Prem & Radha at the AYBRC for nearly 2 years now, it’s not so easy to describe my experience. Just because words like amazing, wonderful, excellent etc.- don’t cover it. It is truly one of a kind.",
          "I found my yoga home here, a place that I miss when I’m away, a place that I always want to go back to.",
          "I’ve been trying different styles of yoga for over 10 years all over the world, and have been blessed with some amazing teachers. But the degree of attention, care, love, professionalism, knowledge, wisdom and integrity that Prem & Radha have to offer is on a different level.",
          "With Prem and Radha you will learn all aspects of the Ashtanga yoga method, get acquainted with pranayama, meditation, Ayurveda and explore many different ways in which you can uplevel your life, make it more vibrant, healthy and harmonious. Come practice with us!",
        ],
      },
      {
        name: "John",
        text: [
          "Before deciding I wanted to experience my practice with Prem & Radha, I wanted to get to know how they taught the practice. As Ashtanga is a very dynamic type of yoga and tradition tells us that if taught a certain way it can cause harm physically and mentally. I was looking for a more gentle holistic approach.",
          "After talking with Radha and getting to know her, she and Prem were all about this and more. They really are advocates for a more loving way and understanding the individuals needs.",
          "After a week with them at their incredible Shala in the jungle near Ubud, Radha and Prem’s words are more than just words, it’s real and their teachings are impactful beyond my expectations.",
        ],
      },
      {
        name: "Amanda",
        text: [
          "Practicing with Radha and Prem at AYBRC isn’t just learning asana. It’s so much more than that. They’ve extended their beautiful yoga Shala as a home for all of their students. As I am so far from my roots in the U.S., it feels like I’ve found another home — one that encourages growth, spiritual exploration, and persistence.",
          "My time at AYBRC has shaped me in an invaluable way. I can’t imagine my life without the Ashtanga practice because of Radha and Prem. Their guidance makes you feel acknowledged. They take you through the practice in a way that honors your body and energy. And they share the totality of their life experiences with you, in a way that leaves you a little more seen and enlightened.",
          "I came into the Ashtanga practice with no prior experience and somehow, just in a few weeks, it’s become the center focus of my life. There’s so many things to say about AYBRC, but if there’s one that stands out most, it’s that it’s absolutely transformative.",
          "Take that leap and join our practice!",
        ],
      },
    ],
    signup: standardSignup,
    current: true,
  },
  {
    slug: "special-program",
    href: "/special-program/",
    title: "Special Summer Practice Program",
    name: "Special Summer Practice Program",
    dates: "May 27 – Aug 28, 2026",
    start: "2026-05-27",
    end: "2026-08-28",
    summary: "A daily self practice Ashtanga (mysore style) program in small groups.",
    metaDescription:
      "Special Summer Practice Program at Ashtanga Yoga Bali Research Center: daily Mysore style self practice in small groups, all levels, 1 week minimum.",
    image: images.summerProgram,
    imageAlt: "Special Summer Practice Program",
    imageFit: "contain",
    intro: ["Welcome to the Special Summer Practice Program, daily self practice Ashtanga (mysore style) classes."],
    includes: {
      items: ["Small groups", "All levels, no pre-requirements", "1 week minimum commitment"],
    },
    signup: standardSignup,
    current: false,
  },
  {
    slug: "ashtanga-yoga-workshop-beijing",
    href: "/ashtanga-yoga-workshop-beijing/",
    title: "Ashtanga Yoga Workshop in Beijing",
    name: "Ashtanga Yoga Workshop in Beijing",
    dates: "May 29–31, 2026",
    start: "2026-05-29",
    end: "2026-05-31",
    summary: "A special three-day Ashtanga Yoga workshop in Beijing with Prem & Radha.",
    metaDescription:
      "A three-day Ashtanga Yoga workshop in Beijing with Prem & Radha, May 29–31, 2026: daily Mysore-style practice and thematic sessions.",
    image: images.beijingWorkshop,
    imageAlt: "Prem and Radha, Ashtanga Yoga Workshop in Beijing",
    imageFit: "contain",
    intro: [
      "Dear Students, 亲爱的同学们：",
      "We are delighted to invite you to a special three-day Ashtanga Yoga workshop in Beijing led by the internationally respected teachers Prem & Radha, who have nearly five decades of combined teaching and practice experience in the traditional Ashtanga lineage. The workshop will take place from May 29 to May 31, 2026, featuring daily Mysore-style morning practice and in-depth thematic sessions exploring breath, bandhas, energy flow, posture fundamentals, and Ayurvedic lifestyle wisdom.",
      "我们诚挚邀请您参加由国际知名的阿斯汤伽资深教师 Prem 与 Radha 主讲的三天特别工作坊。他们拥有近五十年的合计练习与教学经验，并以清晰、稳重且深具洞见的教学闻名。本次工作坊将于 2026 年 5 月 29 日至 31 日在北京举行，每天包含晨间的迈索尔练习，以及深入的主题课程，涵盖呼吸、束锁、能量流动、体式基础与阿育吠陀生活方式等内容。",
    ],
    includes: {
      heading: "Workshop Schedule 工作坊日程",
      items: [
        "Dates 时间: May 29–31, 2026",
        "Location 地点: Liangmaqiao, Chaoyang District, Beijing 北京朝阳区亮马桥",
        "7:30–9:30 Mysore-style Ashtanga 阿斯汤伽迈索尔练习",
        "10:00–13:00 Workshop sessions 工作坊课程",
      ],
    },
    sections: [
      {
        body: [
          "Early-bird pricing is available, including a special pre–Chinese New Year rate until February 28 (2666 RMB) and a standard early-bird rate from March 1–31 (2888 RMB). From April: 3388 RMB.",
          "工作坊提供早鸟优惠：2 月 28 日前享受年前特别早鸟价 2666元，3 月 1–31 日为早鸟价 2888元。四月原价：3388元",
        ],
      },
      {
        body: [
          "This will be a rare opportunity to study directly with two masters who integrate traditional Ashtanga methods with Ayurveda and meditation, guiding practitioners toward deeper awareness and sustainable practice.",
          "这是一次向两位将阿斯汤伽、阿育吠陀与冥想融合于教学的老师们直接学习的难得机会，帮助您深入探索更觉知、更可持续的练习之路。",
          "We warmly welcome your participation. 期待您的加入！",
        ],
      },
    ],
    signup: {
      heading: "Sign up",
      text: "To register or learn more, please feel free to contact us. 如需报名或了解更多信息，欢迎随时联系我们。 +86 18101228231. Warm regards, 此致敬礼， Prem & Radha",
      cta: "Contact us",
    },
    current: false,
  },
];

export const currentPrograms = programs.filter((p) => p.current);

export const getProgram = (slug: string) => {
  const program = programs.find((p) => p.slug === slug);
  if (!program) throw new Error(`Unknown program: ${slug}`);
  return program;
};

/** Private consultations have their own page layout (three offerings). */
export const consultations = {
  title: "Private Consultation",
  intro: [
    "This private consultation can be in person one-on-one or online.",
    "If you want private instruction on any topic below, please choose subject and we will get back to you about setting-up appointment.",
  ],
  offerings: [
    {
      title: "Ayurvedic Consultation",
      text: "Help with determining what your constitution is and advise on lifestyle practices to enhance your health (energy/immune system/digestion etc…)",
    },
    {
      title: "Pranayama and Meditation",
      text: "Instruction on what is best personal practice. What and how to actually do Pranayama and or Meditation for you.",
    },
    {
      title: "Private Ashtanga Yoga Asana",
      text: "Help either in person or Online with aspects of your personal Ashtanga practice. Insights into what you can do to improve your personal practice.",
    },
  ],
  signup: standardSignup,
};
