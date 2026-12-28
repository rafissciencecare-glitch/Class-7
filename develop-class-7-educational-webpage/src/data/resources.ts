import sampleThumbImg from "@/assets/sample-class-thumb.webp";

export type DemoClass = {
  chapter: number;
  slug: string;
  title: string;
  titleBn: string;
  youtubeId: string;
  noteDriveId: string;
  durationLabelBn: string;
  thumbnail: string;
};

/** Sample class shown on the Class 7 Science page. */
export const DEMO_CLASS: DemoClass = {
  chapter: 3,
  slug: "cell-division",
  title: "Cell Division",
  titleBn: "কোষ বিভাজন (মাইটোসিস ও মিয়োসিস)",
  youtubeId: "S1GDCNWUjKM",
  noteDriveId: "1LtLSC1WvGwcGlLvqFG2du6a1HkuTl7TM",
  durationLabelBn: "প্রায় ২ ঘণ্টা",
  thumbnail: sampleThumbImg,
};

export function drivePdfUrl(id: string) {
  return `https://drive.google.com/file/d/${id}/view`;
}
