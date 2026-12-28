export type Difficulty = "easy" | "medium" | "hard";

export type MCQ = {
  id: string;
  chapter: number;
  question: string;
  options: string[];
  correctIndex: number;
  explanation?: string;
  difficulty?: Difficulty;
  /** For multiple-completion ("bohupodi") questions — statements shown above the options. */
  statements?: string[];
};

export type ExamChapter = {
  chapter: number;
  slug: string;
  title: string;
  /** Shown as a pill on the exam card. */
  tag?: string;
};

/**
 * Practice questions belong to the sample chapter "Cell Division" (Chapter 3),
 * which is shown on the page solely to demonstrate Dr. Rafi's teaching quality.
 */
export const EXAM_CHAPTERS: ExamChapter[] = [
  { chapter: 3, slug: "cell-division", title: "Cell Division", tag: "Sample class" },
];

export const examQuestions: MCQ[] = [
  // ===== Chapter 3 — Cell Division =====
  { id: "c3-1", chapter: 3, question: "Which type of cell division keeps the chromosome number constant in body cells?", options: ["Mitosis", "Meiosis", "Amitosis", "Binary fission"], correctIndex: 0, explanation: "In mitosis, one mother cell produces two daughter cells with the same chromosome number.", difficulty: "easy" },
  { id: "c3-2", chapter: 3, question: "In which phase of mitosis do chromosomes line up at the equatorial plate?", options: ["Prophase", "Metaphase", "Anaphase", "Telophase"], correctIndex: 1, explanation: "During metaphase the chromosomes arrange along the equatorial plate of the cell.", difficulty: "easy" },
  { id: "c3-3", chapter: 3, question: "How many daughter cells are produced at the end of meiosis?", options: ["Two", "Three", "Four", "Eight"], correctIndex: 2, explanation: "Meiosis produces four daughter cells, each with half the chromosome number.", difficulty: "medium" },
  { id: "c3-5", chapter: 3, question: "Sister chromatids separate and move to opposite poles during —", options: ["Prophase", "Metaphase", "Anaphase", "Telophase"], correctIndex: 2, explanation: "In anaphase the centromeres split and sister chromatids move towards opposite poles.", difficulty: "easy" },
  { id: "c3-6", chapter: 3, question: "Meiosis is essential because it —", options: ["Increases the chromosome number", "Maintains the chromosome number of a species across generations", "Repairs damaged tissue", "Helps in healing wounds"], correctIndex: 1, explanation: "By halving the chromosome number in gametes, meiosis keeps the species' chromosome number constant after fertilization.", difficulty: "medium" },
  { id: "c3-7", chapter: 3, question: "Which structure appears at the start of cell division and disappears later?", options: ["Spindle fibre", "Nucleolus", "Cell wall", "Mitochondria"], correctIndex: 0, explanation: "Spindle fibres form during division to move the chromosomes and disappear afterwards.", difficulty: "medium" },
  { id: "c3-8", chapter: 3, question: "Mitosis mainly occurs in which type of cells?", options: ["Gamete cells", "Somatic (body) cells", "Reproductive cells only", "Dead cells"], correctIndex: 1, explanation: "Mitosis occurs in somatic (body) cells for growth and repair.", difficulty: "easy" },
  { id: "c3-9", chapter: 3, question: "The longest phase of the cell cycle is —", options: ["Mitotic phase", "Interphase", "Anaphase", "Telophase"], correctIndex: 1, explanation: "Interphase is the longest phase, during which the cell grows and DNA is replicated.", difficulty: "easy" },
  { id: "c3-10", chapter: 3, question: "DNA replication takes place in which sub-phase of interphase?", options: ["G1 phase", "S phase", "G2 phase", "M phase"], correctIndex: 1, explanation: "DNA is synthesized (replicated) during the S phase of interphase.", difficulty: "medium" },
  { id: "c3-11", chapter: 3, question: "Cytokinesis refers to the division of the —", options: ["Nucleus", "Cytoplasm", "Chromosome", "Centromere"], correctIndex: 1, explanation: "Cytokinesis is the division of the cytoplasm that completes cell division.", difficulty: "medium" },
  { id: "c3-12", chapter: 3, question: "Chromosomes become most clearly visible during —", options: ["Prophase", "Metaphase", "Anaphase", "Interphase"], correctIndex: 1, explanation: "At metaphase chromosomes are most condensed and clearly visible.", difficulty: "medium" },
  { id: "c3-13", chapter: 3, question: "The nuclear membrane disappears during which phase of mitosis?", options: ["Prophase", "Metaphase", "Anaphase", "Telophase"], correctIndex: 0, explanation: "The nuclear membrane and nucleolus disappear during prophase.", difficulty: "medium" },
  { id: "c3-14", chapter: 3, question: "Mitosis is also known as —", options: ["Reduction division", "Equational division", "Direct division", "Multiple division"], correctIndex: 1, explanation: "Mitosis is called equational division because chromosome number stays equal.", difficulty: "easy" },
  { id: "c3-15", chapter: 3, question: "Meiosis is also called —", options: ["Equational division", "Reduction division", "Amitosis", "Binary fission"], correctIndex: 1, explanation: "Meiosis is reduction division because the chromosome number is halved.", difficulty: "easy" },
  { id: "c3-18", chapter: 3, question: "Which division produces gametes (sperm and egg)?", options: ["Mitosis", "Meiosis", "Amitosis", "Binary fission"], correctIndex: 1, explanation: "Gametes are formed by meiosis to keep chromosome number constant after fertilization.", difficulty: "easy" },
  { id: "c3-19", chapter: 3, question: "Healing of wounds and growth of the body occur by —", options: ["Meiosis", "Mitosis", "Fertilization", "Pollination"], correctIndex: 1, explanation: "Mitosis is responsible for growth, repair and replacement of cells.", difficulty: "easy" },
  { id: "c3-20", chapter: 3, question: "The point where two sister chromatids are joined is the —", options: ["Centriole", "Centromere", "Spindle", "Chromomere"], correctIndex: 1, explanation: "The centromere holds the two sister chromatids of a chromosome together.", difficulty: "medium" },
  { id: "c3-21", chapter: 3, question: "Daughter cells in mitosis are genetically —", options: ["Different from the parent", "Identical to the parent", "Haploid", "Always mutated"], correctIndex: 1, explanation: "Mitosis produces genetically identical daughter cells.", difficulty: "medium" },
  { id: "c3-23", chapter: 3, question: "Which phase comes immediately after metaphase?", options: ["Prophase", "Anaphase", "Telophase", "Interphase"], correctIndex: 1, explanation: "The order is prophase → metaphase → anaphase → telophase.", difficulty: "easy" },
  { id: "c3-24", chapter: 3, question: "In which phase do two daughter nuclei reform?", options: ["Prophase", "Metaphase", "Anaphase", "Telophase"], correctIndex: 3, explanation: "During telophase, nuclear membranes reform around the two sets of chromosomes.", difficulty: "medium" },
  { id: "c3-b1", chapter: 3, question: "Regarding mitosis, which are correct?", statements: ["Occurs in somatic (body) cells", "Produces two daughter cells", "Halves the chromosome number"], options: ["i and ii", "i and iii", "ii and iii", "i, ii and iii"], correctIndex: 0, explanation: "Mitosis occurs in body cells and produces two daughter cells; the chromosome number stays the same (it is meiosis that halves it).", difficulty: "medium" },
  { id: "c3-b2", chapter: 3, question: "Concerning meiosis, which are correct?", statements: ["Crossing over takes place", "Four daughter cells are formed", "The chromosome number stays equal"], options: ["i and ii", "i and iii", "ii and iii", "i, ii and iii"], correctIndex: 0, explanation: "Meiosis involves crossing over and forms four daughter cells, but the chromosome number is halved, not kept equal.", difficulty: "medium" },
  { id: "c3-b3", chapter: 3, question: "Interphase of the cell cycle includes —", statements: ["G1 phase", "S phase", "G2 phase"], options: ["i and ii", "i and iii", "ii and iii", "i, ii and iii"], correctIndex: 3, explanation: "Interphase is made up of the G1, S and G2 sub-phases.", difficulty: "medium" },
  { id: "c3-b4", chapter: 3, question: "Which statements about spindle fibres are correct?", statements: ["They form during cell division", "They help move chromosomes", "They are made of cellulose"], options: ["i and ii", "i and iii", "ii and iii", "i, ii and iii"], correctIndex: 0, explanation: "Spindle fibres form during division and move chromosomes; they are made of protein, not cellulose.", difficulty: "medium" },
  { id: "c3-b5", chapter: 3, question: "Uncontrolled mitotic division may lead to —", statements: ["Tumour formation", "Cancer", "Wound healing"], options: ["i and ii", "i and iii", "ii and iii", "i, ii and iii"], correctIndex: 0, explanation: "Uncontrolled mitosis causes tumours and cancer; controlled mitosis is what heals wounds.", difficulty: "hard" },
];

export function getQuestionsByChapter(chapter: number): MCQ[] {
  return examQuestions.filter((q) => q.chapter === chapter);
}

export function getChapterBySlug(slug: string) {
  return EXAM_CHAPTERS.find((c) => c.slug === slug);
}
