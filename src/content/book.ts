import { images } from "./images";
import type { Photo } from "./teachers";

export const book = {
  title: "The Only Way Out is In",
  subtitle:
    "A modern day Yogi’s commentary on the synergy of Ashtanga Yoga, Ayurveda and Tantra by Anthony “Prem” Carlisi.",
  metaDescription:
    "The Only Way Out is In is a modern day Yogi’s commentary on the synergy of Ashtanga Yoga, Ayurveda and Tantra by Anthony “Prem” Carlisi.",
  cover: { image: images.bookCover, alt: "The Only Way Out is In, book cover" } satisfies Photo,
  /** Short description used on the home page (original copy). */
  homeSummary:
    "This book is a spiritual memoir on the life and explorations of Anthony “Prem” Carlisi, as well as a source of practical, applicable information about the practices of Ashtanga Yoga, Ayurveda and Tantra.",
  inside: [
    "This book is a spiritual memoir on the life and explorations of Anthony “Prem” Carlisi, as well as a source of practical, applicable information about the practices of Ashtanga Yoga, Ayurveda and Tantra. The synergy of these three sciences are what Prem believes to be the key to living a healthy, rooted and ecstatic life!",
    "The book is written in a down to earth way so that anyone can pick it up and enjoy it! He writes with an openness about the ups and downs of his experiences along the yogic path. Prem shares his wisdom, in a light, funny and simple manner, making these esoteric topics approachable for yogis and householders. It is a candid inner look, spoken from the heart of a devoted, 30 year yoga practitioner.",
  ],
  audiobook: {
    image: images.audiobook,
    alt: "The Only Way Out is In, audiobook",
    href: "https://www.amazon.com/Only-Way-Out-Commentary-Ayurveda/dp/B0BVRVXPL3/",
  },
  editions: [
    { store: "Amazon US", format: "Paperback", price: "$19.95", href: "https://amzn.to/1SUEUwX" },
    { store: "Amazon US", format: "Kindle Edition", price: "$12.44", href: "https://amzn.to/1SUFfQ5" },
    { store: "Amazon UK", format: "Paperback", price: "£11.84", href: "https://amzn.to/1J3Jtzh" },
    { store: "Amazon UK", format: "Kindle Edition", price: "£6.33", href: "https://amzn.to/1NWr8p7" },
  ],
  author: {
    photo: { image: images.premVisa, alt: "Anthony Prem Carlisi" } satisfies Photo,
    bio: [
      "In 1978 I began my journey into the Ashtanga Yoga world. I was blessed with the rare opportunity to be with “Guruji” (Pattabhi Jois) in the most intimate settings from the very beginning.",
      "Over the decades I remained connected to him by going to India on annual pilgrimage or meeting with him when he came to America to visit all of his devoted students until the moment he passed away in 2009.",
      "The day I found out of his passing, a profound energy in me was ignited to share his teachings in the most authentic way possible. This marked a pivotal time in my life allowing a wealth of wisdom to pour forward into the Ashtanga community.",
    ],
  },
  reviews: [
    {
      name: "John Scott BA",
      role: "Author of Ashtanga Yoga: The Essential Step-by-Step Guide to Dynamic Yoga",
      quote:
        "In his very candid style of writing, Prem shares much of his personal life enquiry and, in the process, lifts the lid on Ashtanga Yoga, Ayurveda and Tantra. The Only Way Out Is In is a personal account with a fresh new perspective demystifying the science and philosophy of life. I highly recommend this book to anyone who wishes to be spiritually uplifted.",
    },
    {
      name: "David Frawley",
      role: "Author of Yoga & Ayurveda, Yoga & the Sacred Fire",
      quote:
        "A fascinating story showing how Ayurveda, Yoga and Tantra blended together can change our lives and bring a deeper energy into all that we do. Prem takes the reader on a many-sided journey of self-discovery through his own personal quest for inner transformation.",
    },
    {
      name: "Dean Ornish",
      role: "M.D. Founder and President, Preventive Medicine Research Institute; author of Dr. Dean Ornish’s Program for Reversing Heart Disease and Love & Survival",
      quote:
        "Anthony ‘Prem’ Carlisi demonstrates very clearly and, in a down-to-earth way, how using these three systems may improve your health, lifestyle and overall sense of well-being. A wonderful book for anyone interested in Ashtanga Yoga, Ayurveda, and Tantra.",
    },
    {
      name: "Penny Slinger",
      role: "Co-author of Sexual Secrets: The Alchemy of Ecstasy",
      quote:
        "Anthony ‘Prem’ Carlisi… writes with ease on how to be ‘in the world but not of it.’ How to live a fully engaged life, based on the integration of spiritual and material principles, is the question for the seekers of our times. This is the very issue this book addresses as it sheds light on the ancient teachings, and the powerful potential they can have for us now.",
    },
    {
      name: "Vasant Lad BAMS, MASc",
      role: "World Renown Ayurvedic Master",
      quote:
        "Anthony ‘Prem’ Carlisi brings together the integral, timeless healing wisdom of Ayurveda, Yoga and Tantra as healing modalities for mankind. His depth of study and practice makes him a pioneer in these fields.",
    },
    {
      name: "Tim Miller",
      role: "Senior Teacher of the Ashtanga Yoga Tradition",
      quote:
        "Prem and I were roommates as yoga neophytes and have been close friends for 30 years. Even so, I am hearing some of his stories for the first time. He takes us on a veritable rollercoaster ride of his life, warts and all, in which he shares his journey generously, candidly, humorously, and, at times, profoundly. Happily, he has learned a lot on the way, things we can all benefit from, and he shares his insights in a manner that is always firmly grounded in his own unique experience.",
    },
    {
      name: "Nancy Gilgoff",
      role: "Senior Ashtanga Yoga Teacher ’73",
      quote:
        "In the 30 years I’ve known Prem he has been a shining example of the benefits of leading a yogic life. I’m so happy he has decided to share his experiences of ashtanga yoga and his knowledge of ayurveda and tantra to the world.",
    },
    {
      name: "David Swenson",
      role: "Author of Ashtanga Yoga Practice Manual",
      quote: "Prem has poured his heart into the pages of his book. Dive in and enjoy the ride of his life!",
    },
    {
      name: "Olaf Kalfas",
      role: "Advanced Ashtanga Yoga Practitioner",
      quote:
        "A light, easy and enjoyable read… Read this book if you’re looking for a fun, real world take on the ups and downs of living the yogic lifestyle.",
    },
    {
      name: "Lino Miele",
      role: "European Ashtanga Maestro",
      quote:
        "‘The Only Way Out is In’ by Anthony ‘Prem’ Carlisi is a welcome addition to our Ashtanga World family. His weaving of Ashtanga Yoga with Ayurveda and Tantra is, bravo!",
    },
  ],
};
