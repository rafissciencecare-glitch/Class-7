import poster7Img from "@/assets/class-7-poster.webp";
import ad7ThumbImg from "@/assets/class-7-ad-thumb.webp";

export type CourseFeature = {
  titleBn: string;
  descBn: string;
};

export type BatchConfig = {
  id: string;
  hash: string;
  bnClass: string;
  labelEn: string;
  subjectEn: string;
  subjectBn: string;
  titleEn: string;
  classLineEn: string;
  modeBn: string;
  versionEn: string;
  statusBn: string;
  taglineBn: string;
  heroBodyBn: string;
  featuresTitleBn: string;
  featuresSubBn: string;
  features: readonly CourseFeature[];
  freeClass: {
    labelBn: string;
    dateBn: string;
    dayBn: string;
    timeBn: string;
    fullBn: string;
  };
  routine: {
    daysBn: string;
    timeBn: string;
    fullBn: string;
  };
  posterImg: string;
  posterDownloadUrl: string;
  ad: {
    enabled: boolean;
    youtubeId: string;
    headingBn: string;
    thumbnail: string;
    fallbackThumbnail: string;
  };
};

/** The exact 6 course features printed on the Class 7 poster. */
export const COURSE_FEATURES: readonly CourseFeature[] = [
  {
    titleBn: "স্মার্ট বোর্ড ক্লাস",
    descBn: "স্মার্ট বোর্ডে ছবি, ডায়াগ্রাম ও দৃশ্যসংযোগে কঠিন বিষয়গুলোও হয়ে যায় সহজ।",
  },
  {
    titleBn: "হ্যান্ড নোটস",
    descBn: "প্রতিটি অধ্যায়ের গুরুত্বপূর্ণ ব্যাখ্যা ও ডায়াগ্রামসহ সাজানো হাতে-লেখা নোট।",
  },
  {
    titleBn: "ক্রিয়েটিভ শর্টকাট",
    descBn: "বড় অধ্যায় সহজে মনে রাখা ও পরীক্ষায় দ্রুত উত্তর করার কার্যকর কৌশল।",
  },
  {
    titleBn: "সাপ্তাহিক পরীক্ষা",
    descBn: "প্রতি সপ্তাহে পড়া অংশ থেকে নিয়মিত পরীক্ষা, তাই পড়া ফাঁক থাকে না।",
  },
  {
    titleBn: "মাসিক পরীক্ষা",
    descBn: "মাসের পড়া একসাথে মূল্যায়ন এবং শিক্ষার্থীর দুর্বলতা চিহ্নিত করা হয়।",
  },
  {
    titleBn: "রিভিশন ক্লাস",
    descBn: "পরীক্ষার আগে পুরো অধ্যায় সুশৃঙ্খলভাবে আবার পড়ে দেওয়া হয়।",
  },
];

/** Class 7 (English Version) Science Offline Batch — poster-verified info. */
export const BATCH: BatchConfig = {
  id: "class-7",
  hash: "#/",
  bnClass: "ক্লাস ৭",
  labelEn: "Class 7 (English Version)",
  subjectEn: "Science",
  subjectBn: "সায়েন্স",
  titleEn: "SCIENCE",
  classLineEn: "CLASS 7 (English Version)",
  modeBn: "অফলাইন ব্যাচ",
  versionEn: "English Version",
  statusBn: "ভর্তি চলছে",
  taglineBn: "শুরু থেকেই মজবুত ভিত্তি",
  heroBodyBn: "সায়েন্সের পূর্ণাঙ্গ পাঠ্যক্রম, নিয়মিত পরীক্ষা ও রিভিশন—এক জায়গায়, বগুড়ায়।",
  featuresTitleBn: "ক্লাস ৭ সায়েন্সে যা যা পাবেন",
  featuresSubBn: "নিয়মিত পড়া, নিয়মিত মূল্যায়ন এবং পরীক্ষার আগে পূর্ণাঙ্গ প্রস্তুতি—শুরু থেকেই মজবুত ভিত্তি।",
  features: COURSE_FEATURES,
  freeClass: {
    labelBn: "ফ্রি ক্লাস",
    dateBn: "৩ জানুয়ারি",
    dayBn: "রবিবার",
    timeBn: "বিকাল ৪টা",
    fullBn: "৩ জানুয়ারি, রবিবার, বিকাল ৪টা",
  },
  routine: {
    daysBn: "রবি - মঙ্গল - বৃহস্পতি",
    timeBn: "বিকাল ৪টা",
    fullBn: "রবি - মঙ্গল - বৃহস্পতি | বিকাল ৪টা",
  },
  posterImg: poster7Img,
  posterDownloadUrl:
    "https://drive.google.com/uc?export=download&id=1lHQ4ws-ceGESbC1hAr0a6oI7lfuGUWjW",
  ad: {
    enabled: true,
    youtubeId: "mir0hp-X1ao",
    headingBn: "ক্লাসরুমের একটি ছোট ঝলক",
    thumbnail: ad7ThumbImg,
    fallbackThumbnail: ad7ThumbImg,
  },
};
