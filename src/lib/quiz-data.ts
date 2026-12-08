// Quiz Data
// Prepared by: Amr Rakha

export interface Question {
  id: number
  question: string
  questionAr: string
  type: 'multiple-choice' | 'true-false' | 'image' | 'fill-blank' | 'matching'
  options: string[]
  optionsAr: string[]
  correctAnswer: number
  explanation: string
  explanationAr: string
  image?: string
  matchingItems?: {
    left: string[]
    right: string[]
    correctMatches: number[]
  }
}

// ═══════════════════════════════════════════════════════════════
// ⬇️ غيّر الأسئلة من هنا ⬇️
// ═══════════════════════════════════════════════════════════════

// Part 1 - Introduction
export const quizPart1: Question[] = [

  {
    id: 1,
    question: "Molecular Nutrition is an integrative scientific field that investigates the interactions between dietary nutrients/bioactive compounds and the:",
    questionAr: "Molecular Nutrition is an integrative scientific field that investigates the interactions between dietary nutrients/bioactive compounds and the:",
    type: 'multiple-choice',
    options: ["digestive enzymes only", "human skeleton", "human genome", "food industry"],
    optionsAr: ["digestive enzymes only", "human skeleton", "human genome", "food industry"],
    correctAnswer: 2,
    explanation: "investigates the interactions between dietary nutrients/bioactive compounds and the human genome at the molecular, cellular, and systemic levels.",
    explanationAr: "investigates the interactions between dietary nutrients/bioactive compounds and the human genome at the molecular, cellular, and systemic levels."
  },

  {
    id: 2,
    question: "Molecular Nutrition investigates interactions at which levels?",
    questionAr: "Molecular Nutrition investigates interactions at which levels?",
    type: 'multiple-choice',
    options: ["molecular and social only", "cellular and economic", "systemic only", "molecular, cellular, and systemic"],
    optionsAr: ["molecular and social only", "cellular and economic", "systemic only", "molecular, cellular, and systemic"],
    correctAnswer: 3,
    explanation: "at the molecular, cellular, and systemic levels.",
    explanationAr: "at the molecular, cellular, and systemic levels."
  },

  {
    id: 3,
    question: "Great progress in genetics and genomics delineated how many new fields?",
    questionAr: "Great progress in genetics and genomics delineated how many new fields?",
    type: 'multiple-choice',
    options: ["3", "2", "6", "4"],
    optionsAr: ["3", "2", "6", "4"],
    correctAnswer: 1,
    explanation: "Great progress in genetics and genomics delineated two new fields",
    explanationAr: "Great progress in genetics and genomics delineated two new fields"
  },

  {
    id: 4,
    question: "The focus of Nutrigenetics is:",
    questionAr: "The focus of Nutrigenetics is:",
    type: 'multiple-choice',
    options: ["Amplification of DNA", "Separation of compounds", "Effect of genetic variation on response to diet", "Effect of dietary nutrients on gene expression"],
    optionsAr: ["Amplification of DNA", "Separation of compounds", "Effect of genetic variation on response to diet", "Effect of dietary nutrients on gene expression"],
    correctAnswer: 2,
    explanation: "Effect of genetic variation on response to diet.",
    explanationAr: "Effect of genetic variation on response to diet."
  },

  {
    id: 5,
    question: "The focus of Nutrigenomics is:",
    questionAr: "The focus of Nutrigenomics is:",
    type: 'multiple-choice',
    options: ["Determining the order of bases", "Effect of dietary nutrients on gene expression", "Effect of genetic variation on response to diet", "Measuring mass-to-charge ratio"],
    optionsAr: ["Determining the order of bases", "Effect of dietary nutrients on gene expression", "Effect of genetic variation on response to diet", "Measuring mass-to-charge ratio"],
    correctAnswer: 1,
    explanation: "Effect of dietary nutrients on gene expression.",
    explanationAr: "Effect of dietary nutrients on gene expression."
  },

  {
    id: 6,
    question: "The biological level of Nutrigenetics is:",
    questionAr: "The biological level of Nutrigenetics is:",
    type: 'multiple-choice',
    options: ["Proteome", "Epigenome", "Genome Sequence / SNPs", "Transcriptome"],
    optionsAr: ["Proteome", "Epigenome", "Genome Sequence / SNPs", "Transcriptome"],
    correctAnswer: 2,
    explanation: "Genome Sequence / Single Nucleotide Polymorphisms (SNPs).",
    explanationAr: "Genome Sequence / Single Nucleotide Polymorphisms (SNPs)."
  },

  {
    id: 7,
    question: "Which of the following is an example of Nutrigenetics?",
    questionAr: "Which of the following is an example of Nutrigenetics?",
    type: 'multiple-choice',
    options: ["Sulforaphane downregulating pro-inflammatory markers", "Omega-3 inhibiting NF-κB", "Curcumin modulating HATs", "MTHFR gene variants affecting Folate metabolism"],
    optionsAr: ["Sulforaphane downregulating pro-inflammatory markers", "Omega-3 inhibiting NF-κB", "Curcumin modulating HATs", "MTHFR gene variants affecting Folate metabolism"],
    correctAnswer: 3,
    explanation: "MTHFR gene variants affecting Folate metabolism; Lactase persistence/intolerance mutations.",
    explanationAr: "MTHFR gene variants affecting Folate metabolism; Lactase persistence/intolerance mutations."
  },

  {
    id: 8,
    question: "Sulforaphane downregulating pro-inflammatory markers via epigenetic mechanisms is an example of:",
    questionAr: "Sulforaphane downregulating pro-inflammatory markers via epigenetic mechanisms is an example of:",
    type: 'multiple-choice',
    options: ["Bioinformatics", "Nutrigenomics", "Proteomics", "Nutrigenetics"],
    optionsAr: ["Bioinformatics", "Nutrigenomics", "Proteomics", "Nutrigenetics"],
    correctAnswer: 1,
    explanation: "Nutrigenomics ... Sulforaphane downregulating pro-inflammatory markers via epigenetic mechanisms.",
    explanationAr: "Nutrigenomics ... Sulforaphane downregulating pro-inflammatory markers via epigenetic mechanisms."
  },

  {
    id: 9,
    question: "In the diagram, the arrow from Genes to Nutrients represents:",
    questionAr: "In the diagram, the arrow from Genes to Nutrients represents:",
    type: 'multiple-choice',
    options: ["Nutrigenomics )Gene Expression(", "Metabolomics", "Nutrigenetics (Polymorphisms)", "Epigenomics"],
    optionsAr: ["Nutrigenomics )Gene Expression(", "Metabolomics", "Nutrigenetics (Polymorphisms)", "Epigenomics"],
    correctAnswer: 2,
    explanation: "Nutrigenetics (Polymorphisms)",
    explanationAr: "Nutrigenetics (Polymorphisms)"
  },

  {
    id: 10,
    question: "In the diagram, the arrow from Nutrients to Genes represents:",
    questionAr: "In the diagram, the arrow from Nutrients to Genes represents:",
    type: 'multiple-choice',
    options: ["Nutrigenetics (Polymorphisms)", "PCR", "Proteomics", "Nutrigenomics )Gene Expression("],
    optionsAr: ["Nutrigenetics (Polymorphisms)", "PCR", "Proteomics", "Nutrigenomics )Gene Expression("],
    correctAnswer: 3,
    explanation: "Nutrigenomics )Gene Expression(",
    explanationAr: "Nutrigenomics )Gene Expression("
  },

  {
    id: 11,
    question: "Which words describe Nutrigenetics in the diagram?",
    questionAr: "Which words describe Nutrigenetics in the diagram?",
    type: 'multiple-choice',
    options: ["Prospective, Applied Science", "Retrospective, Applied Science, Individual Response to Diet", "Prospective, Discovery Science", "Nutritional Systems Biology"],
    optionsAr: ["Prospective, Applied Science", "Retrospective, Applied Science, Individual Response to Diet", "Prospective, Discovery Science", "Nutritional Systems Biology"],
    correctAnswer: 1,
    explanation: "Retrospective / Applied Science / Individual Response to Diet",
    explanationAr: "Retrospective / Applied Science / Individual Response to Diet"
  },

  {
    id: 12,
    question: "Which words describe Nutrigenomics in the diagram?",
    questionAr: "Which words describe Nutrigenomics in the diagram?",
    type: 'multiple-choice',
    options: ["Retrospective, Discovery Science", "Retrospective, Applied Science", "Individual Response to Diet", "Prospective, Discovery Science, Nutritional Systems Biology"],
    optionsAr: ["Retrospective, Discovery Science", "Retrospective, Applied Science", "Individual Response to Diet", "Prospective, Discovery Science, Nutritional Systems Biology"],
    correctAnswer: 3,
    explanation: "Prospective / Discovery Science / Nutritional Systems Biology",
    explanationAr: "Prospective / Discovery Science / Nutritional Systems Biology"
  },

  {
    id: 13,
    question: "The protein level of Omics is called:",
    questionAr: "The protein level of Omics is called:",
    type: 'multiple-choice',
    options: ["epigenomics", "metabolomics", "proteomics", "genomics"],
    optionsAr: ["epigenomics", "metabolomics", "proteomics", "genomics"],
    correctAnswer: 2,
    explanation: "the protein level (“proteomics”)",
    explanationAr: "the protein level (“proteomics”)"
  },

  {
    id: 14,
    question: "The metabolic level of Omics is called:",
    questionAr: "The metabolic level of Omics is called:",
    type: 'multiple-choice',
    options: ["proteomics", "genomics", "metabolomics", "transcriptomics"],
    optionsAr: ["proteomics", "genomics", "metabolomics", "transcriptomics"],
    correctAnswer: 2,
    explanation: "the metabolic level (“metabolomics”)",
    explanationAr: "the metabolic level (“metabolomics”)"
  },

  {
    id: 15,
    question: "Epigenomics is the study of the complete set of epigenetic modifications in:",
    questionAr: "Epigenomics is the study of the complete set of epigenetic modifications in:",
    type: 'multiple-choice',
    options: ["the whole population", "a protein mixture", "food products only", "a cell or a tissue at a given time"],
    optionsAr: ["the whole population", "a protein mixture", "food products only", "a cell or a tissue at a given time"],
    correctAnswer: 3,
    explanation: "the study of the complete set of epigenetic modifications in a cell or a tissue at a given time.",
    explanationAr: "the study of the complete set of epigenetic modifications in a cell or a tissue at a given time."
  },

  {
    id: 16,
    question: "Dietary Methyl Donors include:",
    questionAr: "Dietary Methyl Donors include:",
    type: 'multiple-choice',
    options: ["Folate, Vitamin B12, Choline, Betaine", "Curcumin and Resveratrol", "Sulforaphane", "Omega-3"],
    optionsAr: ["Folate, Vitamin B12, Choline, Betaine", "Curcumin and Resveratrol", "Sulforaphane", "Omega-3"],
    correctAnswer: 0,
    explanation: "Dietary Methyl Donors )Folate, Vitamin B12, Choline, Betaine(",
    explanationAr: "Dietary Methyl Donors )Folate, Vitamin B12, Choline, Betaine("
  },

  {
    id: 17,
    question: "Dietary Methyl Donors provide substrates for the synthesis of:",
    questionAr: "Dietary Methyl Donors provide substrates for the synthesis of:",
    type: 'multiple-choice',
    options: ["S-adenosylmethionine (SAM)", "GAD65", "insulin", "GLUT-4"],
    optionsAr: ["S-adenosylmethionine (SAM)", "GAD65", "insulin", "GLUT-4"],
    correctAnswer: 0,
    explanation: "Provide substrates for S-adenosylmethionine (SAM) synthesis, maintaining normal DNA methylation patterns and preventing chromosomal instability.",
    explanationAr: "Provide substrates for S-adenosylmethionine (SAM) synthesis, maintaining normal DNA methylation patterns and preventing chromosomal instability."
  },

  {
    id: 18,
    question: "Sulforaphane acts as:",
    questionAr: "Sulforaphane acts as:",
    type: 'multiple-choice',
    options: ["a primer", "a Histone Deacetylase (HDAC) inhibitor", "a DNA polymerase", "a methyl donor"],
    optionsAr: ["a primer", "a Histone Deacetylase (HDAC) inhibitor", "a DNA polymerase", "a methyl donor"],
    correctAnswer: 1,
    explanation: "Acts as a Histone Deacetylase (HDAC) inhibitor",
    explanationAr: "Acts as a Histone Deacetylase (HDAC) inhibitor"
  },

  {
    id: 19,
    question: "Curcumin (Turmeric) and Resveratrol (Grapes) modulate:",
    questionAr: "Curcumin (Turmeric) and Resveratrol (Grapes) modulate:",
    type: 'multiple-choice',
    options: ["glucose transporters", "histone acetyltransferases (HATs)", "lactase mutations", "DNA sequence"],
    optionsAr: ["glucose transporters", "histone acetyltransferases (HATs)", "lactase mutations", "DNA sequence"],
    correctAnswer: 1,
    explanation: "Modulate histone acetyltransferases (HATs) and inhibit pro-inflammatory transcription factors such as NF-κB.",
    explanationAr: "Modulate histone acetyltransferases (HATs) and inhibit pro-inflammatory transcription factors such as NF-κB."
  },

  {
    id: 20,
    question: "Omics is the part of biotechnology which analyzes the structure and functions of the whole makeup of a given biological function.",
    questionAr: "Omics is the part of biotechnology which analyzes the structure and functions of the whole makeup of a given biological function.",
    type: 'true-false',
    options: ["True", "False"],
    optionsAr: ["True", "False"],
    correctAnswer: 0,
    explanation: "Is the part of biotechnology which analyzes the structure and functions of the whole makeup of a given biological function",
    explanationAr: "Is the part of biotechnology which analyzes the structure and functions of the whole makeup of a given biological function"
  },

  {
    id: 21,
    question: "Epigenomics studies changes that involve a change in the nucleotides of the DNA chain.",
    questionAr: "Epigenomics studies changes that involve a change in the nucleotides of the DNA chain.",
    type: 'true-false',
    options: ["True", "False"],
    optionsAr: ["True", "False"],
    correctAnswer: 1,
    explanation: "functional )not the formative( changes that occur in the genes that do not involve a change in the nucleotides of the DNA chain.",
    explanationAr: "functional )not the formative( changes that occur in the genes that do not involve a change in the nucleotides of the DNA chain."
  },

  {
    id: 22,
    question: "Epigenomics expresses the variable and adjustable part.",
    questionAr: "Epigenomics expresses the variable and adjustable part.",
    type: 'true-false',
    options: ["True", "False"],
    optionsAr: ["True", "False"],
    correctAnswer: 0,
    explanation: "it expresses the variable and adjustable part.",
    explanationAr: "it expresses the variable and adjustable part."
  },

  {
    id: 23,
    question: "Epigenomics studies the external factors that activate or inhibit the work of genes.",
    questionAr: "Epigenomics studies the external factors that activate or inhibit the work of genes.",
    type: 'true-false',
    options: ["True", "False"],
    optionsAr: ["True", "False"],
    correctAnswer: 0,
    explanation: "it studies the external factors that activate or inhibit the work of genes.",
    explanationAr: "it studies the external factors that activate or inhibit the work of genes."
  },

  {
    id: 24,
    question: "Sulforaphane is found in cruciferous vegetables like Broccoli.",
    questionAr: "Sulforaphane is found in cruciferous vegetables like Broccoli.",
    type: 'true-false',
    options: ["True", "False"],
    optionsAr: ["True", "False"],
    correctAnswer: 0,
    explanation: "Sulforaphane )Cruciferous vegetables like Broccoli(",
    explanationAr: "Sulforaphane )Cruciferous vegetables like Broccoli("
  },

  {
    id: 25,
    question: "Epigenomics explains irreversible changes in gene expression.",
    questionAr: "Epigenomics explains irreversible changes in gene expression.",
    type: 'true-false',
    options: ["True", "False"],
    optionsAr: ["True", "False"],
    correctAnswer: 1,
    explanation: "Epigenomics explains reversible functional changes in gene expression",
    explanationAr: "Epigenomics explains reversible functional changes in gene expression"
  },

]

// Part 2 - Nutrition and Diabetes
export const quizPart2: Question[] = [

  {
    id: 1,
    question: "Diabetes is a chronic, metabolic disease characterized by:",
    questionAr: "Diabetes is a chronic, metabolic disease characterized by:",
    type: 'multiple-choice',
    options: ["loss of control of cell division", "decreased levels of blood glucose", "excess white adipose tissue", "elevated levels of blood glucose"],
    optionsAr: ["loss of control of cell division", "decreased levels of blood glucose", "excess white adipose tissue", "elevated levels of blood glucose"],
    correctAnswer: 3,
    explanation: "characterized by elevated levels of blood glucose )or blood sugar(",
    explanationAr: "characterized by elevated levels of blood glucose )or blood sugar("
  },

  {
    id: 2,
    question: "About how many people worldwide have diabetes?",
    questionAr: "About how many people worldwide have diabetes?",
    type: 'multiple-choice',
    options: ["422 million", "242 million", "42 million", "522 million"],
    optionsAr: ["422 million", "242 million", "42 million", "522 million"],
    correctAnswer: 0,
    explanation: "About 422 million people worldwide have diabetes",
    explanationAr: "About 422 million people worldwide have diabetes"
  },

  {
    id: 3,
    question: "How many deaths are directly attributed to diabetes each year?",
    questionAr: "How many deaths are directly attributed to diabetes each year?",
    type: 'multiple-choice',
    options: ["3.5 million", "1.5 million", "15 million", "0.5 million"],
    optionsAr: ["3.5 million", "1.5 million", "15 million", "0.5 million"],
    correctAnswer: 1,
    explanation: "1.5 million deaths are directly attributed to diabetes each year.",
    explanationAr: "1.5 million deaths are directly attributed to diabetes each year."
  },

  {
    id: 4,
    question: "The majority of people with diabetes live in:",
    questionAr: "The majority of people with diabetes live in:",
    type: 'multiple-choice',
    options: ["rural areas only", "high-income countries", "industrialized countries only", "low-and middle-income countries"],
    optionsAr: ["rural areas only", "high-income countries", "industrialized countries only", "low-and middle-income countries"],
    correctAnswer: 3,
    explanation: "the majority living in low-and middle-income countries",
    explanationAr: "the majority living in low-and middle-income countries"
  },

  {
    id: 5,
    question: "T1D was previously known as:",
    questionAr: "T1D was previously known as:",
    type: 'multiple-choice',
    options: ["adult-onset", "insulin-dependent, juvenile or childhood-onset", "gestational", "non-insulin-dependent"],
    optionsAr: ["adult-onset", "insulin-dependent, juvenile or childhood-onset", "gestational", "non-insulin-dependent"],
    correctAnswer: 1,
    explanation: "T1D )previously known as insulin-dependent, juvenile or childhood-onset(",
    explanationAr: "T1D )previously known as insulin-dependent, juvenile or childhood-onset("
  },

  {
    id: 6,
    question: "T1D results from:",
    questionAr: "T1D results from:",
    type: 'multiple-choice',
    options: ["hormones produced by the uterus", "an autoimmune destruction of insulin-producing β cells", "cells resisting insulin", "excess energy intake only"],
    optionsAr: ["hormones produced by the uterus", "an autoimmune destruction of insulin-producing β cells", "cells resisting insulin", "excess energy intake only"],
    correctAnswer: 1,
    explanation: "results from an autoimmune destruction of insulin-producing β cells in the pancreas.",
    explanationAr: "results from an autoimmune destruction of insulin-producing β cells in the pancreas."
  },

  {
    id: 7,
    question: "Autoantibodies in T1D act against molecular targets such as:",
    questionAr: "Autoantibodies in T1D act against molecular targets such as:",
    type: 'multiple-choice',
    options: ["NF-κB", "GLUT-4", "PI3K", "GAD65"],
    optionsAr: ["NF-κB", "GLUT-4", "PI3K", "GAD65"],
    correctAnswer: 3,
    explanation: "driven by autoantibodies against molecular targets )e.g., GAD65(",
    explanationAr: "driven by autoantibodies against molecular targets )e.g., GAD65("
  },

  {
    id: 8,
    question: "The autoimmune destruction of beta-cells suppresses the expression of:",
    questionAr: "The autoimmune destruction of beta-cells suppresses the expression of:",
    type: 'multiple-choice',
    options: ["the insulin gene (INS)", "the MTHFR gene", "GLUT-4 gene", "the lactase gene"],
    optionsAr: ["the insulin gene (INS)", "the MTHFR gene", "GLUT-4 gene", "the lactase gene"],
    correctAnswer: 0,
    explanation: "suppressing the insulin gene (INS) expression.",
    explanationAr: "suppressing the insulin gene (INS) expression."
  },

  {
    id: 9,
    question: "T2D was formerly called:",
    questionAr: "T2D was formerly called:",
    type: 'multiple-choice',
    options: ["non-insulin-dependent, or adult-onset", "juvenile", "childhood-onset", "insulin-dependent"],
    optionsAr: ["non-insulin-dependent, or adult-onset", "juvenile", "childhood-onset", "insulin-dependent"],
    correctAnswer: 0,
    explanation: "T2D diabetes )formerly called non-insulin-dependent, or adult-onset(",
    explanationAr: "T2D diabetes )formerly called non-insulin-dependent, or adult-onset("
  },

  {
    id: 10,
    question: "Insulin resistance is a defect in which signaling pathway?",
    questionAr: "Insulin resistance is a defect in which signaling pathway?",
    type: 'multiple-choice',
    options: ["SAM/DNA", "NF-κB/HDAC", "GAD/GABA", "IRS1/PI3K/Akt"],
    optionsAr: ["SAM/DNA", "NF-κB/HDAC", "GAD/GABA", "IRS1/PI3K/Akt"],
    correctAnswer: 3,
    explanation: "a defect in the Insulin Signaling Pathway (IRS1/PI3K/Akt)",
    explanationAr: "a defect in the Insulin Signaling Pathway (IRS1/PI3K/Akt)"
  },

  {
    id: 11,
    question: "Insulin resistance leads to impaired translocation of:",
    questionAr: "Insulin resistance leads to impaired translocation of:",
    type: 'multiple-choice',
    options: ["GLUT-2 glucose transporters", "GLUT-4 glucose transporters", "GAD65", "PPAR"],
    optionsAr: ["GLUT-2 glucose transporters", "GLUT-4 glucose transporters", "GAD65", "PPAR"],
    correctAnswer: 1,
    explanation: "impaired translocation of GLUT-4 glucose transporters to the cell membrane.",
    explanationAr: "impaired translocation of GLUT-4 glucose transporters to the cell membrane."
  },

  {
    id: 12,
    question: "Omega-3 acts as a molecular signal:",
    questionAr: "Omega-3 acts as a molecular signal:",
    type: 'multiple-choice',
    options: ["suppressing INS", "inhibiting γ-PPAR and activating NF-κB", "destroying β cells", "activating γ-PPAR and inhibiting NF-κB"],
    optionsAr: ["suppressing INS", "inhibiting γ-PPAR and activating NF-κB", "destroying β cells", "activating γ-PPAR and inhibiting NF-κB"],
    correctAnswer: 3,
    explanation: "activating γ-PPAR and inhibiting NF-κB, enhancing insulin sensitivity.",
    explanationAr: "activating γ-PPAR and inhibiting NF-κB, enhancing insulin sensitivity."
  },

  {
    id: 13,
    question: "Gestational diabetes occurs during:",
    questionAr: "Gestational diabetes occurs during:",
    type: 'multiple-choice',
    options: ["pregnancy", "old age", "childhood", "breast feeding"],
    optionsAr: ["pregnancy", "old age", "childhood", "breast feeding"],
    correctAnswer: 0,
    explanation: "Gestational diabetes occurs during pregnancy.",
    explanationAr: "Gestational diabetes occurs during pregnancy."
  },

  {
    id: 14,
    question: "Gestational diabetes is diagnosed through:",
    questionAr: "Gestational diabetes is diagnosed through:",
    type: 'multiple-choice',
    options: ["BMI", "reported symptoms", "prenatal screening", "DNA sequencing"],
    optionsAr: ["BMI", "reported symptoms", "prenatal screening", "DNA sequencing"],
    correctAnswer: 2,
    explanation: "diagnosed through prenatal screening, rather than through reported symptoms.",
    explanationAr: "diagnosed through prenatal screening, rather than through reported symptoms."
  },

  {
    id: 15,
    question: "The most common cause of disability and death among people with diabetes is:",
    questionAr: "The most common cause of disability and death among people with diabetes is:",
    type: 'multiple-choice',
    options: ["Kidney insufficiency", "Nerve damage", "Cardiovascular diseases (CVDs)", "Eye disease"],
    optionsAr: ["Kidney insufficiency", "Nerve damage", "Cardiovascular diseases (CVDs)", "Eye disease"],
    correctAnswer: 2,
    explanation: "This is the most common cause of disability and death among people with diabetes.",
    explanationAr: "This is the most common cause of disability and death among people with diabetes."
  },

  {
    id: 16,
    question: "Nephropathy is caused by damage to:",
    questionAr: "Nephropathy is caused by damage to:",
    type: 'multiple-choice',
    options: ["large nerves", "β cells", "small blood vessels", "the retina"],
    optionsAr: ["large nerves", "β cells", "small blood vessels", "the retina"],
    correctAnswer: 2,
    explanation: "caused by damage to small blood vessels",
    explanationAr: "caused by damage to small blood vessels"
  },

  {
    id: 17,
    question: "In retinopathy, the blood vessels which supply which part become blocked and damaged?",
    questionAr: "In retinopathy, the blood vessels which supply which part become blocked and damaged?",
    type: 'multiple-choice',
    options: ["kidneys", "heart", "retina", "feet"],
    optionsAr: ["kidneys", "heart", "retina", "feet"],
    correctAnswer: 2,
    explanation: "the network of blood vessels, which supply the retina becomes blocked and damaged",
    explanationAr: "the network of blood vessels, which supply the retina becomes blocked and damaged"
  },

  {
    id: 18,
    question: "The most commonly affected areas in neuropathy are:",
    questionAr: "The most commonly affected areas in neuropathy are:",
    type: 'multiple-choice',
    options: ["the extremities, particularly the lower legs and feet", "the kidneys", "the eyes", "the liver"],
    optionsAr: ["the extremities, particularly the lower legs and feet", "the kidneys", "the eyes", "the liver"],
    correctAnswer: 0,
    explanation: "The most commonly affected areas are the extremities, particularly the lower legs and feet",
    explanationAr: "The most commonly affected areas are the extremities, particularly the lower legs and feet"
  },

  {
    id: 19,
    question: "There are two major forms of diabetes: T1D and T2D.",
    questionAr: "There are two major forms of diabetes: T1D and T2D.",
    type: 'true-false',
    options: ["True", "False"],
    optionsAr: ["True", "False"],
    correctAnswer: 0,
    explanation: "There are two major forms of diabetes : type 1 (T1D) and type 2 (T2D).",
    explanationAr: "There are two major forms of diabetes : type 1 (T1D) and type 2 (T2D)."
  },

  {
    id: 20,
    question: "Patients with T1D need insulin injections every day for the rest of their life.",
    questionAr: "Patients with T1D need insulin injections every day for the rest of their life.",
    type: 'true-false',
    options: ["True", "False"],
    optionsAr: ["True", "False"],
    correctAnswer: 0,
    explanation: "need insulin injections every day for the rest of their life",
    explanationAr: "need insulin injections every day for the rest of their life"
  },

  {
    id: 21,
    question: "Type 2 diabetes is an autoimmune disease.",
    questionAr: "Type 2 diabetes is an autoimmune disease.",
    type: 'true-false',
    options: ["True", "False"],
    optionsAr: ["True", "False"],
    correctAnswer: 1,
    explanation: "Type 2: Not an autoimmune disease",
    explanationAr: "Type 2: Not an autoimmune disease"
  },

  {
    id: 22,
    question: "Type 1 diabetes develops slowly.",
    questionAr: "Type 1 diabetes develops slowly.",
    type: 'true-false',
    options: ["True", "False"],
    optionsAr: ["True", "False"],
    correctAnswer: 1,
    explanation: "Type 1: Develops rapidly",
    explanationAr: "Type 1: Develops rapidly"
  },

  {
    id: 23,
    question: "Gestational diabetes is hyperglycaemia with blood glucose values above those diagnostic of diabetes.",
    questionAr: "Gestational diabetes is hyperglycaemia with blood glucose values above those diagnostic of diabetes.",
    type: 'true-false',
    options: ["True", "False"],
    optionsAr: ["True", "False"],
    correctAnswer: 1,
    explanation: "above normal but below those diagnostic of diabetes.",
    explanationAr: "above normal but below those diagnostic of diabetes."
  },

  {
    id: 24,
    question: "Women with gestational diabetes and possibly their children are at increased risk of type 2 diabetes in the future.",
    questionAr: "Women with gestational diabetes and possibly their children are at increased risk of type 2 diabetes in the future.",
    type: 'true-false',
    options: ["True", "False"],
    optionsAr: ["True", "False"],
    correctAnswer: 0,
    explanation: "These women and possibly their children are also at increased risk of type 2 diabetes in the future.",
    explanationAr: "These women and possibly their children are also at increased risk of type 2 diabetes in the future."
  },

  {
    id: 25,
    question: "Diabetic foot syndrome can finally lead to major amputations.",
    questionAr: "Diabetic foot syndrome can finally lead to major amputations.",
    type: 'true-false',
    options: ["True", "False"],
    optionsAr: ["True", "False"],
    correctAnswer: 0,
    explanation: "leading to ulcerations, superinfections and finally to major amputations )diabetic foot syndrome(.",
    explanationAr: "leading to ulcerations, superinfections and finally to major amputations )diabetic foot syndrome(."
  },

]

// Part 3 - Lab Devices: HPLC, DHPLC, DNA Sequencing
export const quizPart3: Question[] = [

  {
    id: 1,
    question: "How many important laboratory devices in molecular nutrition are listed?",
    questionAr: "How many important laboratory devices in molecular nutrition are listed?",
    type: 'multiple-choice',
    options: ["5", "4", "7", "6"],
    optionsAr: ["5", "4", "7", "6"],
    correctAnswer: 3,
    explanation: "1-DHPLC. 2-DNA Sequencing. 3-Nucleic Acid Microchip Techniques. 4-PCR. 5-Protein Mass Spectrometry. 6-Bioinformatics.",
    explanationAr: "1-DHPLC. 2-DNA Sequencing. 3-Nucleic Acid Microchip Techniques. 4-PCR. 5-Protein Mass Spectrometry. 6-Bioinformatics."
  },

  {
    id: 2,
    question: "HPLC is a:",
    questionAr: "HPLC is a:",
    type: 'multiple-choice',
    options: ["separation technique", "amplification technique", "sequencing technique", "staining technique"],
    optionsAr: ["separation technique", "amplification technique", "sequencing technique", "staining technique"],
    correctAnswer: 0,
    explanation: "a separation technique which used to separate a mixture of compounds into its individual components",
    explanationAr: "a separation technique which used to separate a mixture of compounds into its individual components"
  },

  {
    id: 3,
    question: "HPLC separates compounds based on:",
    questionAr: "HPLC separates compounds based on:",
    type: 'multiple-choice',
    options: ["physical and chemical properties", "genetic sequence", "biological age", "color only"],
    optionsAr: ["physical and chemical properties", "genetic sequence", "biological age", "color only"],
    correctAnswer: 0,
    explanation: "based on physical and chemical properties.",
    explanationAr: "based on physical and chemical properties."
  },

  {
    id: 4,
    question: "In the HPLC diagram, the sample enters through the:",
    questionAr: "In the HPLC diagram, the sample enters through the:",
    type: 'multiple-choice',
    options: ["Injector", "Data Processor", "Detector", "Pump"],
    optionsAr: ["Injector", "Data Processor", "Detector", "Pump"],
    correctAnswer: 0,
    explanation: "Injector — Sample Injection",
    explanationAr: "Injector — Sample Injection"
  },

  {
    id: 5,
    question: "In the HPLC diagram, separation takes place in the:",
    questionAr: "In the HPLC diagram, separation takes place in the:",
    type: 'multiple-choice',
    options: ["Data Processor", "Detector", "Column", "Pump"],
    optionsAr: ["Data Processor", "Detector", "Column", "Pump"],
    correctAnswer: 2,
    explanation: "Column — Separation",
    explanationAr: "Column — Separation"
  },

  {
    id: 6,
    question: "Which part is responsible for solvent delivery?",
    questionAr: "Which part is responsible for solvent delivery?",
    type: 'multiple-choice',
    options: ["Detector", "Injector", "Pump", "Column"],
    optionsAr: ["Detector", "Injector", "Pump", "Column"],
    correctAnswer: 2,
    explanation: "Solvent Delivery — Pump",
    explanationAr: "Solvent Delivery — Pump"
  },

  {
    id: 7,
    question: "In the HPLC chromatogram, the highest peak appears at a retention time of:",
    questionAr: "In the HPLC chromatogram, the highest peak appears at a retention time of:",
    type: 'multiple-choice',
    options: ["11.426 min", "15.218 min", "8.712 min", "2.105 min"],
    optionsAr: ["11.426 min", "15.218 min", "8.712 min", "2.105 min"],
    correctAnswer: 2,
    explanation: "Peak 3: Retention Time 8.712, Height 268.74, Area % 59.27",
    explanationAr: "Peak 3: Retention Time 8.712, Height 268.74, Area % 59.27"
  },

  {
    id: 8,
    question: "In the chromatogram example, the area % of the highest peak is:",
    questionAr: "In the chromatogram example, the area % of the highest peak is:",
    type: 'multiple-choice',
    options: ["59.27", "15.61", "4.12", "18.66"],
    optionsAr: ["59.27", "15.61", "4.12", "18.66"],
    correctAnswer: 0,
    explanation: "Peak 3 ... Area % 59.27",
    explanationAr: "Peak 3 ... Area % 59.27"
  },

  {
    id: 9,
    question: "HPLC uses which of the following, rather than gravity, to force a liquid solvent through a solid adsorbent material?",
    questionAr: "HPLC uses which of the following, rather than gravity, to force a liquid solvent through a solid adsorbent material?",
    type: 'multiple-choice',
    options: ["a heater", "a magnet", "a centrifuge", "a pump"],
    optionsAr: ["a heater", "a magnet", "a centrifuge", "a pump"],
    correctAnswer: 3,
    explanation: "It uses a pump, rather than gravity, to force a liquid solvent through a solid adsorbent material",
    explanationAr: "It uses a pump, rather than gravity, to force a liquid solvent through a solid adsorbent material"
  },

  {
    id: 10,
    question: "HPLC can be completed in roughly:",
    questionAr: "HPLC can be completed in roughly:",
    type: 'multiple-choice',
    options: ["10 to 30 minutes", "1 to 5 minutes", "24 hours", "1 to 3 hours"],
    optionsAr: ["10 to 30 minutes", "1 to 5 minutes", "24 hours", "1 to 3 hours"],
    correctAnswer: 0,
    explanation: "It can be completed in roughly 10 to 30 minutes.",
    explanationAr: "It can be completed in roughly 10 to 30 minutes."
  },

  {
    id: 11,
    question: "Which of the following is a disadvantage of HPLC?",
    questionAr: "Which of the following is a disadvantage of HPLC?",
    type: 'multiple-choice',
    options: ["largely automated", "Cost", "highly reproducible", "high resolution"],
    optionsAr: ["largely automated", "Cost", "highly reproducible", "high resolution"],
    correctAnswer: 1,
    explanation: "Disadvantages Of HPLC: 1-Cost. 2-Complexity.",
    explanationAr: "Disadvantages Of HPLC: 1-Cost. 2-Complexity."
  },

  {
    id: 12,
    question: "DHPLC has been adopted in many laboratories for the screening of:",
    questionAr: "DHPLC has been adopted in many laboratories for the screening of:",
    type: 'multiple-choice',
    options: ["mutations and SNPs", "blood glucose", "body mass index", "fat accumulation"],
    optionsAr: ["mutations and SNPs", "blood glucose", "body mass index", "fat accumulation"],
    correctAnswer: 0,
    explanation: "for the screening of mutations and single-nucleotide polymorphisms (SNPs).",
    explanationAr: "for the screening of mutations and single-nucleotide polymorphisms (SNPs)."
  },

  {
    id: 13,
    question: "The high sensitivity of DHPLC is combined with the accuracy of:",
    questionAr: "The high sensitivity of DHPLC is combined with the accuracy of:",
    type: 'multiple-choice',
    options: ["the heteroduplex analysis", "microarray scanning", "mass spectrometry", "annealing"],
    optionsAr: ["the heteroduplex analysis", "microarray scanning", "mass spectrometry", "annealing"],
    correctAnswer: 0,
    explanation: "combined with the accuracy of the heteroduplex analysis",
    explanationAr: "combined with the accuracy of the heteroduplex analysis"
  },

  {
    id: 14,
    question: "Sequencing DNA means determining the order of how many chemical building blocks?",
    questionAr: "Sequencing DNA means determining the order of how many chemical building blocks?",
    type: 'multiple-choice',
    options: ["20", "3", "2", "4"],
    optionsAr: ["20", "3", "2", "4"],
    correctAnswer: 3,
    explanation: "determining the order of the four chemical building blocks - called \"bases\"",
    explanationAr: "determining the order of the four chemical building blocks - called \"bases\""
  },

  {
    id: 15,
    question: "Adenine (A) always pairs with:",
    questionAr: "Adenine (A) always pairs with:",
    type: 'multiple-choice',
    options: ["cytosine (C)", "guanine (G)", "uracil (U)", "thymine (T)"],
    optionsAr: ["cytosine (C)", "guanine (G)", "uracil (U)", "thymine (T)"],
    correctAnswer: 3,
    explanation: "Adenine (A) always pairs with thymine (T)",
    explanationAr: "Adenine (A) always pairs with thymine (T)"
  },

  {
    id: 16,
    question: "The human genome contains about:",
    questionAr: "The human genome contains about:",
    type: 'multiple-choice',
    options: ["30 billion base pairs", "3 billion base pairs", "300 million base pairs", "3 million base pairs"],
    optionsAr: ["30 billion base pairs", "3 billion base pairs", "300 million base pairs", "3 million base pairs"],
    correctAnswer: 1,
    explanation: "The human genome contains about 3 billion base pairs",
    explanationAr: "The human genome contains about 3 billion base pairs"
  },

  {
    id: 17,
    question: "Sanger DNA sequencing reads how many DNA bases per reaction?",
    questionAr: "Sanger DNA sequencing reads how many DNA bases per reaction?",
    type: 'multiple-choice',
    options: ["10,000 - 4 million", "50 - 100", "100 - 5,000", "500 - 700"],
    optionsAr: ["10,000 - 4 million", "50 - 100", "100 - 5,000", "500 - 700"],
    correctAnswer: 3,
    explanation: "Sanger DNA sequencing: Sequence 500 - 700 DNA bases per reaction",
    explanationAr: "Sanger DNA sequencing: Sequence 500 - 700 DNA bases per reaction"
  },

  {
    id: 18,
    question: "Which is a single molecule DNA sequencing method?",
    questionAr: "Which is a single molecule DNA sequencing method?",
    type: 'multiple-choice',
    options: ["Sanger DNA sequencing", "Massively parallel DNA sequencing", "PCR", "Nanopore DNA sequencing"],
    optionsAr: ["Sanger DNA sequencing", "Massively parallel DNA sequencing", "PCR", "Nanopore DNA sequencing"],
    correctAnswer: 3,
    explanation: "Single molecule DNA sequencing: Nanopore DNA sequencing",
    explanationAr: "Single molecule DNA sequencing: Nanopore DNA sequencing"
  },

  {
    id: 19,
    question: "Massively parallel DNA sequencing reads how many DNA bases per reaction?",
    questionAr: "Massively parallel DNA sequencing reads how many DNA bases per reaction?",
    type: 'multiple-choice',
    options: ["10,000 - 4 million", "1 - 10", "500 - 700", "100 - 5,000"],
    optionsAr: ["10,000 - 4 million", "1 - 10", "500 - 700", "100 - 5,000"],
    correctAnswer: 3,
    explanation: "Massively parallel DNA sequencing: Sequence 100 - 5,000 DNA bases per reaction",
    explanationAr: "Massively parallel DNA sequencing: Sequence 100 - 5,000 DNA bases per reaction"
  },

  {
    id: 20,
    question: "DHPLC is one of the most versatile technologies for the analysis of genetic variations.",
    questionAr: "DHPLC is one of the most versatile technologies for the analysis of genetic variations.",
    type: 'true-false',
    options: ["True", "False"],
    optionsAr: ["True", "False"],
    correctAnswer: 0,
    explanation: "has emerged as one of the most versatile technologies for the analysis of genetic variations.",
    explanationAr: "has emerged as one of the most versatile technologies for the analysis of genetic variations."
  },

  {
    id: 21,
    question: "The high sensitivity of DHPLC allows applications such as the early detection of cancer.",
    questionAr: "The high sensitivity of DHPLC allows applications such as the early detection of cancer.",
    type: 'true-false',
    options: ["True", "False"],
    optionsAr: ["True", "False"],
    correctAnswer: 0,
    explanation: "e.g., the early detection of cancer.",
    explanationAr: "e.g., the early detection of cancer."
  },

  {
    id: 22,
    question: "Basic HPLC runs require very long training.",
    questionAr: "Basic HPLC runs require very long training.",
    type: 'true-false',
    options: ["True", "False"],
    optionsAr: ["True", "False"],
    correctAnswer: 1,
    explanation: "basic HPLC runs can be performed with minimal training.",
    explanationAr: "basic HPLC runs can be performed with minimal training."
  },

  {
    id: 23,
    question: "Cytosine (C) always pairs with thymine (T).",
    questionAr: "Cytosine (C) always pairs with thymine (T).",
    type: 'true-false',
    options: ["True", "False"],
    optionsAr: ["True", "False"],
    correctAnswer: 1,
    explanation: "cytosine (C) always pairs with guanine (G).",
    explanationAr: "cytosine (C) always pairs with guanine (G)."
  },

  {
    id: 24,
    question: "Sequence data can highlight changes in a gene that may cause disease.",
    questionAr: "Sequence data can highlight changes in a gene that may cause disease.",
    type: 'true-false',
    options: ["True", "False"],
    optionsAr: ["True", "False"],
    correctAnswer: 0,
    explanation: "sequence data can highlight changes in a gene that may cause disease.",
    explanationAr: "sequence data can highlight changes in a gene that may cause disease."
  },

  {
    id: 25,
    question: "DNA sequencing is used only in medicine.",
    questionAr: "DNA sequencing is used only in medicine.",
    type: 'true-false',
    options: ["True", "False"],
    optionsAr: ["True", "False"],
    correctAnswer: 1,
    explanation: "used in medicine ... food safety and sustainable agriculture ... protecting and improving the natural environment",
    explanationAr: "used in medicine ... food safety and sustainable agriculture ... protecting and improving the natural environment"
  },

]

// Part 4 - Microchip & PCR
export const quizPart4: Question[] = [

  {
    id: 1,
    question: "Nucleic acid molecules consist of many:",
    questionAr: "Nucleic acid molecules consist of many:",
    type: 'multiple-choice',
    options: ["fatty acids", "amino acids", "monosaccharides", "nucleotides linked in a long chain"],
    optionsAr: ["fatty acids", "amino acids", "monosaccharides", "nucleotides linked in a long chain"],
    correctAnswer: 3,
    explanation: "whose molecules consist of many nucleotides linked in a long chain.",
    explanationAr: "whose molecules consist of many nucleotides linked in a long chain."
  },

  {
    id: 2,
    question: "Which base is found in RNA instead of Thymine?",
    questionAr: "Which base is found in RNA instead of Thymine?",
    type: 'multiple-choice',
    options: ["Uracil", "Cytosine", "Guanine", "Adenine"],
    optionsAr: ["Uracil", "Cytosine", "Guanine", "Adenine"],
    correctAnswer: 0,
    explanation: "RNA Bases: Adenine, Uracil, Guanine, Cytosine",
    explanationAr: "RNA Bases: Adenine, Uracil, Guanine, Cytosine"
  },

  {
    id: 3,
    question: "The sugar in DNA is:",
    questionAr: "The sugar in DNA is:",
    type: 'multiple-choice',
    options: ["2'-deoxyribose", "ribose", "fructose", "glucose"],
    optionsAr: ["2'-deoxyribose", "ribose", "fructose", "glucose"],
    correctAnswer: 0,
    explanation: "DNA: 2'-deoxyribose — RNA: ribose",
    explanationAr: "DNA: 2'-deoxyribose — RNA: ribose"
  },

  {
    id: 4,
    question: "Nucleic acid extraction consists of three major processes:",
    questionAr: "Nucleic acid extraction consists of three major processes:",
    type: 'multiple-choice',
    options: ["denaturation, annealing, and extension", "sampling, scanning, and analysis", "isolation, purification, and concentration", "digestion, ionization, and detection"],
    optionsAr: ["denaturation, annealing, and extension", "sampling, scanning, and analysis", "isolation, purification, and concentration", "digestion, ionization, and detection"],
    correctAnswer: 2,
    explanation: "consists of three major processes: isolation, purification, and concentration.",
    explanationAr: "consists of three major processes: isolation, purification, and concentration."
  },

  {
    id: 5,
    question: "The Nucleic Acid Extractor is intended for:",
    questionAr: "The Nucleic Acid Extractor is intended for:",
    type: 'multiple-choice',
    options: ["extraction and purification of nucleic acid from clinical samples", "measuring m/z", "amplification of DNA", "separating proteins"],
    optionsAr: ["extraction and purification of nucleic acid from clinical samples", "measuring m/z", "amplification of DNA", "separating proteins"],
    correctAnswer: 0,
    explanation: "intended for the extraction and purification of nucleic acid from clinical samples.",
    explanationAr: "intended for the extraction and purification of nucleic acid from clinical samples."
  },

  {
    id: 6,
    question: "A DNA microarray is a solid surface containing:",
    questionAr: "A DNA microarray is a solid surface containing:",
    type: 'multiple-choice',
    options: ["immobilized glucose", "thousands of immobilized DNA probes", "a few free primers", "mobile proteins"],
    optionsAr: ["immobilized glucose", "thousands of immobilized DNA probes", "a few free primers", "mobile proteins"],
    correctAnswer: 1,
    explanation: "a solid surface containing thousands of immobilized DNA probes.",
    explanationAr: "a solid surface containing thousands of immobilized DNA probes."
  },

  {
    id: 7,
    question: "Labeled nucleic acid samples bind to complementary probes through:",
    questionAr: "Labeled nucleic acid samples bind to complementary probes through:",
    type: 'multiple-choice',
    options: ["chromatography", "ionization", "hybridization", "denaturation"],
    optionsAr: ["chromatography", "ionization", "hybridization", "denaturation"],
    correctAnswer: 2,
    explanation: "bind to complementary probes through hybridization",
    explanationAr: "bind to complementary probes through hybridization"
  },

  {
    id: 8,
    question: "In the microarray figure, a red spot means the target is present:",
    questionAr: "In the microarray figure, a red spot means the target is present:",
    type: 'multiple-choice',
    options: ["in neither cell", "in pathological cells only", "in normal cells only", "in both cells"],
    optionsAr: ["in neither cell", "in pathological cells only", "in normal cells only", "in both cells"],
    correctAnswer: 1,
    explanation: "Red: In pathological cells only",
    explanationAr: "Red: In pathological cells only"
  },

  {
    id: 9,
    question: "In the microarray figure, a yellow spot means:",
    questionAr: "In the microarray figure, a yellow spot means:",
    type: 'multiple-choice',
    options: ["In normal cells only", "Not present in cells", "In pathological cells only", "Present in both cells"],
    optionsAr: ["In normal cells only", "Not present in cells", "In pathological cells only", "Present in both cells"],
    correctAnswer: 3,
    explanation: "Yellow: Present in both cells",
    explanationAr: "Yellow: Present in both cells"
  },

  {
    id: 10,
    question: "Which component detects fluorescence signals from labeled targets?",
    questionAr: "Which component detects fluorescence signals from labeled targets?",
    type: 'multiple-choice',
    options: ["Thermal Block", "Microarray Scanner", "Spotter / Liquid Handler", "Microarray Slide"],
    optionsAr: ["Thermal Block", "Microarray Scanner", "Spotter / Liquid Handler", "Microarray Slide"],
    correctAnswer: 1,
    explanation: "Microarray Scanner: Detects fluorescence signals from labeled targets bound to the probes.",
    explanationAr: "Microarray Scanner: Detects fluorescence signals from labeled targets bound to the probes."
  },

  {
    id: 11,
    question: "Which is a limitation of DNA microarray?",
    questionAr: "Which is a limitation of DNA microarray?",
    type: 'multiple-choice',
    options: ["High-throughput analysis", "Relatively expensive", "Studies gene expression", "Analyzes thousands of targets"],
    optionsAr: ["High-throughput analysis", "Relatively expensive", "Studies gene expression", "Analyzes thousands of targets"],
    correctAnswer: 1,
    explanation: "Limitations: Relatively expensive. Requires specialized data analysis and bioinformatics.",
    explanationAr: "Limitations: Relatively expensive. Requires specialized data analysis and bioinformatics."
  },

  {
    id: 12,
    question: "Amplified segments of DNA are known as:",
    questionAr: "Amplified segments of DNA are known as:",
    type: 'multiple-choice',
    options: ["amplicons", "primers", "proteoforms", "probes"],
    optionsAr: ["amplicons", "primers", "proteoforms", "probes"],
    correctAnswer: 0,
    explanation: "Amplified segments of DNA are known as amplicons.",
    explanationAr: "Amplified segments of DNA are known as amplicons."
  },

  {
    id: 13,
    question: "The length of each oligonucleotide primer is:",
    questionAr: "The length of each oligonucleotide primer is:",
    type: 'multiple-choice',
    options: ["50–100 bases", "20–25 bases", "200–250 bases", "5–10 bases"],
    optionsAr: ["50–100 bases", "20–25 bases", "200–250 bases", "5–10 bases"],
    correctAnswer: 1,
    explanation: "a short )20–25 bases( pair of oligonucleotide primers",
    explanationAr: "a short )20–25 bases( pair of oligonucleotide primers"
  },

  {
    id: 14,
    question: "The denaturation step is accomplished by heating to about:",
    questionAr: "The denaturation step is accomplished by heating to about:",
    type: 'multiple-choice',
    options: ["55 °C", "95 °C", "37 °C", "72 °C"],
    optionsAr: ["55 °C", "95 °C", "37 °C", "72 °C"],
    correctAnswer: 1,
    explanation: "temperatures of about 95 °C )203 °F(.",
    explanationAr: "temperatures of about 95 °C )203 °F(."
  },

  {
    id: 15,
    question: "The annealing temperature is about:",
    questionAr: "The annealing temperature is about:",
    type: 'multiple-choice',
    options: ["72 °C", "25 °C", "55 °C", "95 °C"],
    optionsAr: ["72 °C", "25 °C", "55 °C", "95 °C"],
    correctAnswer: 2,
    explanation: "reduced to about 55 °C )131 °F( so that the primers can anneal to the template.",
    explanationAr: "reduced to about 55 °C )131 °F( so that the primers can anneal to the template."
  },

  {
    id: 16,
    question: "The extension (elongation) temperature is about:",
    questionAr: "The extension (elongation) temperature is about:",
    type: 'multiple-choice',
    options: ["95 °C", "100 °C", "72 °C", "55 °C"],
    optionsAr: ["95 °C", "100 °C", "72 °C", "55 °C"],
    correctAnswer: 2,
    explanation: "raised to about 72 °C )162 °F(",
    explanationAr: "raised to about 72 °C )162 °F("
  },

  {
    id: 17,
    question: "One PCR cycle lasts about:",
    questionAr: "One PCR cycle lasts about:",
    type: 'multiple-choice',
    options: ["thirty seconds only", "five minutes", "25 minutes", "one hour"],
    optionsAr: ["thirty seconds only", "five minutes", "25 minutes", "one hour"],
    correctAnswer: 1,
    explanation: "At the end of the cycle, which lasts about five minutes",
    explanationAr: "At the end of the cycle, which lasts about five minutes"
  },

  {
    id: 18,
    question: "Usually, how many cycles produce a sufficient amount of DNA?",
    questionAr: "Usually, how many cycles produce a sufficient amount of DNA?",
    type: 'multiple-choice',
    options: ["100", "50 to 60", "5 to 10", "25 to 30"],
    optionsAr: ["100", "50 to 60", "5 to 10", "25 to 30"],
    correctAnswer: 3,
    explanation: "Usually 25 to 30 cycles produce a sufficient amount of DNA.",
    explanationAr: "Usually 25 to 30 cycles produce a sufficient amount of DNA."
  },

  {
    id: 19,
    question: "Which is needed for the enzyme to work in the PCR mixture?",
    questionAr: "Which is needed for the enzyme to work in the PCR mixture?",
    type: 'multiple-choice',
    options: ["Chloroform", "NaCl", "MgCl2", "Phenol"],
    optionsAr: ["Chloroform", "NaCl", "MgCl2", "Phenol"],
    correctAnswer: 2,
    explanation: "MgCl2 )needed for the enzyme to work(",
    explanationAr: "MgCl2 )needed for the enzyme to work("
  },

  {
    id: 20,
    question: "Which part of the thermal cycler helps prevent condensation and reduces evaporation?",
    questionAr: "Which part of the thermal cycler helps prevent condensation and reduces evaporation?",
    type: 'multiple-choice',
    options: ["Heated Lid", "Thermal Block", "Control Panel", "Optical Detection System"],
    optionsAr: ["Heated Lid", "Thermal Block", "Control Panel", "Optical Detection System"],
    correctAnswer: 0,
    explanation: "Heated Lid: Helps prevent condensation inside the reaction tubes and reduces evaporation.",
    explanationAr: "Heated Lid: Helps prevent condensation inside the reaction tubes and reduces evaporation."
  },

  {
    id: 21,
    question: "The Optical Detection System is found in Real-Time PCR only.",
    questionAr: "The Optical Detection System is found in Real-Time PCR only.",
    type: 'true-false',
    options: ["True", "False"],
    optionsAr: ["True", "False"],
    correctAnswer: 0,
    explanation: "Optical Detection System )Real-Time PCR only(",
    explanationAr: "Optical Detection System )Real-Time PCR only("
  },

  {
    id: 22,
    question: "The number of DNA copies doubles after each cycle.",
    questionAr: "The number of DNA copies doubles after each cycle.",
    type: 'true-false',
    options: ["True", "False"],
    optionsAr: ["True", "False"],
    correctAnswer: 0,
    explanation: "The number of copies doubles after each cycle.",
    explanationAr: "The number of copies doubles after each cycle."
  },

  {
    id: 23,
    question: "The buffer creates the optimum pH for the enzyme.",
    questionAr: "The buffer creates the optimum pH for the enzyme.",
    type: 'true-false',
    options: ["True", "False"],
    optionsAr: ["True", "False"],
    correctAnswer: 0,
    explanation: "Buffer )creates the optimum pH for the enzyme(",
    explanationAr: "Buffer )creates the optimum pH for the enzyme("
  },

  {
    id: 24,
    question: "PCR in food analysis is used to detect pathogenic microorganisms, identify allergens and detect GMOs.",
    questionAr: "PCR in food analysis is used to detect pathogenic microorganisms, identify allergens and detect GMOs.",
    type: 'true-false',
    options: ["True", "False"],
    optionsAr: ["True", "False"],
    correctAnswer: 0,
    explanation: "detect pathogenic microorganisms, to identify allergens and to detect genetically modified organisms (GMOs).",
    explanationAr: "detect pathogenic microorganisms, to identify allergens and to detect genetically modified organisms (GMOs)."
  },

  {
    id: 25,
    question: "The PCR test cannot be automated.",
    questionAr: "The PCR test cannot be automated.",
    type: 'true-false',
    options: ["True", "False"],
    optionsAr: ["True", "False"],
    correctAnswer: 1,
    explanation: "it is very specific, sensitive, robust, fast, reliable, and what’s more, it can be automated.",
    explanationAr: "it is very specific, sensitive, robust, fast, reliable, and what’s more, it can be automated."
  },

]

// Part 5 - Mass Spectrometry & Bioinformatics
export const quizPart5: Question[] = [

  {
    id: 1,
    question: "Protein mass spectrometry is widely used to analyze biological samples for:",
    questionAr: "Protein mass spectrometry is widely used to analyze biological samples for:",
    type: 'multiple-choice',
    options: ["DNA amplification only", "nucleic acid extraction", "biomarker discovery, proteomics research, and clinical applications", "measuring BMI"],
    optionsAr: ["DNA amplification only", "nucleic acid extraction", "biomarker discovery, proteomics research, and clinical applications", "measuring BMI"],
    correctAnswer: 2,
    explanation: "for biomarker discovery, proteomics research, and clinical applications.",
    explanationAr: "for biomarker discovery, proteomics research, and clinical applications."
  },

  {
    id: 2,
    question: "Mass spectrometry has become a primary tool for:",
    questionAr: "Mass spectrometry has become a primary tool for:",
    type: 'multiple-choice',
    options: ["microscopy", "epigenetics only", "fermentation", "proteomics"],
    optionsAr: ["microscopy", "epigenetics only", "fermentation", "proteomics"],
    correctAnswer: 3,
    explanation: "mass spectrometry has become a primary tool for proteomics",
    explanationAr: "mass spectrometry has become a primary tool for proteomics"
  },

  {
    id: 3,
    question: "In the Bottom-up approach, proteins are cut into:",
    questionAr: "In the Bottom-up approach, proteins are cut into:",
    type: 'multiple-choice',
    options: ["intact proteins", "short proteolytic peptides", "nucleotides", "large peptide fragments"],
    optionsAr: ["intact proteins", "short proteolytic peptides", "nucleotides", "large peptide fragments"],
    correctAnswer: 1,
    explanation: "Bottom-up: Short proteolytic peptides",
    explanationAr: "Bottom-up: Short proteolytic peptides"
  },

  {
    id: 4,
    question: "The Middle-down approach works with polypeptides of:",
    questionAr: "The Middle-down approach works with polypeptides of:",
    type: 'multiple-choice',
    options: ["50-200 kDa", "5-20 kDa", "1-2 kDa", "100-500 kDa"],
    optionsAr: ["50-200 kDa", "5-20 kDa", "1-2 kDa", "100-500 kDa"],
    correctAnswer: 1,
    explanation: "Works with 5-20 kDa polypeptides.",
    explanationAr: "Works with 5-20 kDa polypeptides."
  },

  {
    id: 5,
    question: "Which approach analyzes intact proteins?",
    questionAr: "Which approach analyzes intact proteins?",
    type: 'multiple-choice',
    options: ["Top-down", "Bottom-up", "Middle-down", "PCR"],
    optionsAr: ["Top-down", "Bottom-up", "Middle-down", "PCR"],
    correctAnswer: 0,
    explanation: "Top-down: Intact proteins",
    explanationAr: "Top-down: Intact proteins"
  },

  {
    id: 6,
    question: "Which approach is more robust and higher throughput?",
    questionAr: "Which approach is more robust and higher throughput?",
    type: 'multiple-choice',
    options: ["Top-down", "Sanger", "Middle-down", "Bottom-up"],
    optionsAr: ["Top-down", "Sanger", "Middle-down", "Bottom-up"],
    correctAnswer: 3,
    explanation: "More robust and higher throughput (Bottom-up)",
    explanationAr: "More robust and higher throughput (Bottom-up)"
  },

  {
    id: 7,
    question: "Protein identification typically involves:",
    questionAr: "Protein identification typically involves:",
    type: 'multiple-choice',
    options: ["heating to 95 °C", "chemical or enzymatic digestion of proteins into peptides", "hybridization to probes", "reverse transcription"],
    optionsAr: ["heating to 95 °C", "chemical or enzymatic digestion of proteins into peptides", "hybridization to probes", "reverse transcription"],
    correctAnswer: 1,
    explanation: "chemical or enzymatic digestion of proteins into peptides",
    explanationAr: "chemical or enzymatic digestion of proteins into peptides"
  },

  {
    id: 8,
    question: "Post-translational modifications can be identified through changes in:",
    questionAr: "Post-translational modifications can be identified through changes in:",
    type: 'multiple-choice',
    options: ["blood glucose", "DNA sequence", "amino acid residue mass", "temperature"],
    optionsAr: ["blood glucose", "DNA sequence", "amino acid residue mass", "temperature"],
    correctAnswer: 2,
    explanation: "identified through changes in amino acid residue mass.",
    explanationAr: "identified through changes in amino acid residue mass."
  },

  {
    id: 9,
    question: "For glycan analysis, glycan moieties are released from:",
    questionAr: "For glycan analysis, glycan moieties are released from:",
    type: 'multiple-choice',
    options: ["starch", "lipoproteins", "glycoproteins", "nucleic acids"],
    optionsAr: ["starch", "lipoproteins", "glycoproteins", "nucleic acids"],
    correctAnswer: 2,
    explanation: "release glycan moieties from glycoproteins",
    explanationAr: "release glycan moieties from glycoproteins"
  },

  {
    id: 10,
    question: "Protein interactions are determined by:",
    questionAr: "Protein interactions are determined by:",
    type: 'multiple-choice',
    options: ["DNA sequencing", "affinity co-purification", "annealing", "centrifugation only"],
    optionsAr: ["DNA sequencing", "affinity co-purification", "annealing", "centrifugation only"],
    correctAnswer: 1,
    explanation: "determined by affinity co-purification of a specific target protein with any interacting proteins",
    explanationAr: "determined by affinity co-purification of a specific target protein with any interacting proteins"
  },

  {
    id: 11,
    question: "Mass spectrometry is useful for measuring the:",
    questionAr: "Mass spectrometry is useful for measuring the:",
    type: 'multiple-choice',
    options: ["optical density", "melting temperature", "mass-to-charge ratio (m/z)", "pH"],
    optionsAr: ["optical density", "melting temperature", "mass-to-charge ratio (m/z)", "pH"],
    correctAnswer: 2,
    explanation: "measuring the mass-to-charge ratio (m/z)",
    explanationAr: "measuring the mass-to-charge ratio (m/z)"
  },

  {
    id: 12,
    question: "m/z measurements can often be used to calculate:",
    questionAr: "m/z measurements can often be used to calculate:",
    type: 'multiple-choice',
    options: ["the BMI", "the number of cycles", "the retention time", "the exact molecular weight"],
    optionsAr: ["the BMI", "the number of cycles", "the retention time", "the exact molecular weight"],
    correctAnswer: 3,
    explanation: "calculate the exact molecular weight of the sample components",
    explanationAr: "calculate the exact molecular weight of the sample components"
  },

  {
    id: 13,
    question: "In the mass spectrometry diagram, the sample is ionized by the:",
    questionAr: "In the mass spectrometry diagram, the sample is ionized by the:",
    type: 'multiple-choice',
    options: ["Electron beam", "Data processor", "Magnet", "Detector"],
    optionsAr: ["Electron beam", "Data processor", "Magnet", "Detector"],
    correctAnswer: 0,
    explanation: "Electron beam — Accelerated ions",
    explanationAr: "Electron beam — Accelerated ions"
  },

  {
    id: 14,
    question: "In the diagram, the ion paths bend because of the:",
    questionAr: "In the diagram, the ion paths bend because of the:",
    type: 'multiple-choice',
    options: ["Sample vaporizer", "Gas injection point", "Magnetic field", "Detector"],
    optionsAr: ["Sample vaporizer", "Gas injection point", "Magnetic field", "Detector"],
    correctAnswer: 2,
    explanation: "Magnet — Magnetic field",
    explanationAr: "Magnet — Magnetic field"
  },

  {
    id: 15,
    question: "Bioinformatics combines skills and technologies from:",
    questionAr: "Bioinformatics combines skills and technologies from:",
    type: 'multiple-choice',
    options: ["physics and economics", "chemistry and history", "agriculture and law", "computer science and biology"],
    optionsAr: ["physics and economics", "chemistry and history", "agriculture and law", "computer science and biology"],
    correctAnswer: 3,
    explanation: "combines skills and technologies from computer science and biology",
    explanationAr: "combines skills and technologies from computer science and biology"
  },

  {
    id: 16,
    question: "Bioinformatics is especially useful in:",
    questionAr: "Bioinformatics is especially useful in:",
    type: 'multiple-choice',
    options: ["geology", "genomics", "food packaging", "sociology"],
    optionsAr: ["geology", "genomics", "food packaging", "sociology"],
    correctAnswer: 1,
    explanation: "One field where bioinformatics is especially useful is genomics",
    explanationAr: "One field where bioinformatics is especially useful is genomics"
  },

  {
    id: 17,
    question: "Clinical bioinformaticians work within a team including:",
    questionAr: "Clinical bioinformaticians work within a team including:",
    type: 'multiple-choice',
    options: ["farmers", "chefs", "clinical geneticists and laboratory scientists", "engineers and lawyers"],
    optionsAr: ["farmers", "chefs", "clinical geneticists and laboratory scientists", "engineers and lawyers"],
    correctAnswer: 2,
    explanation: "clinical geneticists and laboratory scientists",
    explanationAr: "clinical geneticists and laboratory scientists"
  },

  {
    id: 18,
    question: "WGS stands for:",
    questionAr: "WGS stands for:",
    type: 'multiple-choice',
    options: ["wide glucose screening", "whole genome sequencing", "whole genome staining", "whole gene staining"],
    optionsAr: ["wide glucose screening", "whole genome sequencing", "whole genome staining", "whole gene staining"],
    correctAnswer: 1,
    explanation: "whole genome sequencing (WGS)",
    explanationAr: "whole genome sequencing (WGS)"
  },

  {
    id: 19,
    question: "The benefit of bioinformatics to the pharma is:",
    questionAr: "The benefit of bioinformatics to the pharma is:",
    type: 'multiple-choice',
    options: ["Save time, save cost, make more $", "More staff", "Better science", "Better drug, better treatment"],
    optionsAr: ["Save time, save cost, make more $", "More staff", "Better science", "Better drug, better treatment"],
    correctAnswer: 0,
    explanation: "To the pharma: Save time, save cost, make more $",
    explanationAr: "To the pharma: Save time, save cost, make more $"
  },

  {
    id: 20,
    question: "The benefit of bioinformatics to the patient is better drug, better treatment.",
    questionAr: "The benefit of bioinformatics to the patient is better drug, better treatment.",
    type: 'true-false',
    options: ["True", "False"],
    optionsAr: ["True", "False"],
    correctAnswer: 0,
    explanation: "To the patient: Better drug, better treatment",
    explanationAr: "To the patient: Better drug, better treatment"
  },

  {
    id: 21,
    question: "The benefit of bioinformatics to the scientist is to save cost.",
    questionAr: "The benefit of bioinformatics to the scientist is to save cost.",
    type: 'true-false',
    options: ["True", "False"],
    optionsAr: ["True", "False"],
    correctAnswer: 1,
    explanation: "To the scientist: Better science",
    explanationAr: "To the scientist: Better science"
  },

  {
    id: 22,
    question: "The Top-down approach has higher throughput than the Bottom-up approach.",
    questionAr: "The Top-down approach has higher throughput than the Bottom-up approach.",
    type: 'true-false',
    options: ["True", "False"],
    optionsAr: ["True", "False"],
    correctAnswer: 1,
    explanation: "Top-down: Lower throughput",
    explanationAr: "Top-down: Lower throughput"
  },

  {
    id: 23,
    question: "Mass spectrometers can be used to quantify known compounds.",
    questionAr: "Mass spectrometers can be used to quantify known compounds.",
    type: 'true-false',
    options: ["True", "False"],
    optionsAr: ["True", "False"],
    correctAnswer: 0,
    explanation: "to quantify known compounds",
    explanationAr: "to quantify known compounds"
  },

  {
    id: 24,
    question: "Bioinformatics is a very old discipline.",
    questionAr: "Bioinformatics is a very old discipline.",
    type: 'true-false',
    options: ["True", "False"],
    optionsAr: ["True", "False"],
    correctAnswer: 1,
    explanation: "a relatively new and evolving discipline",
    explanationAr: "a relatively new and evolving discipline"
  },

  {
    id: 25,
    question: "Developing diagnostic tools and managing big data are part of bioinformatics.",
    questionAr: "Developing diagnostic tools and managing big data are part of bioinformatics.",
    type: 'true-false',
    options: ["True", "False"],
    optionsAr: ["True", "False"],
    correctAnswer: 0,
    explanation: "Computing, Managing big data, Collaborating and communicating, Problem-solving, Developing diagnostic tools",
    explanationAr: "Computing, Managing big data, Collaborating and communicating, Problem-solving, Developing diagnostic tools"
  },

]

// Part 6 - Nutrition and Obesity
export const quizPart6: Question[] = [

  {
    id: 1,
    question: "The WHO defines overweight and obesity as:",
    questionAr: "The WHO defines overweight and obesity as:",
    type: 'multiple-choice',
    options: ["loss of control of cell division", "low body weight", "abnormal or excessive fat accumulation that may impair health", "elevated blood glucose"],
    optionsAr: ["loss of control of cell division", "low body weight", "abnormal or excessive fat accumulation that may impair health", "elevated blood glucose"],
    correctAnswer: 2,
    explanation: "abnormal or excessive fat accumulation that may impair health",
    explanationAr: "abnormal or excessive fat accumulation that may impair health"
  },

  {
    id: 2,
    question: "Obesity is the consequence of excess accumulation of:",
    questionAr: "Obesity is the consequence of excess accumulation of:",
    type: 'multiple-choice',
    options: ["white adipose tissue (WAT)", "brown adipose tissue", "muscle tissue", "glycogen"],
    optionsAr: ["white adipose tissue (WAT)", "brown adipose tissue", "muscle tissue", "glycogen"],
    correctAnswer: 0,
    explanation: "excess white adipose tissue (WAT) accumulation",
    explanationAr: "excess white adipose tissue (WAT) accumulation"
  },

  {
    id: 3,
    question: "Obesity develops when:",
    questionAr: "Obesity develops when:",
    type: 'multiple-choice',
    options: ["protein intake is low", "energy intake exceeds energy expenditure", "intake equals expenditure", "energy expenditure exceeds intake"],
    optionsAr: ["protein intake is low", "energy intake exceeds energy expenditure", "intake equals expenditure", "energy expenditure exceeds intake"],
    correctAnswer: 1,
    explanation: "develops when energy intake exceeds energy expenditure.",
    explanationAr: "develops when energy intake exceeds energy expenditure."
  },

  {
    id: 4,
    question: "BMI is calculated as:",
    questionAr: "BMI is calculated as:",
    type: 'multiple-choice',
    options: ["weight multiplied by height", "weight divided by height", "height divided by weight", "weight (kg) divided by the square of height (m)"],
    optionsAr: ["weight multiplied by height", "weight divided by height", "height divided by weight", "weight (kg) divided by the square of height (m)"],
    correctAnswer: 3,
    explanation: "weight in kilograms divided by the square of the height in meters",
    explanationAr: "weight in kilograms divided by the square of the height in meters"
  },

  {
    id: 5,
    question: "Normal weight BMI is:",
    questionAr: "Normal weight BMI is:",
    type: 'multiple-choice',
    options: ["15–18.4", "25–29.9", "30–34.9", "18.5–24.9"],
    optionsAr: ["15–18.4", "25–29.9", "30–34.9", "18.5–24.9"],
    correctAnswer: 3,
    explanation: "normal weight if his/her BMI is 18.5–24.9 kg/m2",
    explanationAr: "normal weight if his/her BMI is 18.5–24.9 kg/m2"
  },

  {
    id: 6,
    question: "Overweight BMI is:",
    questionAr: "Overweight BMI is:",
    type: 'multiple-choice',
    options: ["30–34.9", "25–29.9", "35–40", "18.5–24.9"],
    optionsAr: ["30–34.9", "25–29.9", "35–40", "18.5–24.9"],
    correctAnswer: 1,
    explanation: "overweight if the BMI is 25–29.9",
    explanationAr: "overweight if the BMI is 25–29.9"
  },

  {
    id: 7,
    question: "A person is obese if BMI is:",
    questionAr: "A person is obese if BMI is:",
    type: 'multiple-choice',
    options: ["≥ 40", "≥ 27", "≥ 25", "≥ 30"],
    optionsAr: ["≥ 40", "≥ 27", "≥ 25", "≥ 30"],
    correctAnswer: 3,
    explanation: "obese if the (BMI) ≥ 30.",
    explanationAr: "obese if the (BMI) ≥ 30."
  },

  {
    id: 8,
    question: "In the BMI figure, underweight is:",
    questionAr: "In the BMI figure, underweight is:",
    type: 'multiple-choice',
    options: ["< 20", "< 24.9", "< 17", "< 18.5"],
    optionsAr: ["< 20", "< 24.9", "< 17", "< 18.5"],
    correctAnswer: 3,
    explanation: "UNDERWEIGHT < 18.5",
    explanationAr: "UNDERWEIGHT < 18.5"
  },

  {
    id: 9,
    question: "Which has convincing evidence for decreased risk of obesity?",
    questionAr: "Which has convincing evidence for decreased risk of obesity?",
    type: 'multiple-choice',
    options: ["Low glycemic index foods", "Increased eating frequency", "Regular physical activity", "Breast feeding"],
    optionsAr: ["Low glycemic index foods", "Increased eating frequency", "Regular physical activity", "Breast feeding"],
    correctAnswer: 2,
    explanation: "Convincing — Decreased risk: Regular physical activity; High dietary intake of dietary fiber",
    explanationAr: "Convincing — Decreased risk: Regular physical activity; High dietary intake of dietary fiber"
  },

  {
    id: 10,
    question: "Which has convincing evidence for increased risk of obesity?",
    questionAr: "Which has convincing evidence for increased risk of obesity?",
    type: 'multiple-choice',
    options: ["Large protein sizes", "Alcohol", "Adverse socioeconomic conditions", "Sedentary lifestyles"],
    optionsAr: ["Large protein sizes", "Alcohol", "Adverse socioeconomic conditions", "Sedentary lifestyles"],
    correctAnswer: 3,
    explanation: "Convincing — Increased risk: Sedentary lifestyles; High intake of energy-dense micronutrient-poor foods",
    explanationAr: "Convincing — Increased risk: Sedentary lifestyles; High intake of energy-dense micronutrient-poor foods"
  },

  {
    id: 11,
    question: "Breast feeding is classified as:",
    questionAr: "Breast feeding is classified as:",
    type: 'multiple-choice',
    options: ["possible, no relationship", "convincing, increased risk", "insufficient, increased risk", "probable, decreased risk"],
    optionsAr: ["possible, no relationship", "convincing, increased risk", "insufficient, increased risk", "probable, decreased risk"],
    correctAnswer: 3,
    explanation: "probable — Decreased risk: Breast feeding.",
    explanationAr: "probable — Decreased risk: Breast feeding."
  },

  {
    id: 12,
    question: "Which has \"no relationship\" with obesity (possible evidence)?",
    questionAr: "Which has \"no relationship\" with obesity (possible evidence)?",
    type: 'multiple-choice',
    options: ["Sedentary lifestyles", "Protein content of the diet", "Alcohol", "Low glycemic index foods"],
    optionsAr: ["Sedentary lifestyles", "Protein content of the diet", "Alcohol", "Low glycemic index foods"],
    correctAnswer: 1,
    explanation: "Possible — No relationship: Protein content of the diet.",
    explanationAr: "Possible — No relationship: Protein content of the diet."
  },

  {
    id: 13,
    question: "Alcohol is listed under which level of evidence?",
    questionAr: "Alcohol is listed under which level of evidence?",
    type: 'multiple-choice',
    options: ["insufficient", "possible", "convincing", "probable"],
    optionsAr: ["insufficient", "possible", "convincing", "probable"],
    correctAnswer: 0,
    explanation: "insufficient — Increased risk: Alcohol",
    explanationAr: "insufficient — Increased risk: Alcohol"
  },

  {
    id: 14,
    question: "Low glycemic index foods are classified as:",
    questionAr: "Low glycemic index foods are classified as:",
    type: 'multiple-choice',
    options: ["possible, decreased risk", "possible, increased risk", "probable, increased risk", "convincing, decreased risk"],
    optionsAr: ["possible, decreased risk", "possible, increased risk", "probable, increased risk", "convincing, decreased risk"],
    correctAnswer: 0,
    explanation: "Possible — Decreased risk: Low glycemic index foods",
    explanationAr: "Possible — Decreased risk: Low glycemic index foods"
  },

  {
    id: 15,
    question: "The \"DNA diet\" or gene diet depends on:",
    questionAr: "The \"DNA diet\" or gene diet depends on:",
    type: 'multiple-choice',
    options: ["food prices", "genetic testing", "age only", "blood pressure"],
    optionsAr: ["food prices", "genetic testing", "age only", "blood pressure"],
    correctAnswer: 1,
    explanation: "which depends on genetic testing",
    explanationAr: "which depends on genetic testing"
  },

  {
    id: 16,
    question: "In the Stanford study, those on a genetics-based diet lost approximately:",
    questionAr: "In the Stanford study, those on a genetics-based diet lost approximately:",
    type: 'multiple-choice',
    options: ["10.3 %", "2.3 %", "5.3 %", "15 %"],
    optionsAr: ["10.3 %", "2.3 %", "5.3 %", "15 %"],
    correctAnswer: 2,
    explanation: "lost approximately 5.3 % of their weight",
    explanationAr: "lost approximately 5.3 % of their weight"
  },

  {
    id: 17,
    question: "Those on a diet not linked to genetics lost about:",
    questionAr: "Those on a diet not linked to genetics lost about:",
    type: 'multiple-choice',
    options: ["0.5 %", "2.3 %", "5.3 %", "7 %"],
    optionsAr: ["0.5 %", "2.3 %", "5.3 %", "7 %"],
    correctAnswer: 1,
    explanation: "who lost about 2.3 % of their body weight.",
    explanationAr: "who lost about 2.3 % of their body weight."
  },

  {
    id: 18,
    question: "Professor Molly Bray is at the university of:",
    questionAr: "Professor Molly Bray is at the university of:",
    type: 'multiple-choice',
    options: ["Harvard", "Texas at Austin", "Oxford", "Stanford"],
    optionsAr: ["Harvard", "Texas at Austin", "Oxford", "Stanford"],
    correctAnswer: 1,
    explanation: "university of Texas at Austin",
    explanationAr: "university of Texas at Austin"
  },

  {
    id: 19,
    question: "Following a gene map diet alone, without physical activity, will not contribute to weight loss.",
    questionAr: "Following a gene map diet alone, without physical activity, will not contribute to weight loss.",
    type: 'true-false',
    options: ["True", "False"],
    optionsAr: ["True", "False"],
    correctAnswer: 0,
    explanation: "following a gene map diet alone will not contribute to weight loss and weight loss without practicing physical activity",
    explanationAr: "following a gene map diet alone will not contribute to weight loss and weight loss without practicing physical activity"
  },

  {
    id: 20,
    question: "BMI is the most commonly used measure of obesity.",
    questionAr: "BMI is the most commonly used measure of obesity.",
    type: 'true-false',
    options: ["True", "False"],
    optionsAr: ["True", "False"],
    correctAnswer: 0,
    explanation: "The most commonly used measure of obesity : It is the BMI",
    explanationAr: "The most commonly used measure of obesity : It is the BMI"
  },

  {
    id: 21,
    question: "Sugars-sweetened soft drinks and fruit juices decrease the risk of obesity.",
    questionAr: "Sugars-sweetened soft drinks and fruit juices decrease the risk of obesity.",
    type: 'true-false',
    options: ["True", "False"],
    optionsAr: ["True", "False"],
    correctAnswer: 1,
    explanation: "probable — Increased risk: High intake of sugars-sweetened soft drinks and fruit juices.",
    explanationAr: "probable — Increased risk: High intake of sugars-sweetened soft drinks and fruit juices."
  },

  {
    id: 22,
    question: "Dietary genetics may have a curative role in the future.",
    questionAr: "Dietary genetics may have a curative role in the future.",
    type: 'true-false',
    options: ["True", "False"],
    optionsAr: ["True", "False"],
    correctAnswer: 0,
    explanation: "dietary genetics may have a curative role in the future.",
    explanationAr: "dietary genetics may have a curative role in the future."
  },

  {
    id: 23,
    question: "Genetic testing provides information about genes related to metabolism and fat absorption.",
    questionAr: "Genetic testing provides information about genes related to metabolism and fat absorption.",
    type: 'true-false',
    options: ["True", "False"],
    optionsAr: ["True", "False"],
    correctAnswer: 0,
    explanation: "information about genes related to metabolism, fat absorption",
    explanationAr: "information about genes related to metabolism, fat absorption"
  },

  {
    id: 24,
    question: "High intake of dietary fiber increases the risk of obesity.",
    questionAr: "High intake of dietary fiber increases the risk of obesity.",
    type: 'true-false',
    options: ["True", "False"],
    optionsAr: ["True", "False"],
    correctAnswer: 1,
    explanation: "Convincing — Decreased risk: High dietary intake of non-starch polysaccharides )dietary fiber(",
    explanationAr: "Convincing — Decreased risk: High dietary intake of non-starch polysaccharides )dietary fiber("
  },

  {
    id: 25,
    question: "\"Rigid restraint/periodic disinhibition\" eating patterns are a possible increased risk.",
    questionAr: "\"Rigid restraint/periodic disinhibition\" eating patterns are a possible increased risk.",
    type: 'true-false',
    options: ["True", "False"],
    optionsAr: ["True", "False"],
    correctAnswer: 0,
    explanation: "Possible — Increased risk: “rigid restraint/periodic disinhibition” eating patterns",
    explanationAr: "Possible — Increased risk: “rigid restraint/periodic disinhibition” eating patterns"
  },

]

// Part 7 - Nutrition and Cancer
export const quizPart7: Question[] = [

  {
    id: 1,
    question: "Cancer is a disease in which:",
    questionAr: "Cancer is a disease in which:",
    type: 'multiple-choice',
    options: ["the normal control of cell division is lost", "nerves are damaged only", "fat accumulates", "blood glucose is elevated"],
    optionsAr: ["the normal control of cell division is lost", "nerves are damaged only", "fat accumulates", "blood glucose is elevated"],
    correctAnswer: 0,
    explanation: "a disease, in which the normal control of cell division is lost",
    explanationAr: "a disease, in which the normal control of cell division is lost"
  },

  {
    id: 2,
    question: "An individual cell multiplies inappropriately to form:",
    questionAr: "An individual cell multiplies inappropriately to form:",
    type: 'multiple-choice',
    options: ["an amplicon", "a secondary tumor first", "a plaque", "a primary tumor"],
    optionsAr: ["an amplicon", "a secondary tumor first", "a plaque", "a primary tumor"],
    correctAnswer: 3,
    explanation: "multiplies inappropriately to form a primary tumor.",
    explanationAr: "multiplies inappropriately to form a primary tumor."
  },

  {
    id: 3,
    question: "Tumor cells spreading through the body form:",
    questionAr: "Tumor cells spreading through the body form:",
    type: 'multiple-choice',
    options: ["probes", "metastases", "peptides", "amplicons"],
    optionsAr: ["probes", "metastases", "peptides", "amplicons"],
    correctAnswer: 1,
    explanation: "spread through the body and form metastases",
    explanationAr: "spread through the body and form metastases"
  },

  {
    id: 4,
    question: "What makes it difficult to define relationships between specific nutrient-related factors and cancer risk?",
    questionAr: "What makes it difficult to define relationships between specific nutrient-related factors and cancer risk?",
    type: 'multiple-choice',
    options: ["lack of patients", "high cost of food", "inaccuracies in estimating dietary intake", "absence of genes"],
    optionsAr: ["lack of patients", "high cost of food", "inaccuracies in estimating dietary intake", "absence of genes"],
    correctAnswer: 2,
    explanation: "inaccuracies in estimating dietary intake makes it difficult to define relationships",
    explanationAr: "inaccuracies in estimating dietary intake makes it difficult to define relationships"
  },

  {
    id: 5,
    question: "Compared with smoking, the effects of dietary molecules on cancer risk are usually:",
    questionAr: "Compared with smoking, the effects of dietary molecules on cancer risk are usually:",
    type: 'multiple-choice',
    options: ["equal", "small", "much larger", "absent"],
    optionsAr: ["equal", "small", "much larger", "absent"],
    correctAnswer: 1,
    explanation: "compared with smoking their effects are usually small.",
    explanationAr: "compared with smoking their effects are usually small."
  },

  {
    id: 6,
    question: "Around what proportion of cancer deaths are due to high BMI, low fruit and vegetable intake, lack of physical activity, tobacco and alcohol use?",
    questionAr: "Around what proportion of cancer deaths are due to high BMI, low fruit and vegetable intake, lack of physical activity, tobacco and alcohol use?",
    type: 'multiple-choice',
    options: ["two thirds", "one tenth", "one third", "one half"],
    optionsAr: ["two thirds", "one tenth", "one third", "one half"],
    correctAnswer: 2,
    explanation: "Around one third of cancer deaths",
    explanationAr: "Around one third of cancer deaths"
  },

  {
    id: 7,
    question: "Dietary factors account for approximately what percentage of cancer cases in industrialized countries?",
    questionAr: "Dietary factors account for approximately what percentage of cancer cases in industrialized countries?",
    type: 'multiple-choice',
    options: ["30 %", "50 %", "10 %", "70 %"],
    optionsAr: ["30 %", "50 %", "10 %", "70 %"],
    correctAnswer: 0,
    explanation: "approximately 30 % of cancer cases in industrialized countries",
    explanationAr: "approximately 30 % of cancer cases in industrialized countries"
  },

  {
    id: 8,
    question: "According to identical twin studies, the genetic risk to develop cancer at the same site is less than:",
    questionAr: "According to identical twin studies, the genetic risk to develop cancer at the same site is less than:",
    type: 'multiple-choice',
    options: ["10 %", "50 %", "70 %", "30 %"],
    optionsAr: ["10 %", "50 %", "70 %", "30 %"],
    correctAnswer: 0,
    explanation: "less than 10 %.",
    explanationAr: "less than 10 %."
  },

  {
    id: 9,
    question: "Cancer risk is mainly due to:",
    questionAr: "Cancer risk is mainly due to:",
    type: 'multiple-choice',
    options: ["primers", "genetic factors", "age only", "environmental factors affecting the epigenome"],
    optionsAr: ["primers", "genetic factors", "age only", "environmental factors affecting the epigenome"],
    correctAnswer: 3,
    explanation: "mainly due to environmental factors affecting the epigenome",
    explanationAr: "mainly due to environmental factors affecting the epigenome"
  },

  {
    id: 10,
    question: "Which has convincing evidence for decreased risk of cancer?",
    questionAr: "Which has convincing evidence for decreased risk of cancer?",
    type: 'multiple-choice',
    options: ["Fish", "Soya", "Fibre", "Physical activity (colon)"],
    optionsAr: ["Fish", "Soya", "Fibre", "Physical activity (colon)"],
    correctAnswer: 3,
    explanation: "Convincing — Decreased risk: Physical activity (colon)",
    explanationAr: "Convincing — Decreased risk: Physical activity (colon)"
  },

  {
    id: 11,
    question: "Aflatoxin increases the risk of cancer of the:",
    questionAr: "Aflatoxin increases the risk of cancer of the:",
    type: 'multiple-choice',
    options: ["colon", "liver", "stomach", "kidney"],
    optionsAr: ["colon", "liver", "stomach", "kidney"],
    correctAnswer: 1,
    explanation: "Aflatoxin (liver)",
    explanationAr: "Aflatoxin (liver)"
  },

  {
    id: 12,
    question: "Chinese-style salted fish is linked to cancer of the:",
    questionAr: "Chinese-style salted fish is linked to cancer of the:",
    type: 'multiple-choice',
    options: ["nasopharynx", "breast", "liver", "stomach"],
    optionsAr: ["nasopharynx", "breast", "liver", "stomach"],
    correctAnswer: 0,
    explanation: "Chinese-style salted fish (nasopharynx)",
    explanationAr: "Chinese-style salted fish (nasopharynx)"
  },

  {
    id: 13,
    question: "Preserved meat (probable) increases the risk of cancer of the:",
    questionAr: "Preserved meat (probable) increases the risk of cancer of the:",
    type: 'multiple-choice',
    options: ["larynx", "kidney", "endometrium", "colorectum"],
    optionsAr: ["larynx", "kidney", "endometrium", "colorectum"],
    correctAnswer: 3,
    explanation: "Preserved meat (colorectum)",
    explanationAr: "Preserved meat (colorectum)"
  },

  {
    id: 14,
    question: "Salt-preserved foods and salt increase the risk of cancer of the:",
    questionAr: "Salt-preserved foods and salt increase the risk of cancer of the:",
    type: 'multiple-choice',
    options: ["breast", "liver", "esophagus only", "stomach"],
    optionsAr: ["breast", "liver", "esophagus only", "stomach"],
    correctAnswer: 3,
    explanation: "Salt-preserved foods and salt (stomach)",
    explanationAr: "Salt-preserved foods and salt (stomach)"
  },

  {
    id: 15,
    question: "Which is a probable factor for decreased risk of breast cancer?",
    questionAr: "Which is a probable factor for decreased risk of breast cancer?",
    type: 'multiple-choice',
    options: ["Alcohol", "Animal fats", "Physical activity", "Aflatoxin"],
    optionsAr: ["Alcohol", "Animal fats", "Physical activity", "Aflatoxin"],
    correctAnswer: 2,
    explanation: "Probable — Decreased risk: Physical activity (breast)",
    explanationAr: "Probable — Decreased risk: Physical activity (breast)"
  },

  {
    id: 16,
    question: "Very hot drinks and food are linked to cancer of the:",
    questionAr: "Very hot drinks and food are linked to cancer of the:",
    type: 'multiple-choice',
    options: ["kidney", "liver", "oral cavity, pharynx, esophagus", "colon"],
    optionsAr: ["kidney", "liver", "oral cavity, pharynx, esophagus", "colon"],
    correctAnswer: 2,
    explanation: "Very hot (thermally) drinks and food )oral cavity, pharynx, esophagus(",
    explanationAr: "Very hot (thermally) drinks and food )oral cavity, pharynx, esophagus("
  },

  {
    id: 17,
    question: "Which is in the possible/insufficient group for increased risk?",
    questionAr: "Which is in the possible/insufficient group for increased risk?",
    type: 'multiple-choice',
    options: ["Preserved meat", "Nitrosamines", "Aflatoxin", "Alcohol"],
    optionsAr: ["Preserved meat", "Nitrosamines", "Aflatoxin", "Alcohol"],
    correctAnswer: 1,
    explanation: "Possible/insufficient — Increased risk: ... Nitrosamines",
    explanationAr: "Possible/insufficient — Increased risk: ... Nitrosamines"
  },

  {
    id: 18,
    question: "Cancer can arise from different tissues and organs, thus there are many forms of cancer.",
    questionAr: "Cancer can arise from different tissues and organs, thus there are many forms of cancer.",
    type: 'true-false',
    options: ["True", "False"],
    optionsAr: ["True", "False"],
    correctAnswer: 0,
    explanation: "Cancer can arise from different tissues and organs in the body, thus there are many different forms of cancer.",
    explanationAr: "Cancer can arise from different tissues and organs in the body, thus there are many different forms of cancer."
  },

  {
    id: 19,
    question: "Common variations in genes that regulate the metabolism of dietary molecules on their own cause significant cancer risk.",
    questionAr: "Common variations in genes that regulate the metabolism of dietary molecules on their own cause significant cancer risk.",
    type: 'true-false',
    options: ["True", "False"],
    optionsAr: ["True", "False"],
    correctAnswer: 1,
    explanation: "on their own do not cause any significant cancer risk",
    explanationAr: "on their own do not cause any significant cancer risk"
  },

  {
    id: 20,
    question: "Dietary molecules can both increase or reduce the cancer risk.",
    questionAr: "Dietary molecules can both increase or reduce the cancer risk.",
    type: 'true-false',
    options: ["True", "False"],
    optionsAr: ["True", "False"],
    correctAnswer: 0,
    explanation: "dietary molecules can both increase or reduce the cancer risk",
    explanationAr: "dietary molecules can both increase or reduce the cancer risk"
  },

  {
    id: 21,
    question: "According to the WHO, diet is one of the most important environmental factors contributing to cancer risk.",
    questionAr: "According to the WHO, diet is one of the most important environmental factors contributing to cancer risk.",
    type: 'true-false',
    options: ["True", "False"],
    optionsAr: ["True", "False"],
    correctAnswer: 0,
    explanation: "diet is one of the most important environmental factors contributing to cancer risk.",
    explanationAr: "diet is one of the most important environmental factors contributing to cancer risk."
  },

  {
    id: 22,
    question: "Many definite relationships between specific nutrient-related factors and cancer are established.",
    questionAr: "Many definite relationships between specific nutrient-related factors and cancer are established.",
    type: 'true-false',
    options: ["True", "False"],
    optionsAr: ["True", "False"],
    correctAnswer: 1,
    explanation: "only a few definite relationships ... are established.",
    explanationAr: "only a few definite relationships ... are established."
  },

  {
    id: 23,
    question: "Overweight and obesity are a convincing factor for increased risk of kidney cancer.",
    questionAr: "Overweight and obesity are a convincing factor for increased risk of kidney cancer.",
    type: 'true-false',
    options: ["True", "False"],
    optionsAr: ["True", "False"],
    correctAnswer: 0,
    explanation: "Overweight and obesity )esophagus, colorectum, breast in postmenopausal women, endometrium, kidney(",
    explanationAr: "Overweight and obesity )esophagus, colorectum, breast in postmenopausal women, endometrium, kidney("
  },

  {
    id: 24,
    question: "ω-3 Fatty acids are a convincing factor for decreased cancer risk.",
    questionAr: "ω-3 Fatty acids are a convincing factor for decreased cancer risk.",
    type: 'true-false',
    options: ["True", "False"],
    optionsAr: ["True", "False"],
    correctAnswer: 1,
    explanation: "Possible/insufficient — ω-3 Fatty acids",
    explanationAr: "Possible/insufficient — ω-3 Fatty acids"
  },

  {
    id: 25,
    question: "Unhealthy lifestyle such as smoking and high-fat diet may combine with gene variations to cause cancer risk.",
    questionAr: "Unhealthy lifestyle such as smoking and high-fat diet may combine with gene variations to cause cancer risk.",
    type: 'true-false',
    options: ["True", "False"],
    optionsAr: ["True", "False"],
    correctAnswer: 0,
    explanation: "in combination with an unhealthy lifestyle, such as smoking, and high-fat diet, they may do so.",
    explanationAr: "in combination with an unhealthy lifestyle, such as smoking, and high-fat diet, they may do so."
  },

]

// Part 8 - Emphasized Questions
export const quizPart8: Question[] = [

  {
    id: 1,
    question: "Which field investigates the interactions between dietary nutrients/bioactive compounds and the human genome?",
    questionAr: "Which field investigates the interactions between dietary nutrients/bioactive compounds and the human genome?",
    type: 'multiple-choice',
    options: ["Molecular Nutrition", "Bioinformatics", "Metabolomics", "Proteomics"],
    optionsAr: ["Molecular Nutrition", "Bioinformatics", "Metabolomics", "Proteomics"],
    correctAnswer: 0,
    explanation: "Molecular Nutrition is an integrative scientific field that investigates the interactions between dietary nutrients/bioactive compounds and the human genome",
    explanationAr: "Molecular Nutrition is an integrative scientific field that investigates the interactions between dietary nutrients/bioactive compounds and the human genome"
  },

  {
    id: 2,
    question: "The molecular gene level of Omics is:",
    questionAr: "The molecular gene level of Omics is:",
    type: 'multiple-choice',
    options: ["metabolomics", "phosphoproteomics", "proteomics", "genomics"],
    optionsAr: ["metabolomics", "phosphoproteomics", "proteomics", "genomics"],
    correctAnswer: 3,
    explanation: "the molecular gene level (“genomics”)",
    explanationAr: "the molecular gene level (“genomics”)"
  },

  {
    id: 3,
    question: "Both Genes and Nutrients arrows lead to:",
    questionAr: "Both Genes and Nutrients arrows lead to:",
    type: 'multiple-choice',
    options: ["Bioinformatics", "Molecular Nutrition \"Nutrient-Gene Interaction\"", "Gene Therapy", "Omics only"],
    optionsAr: ["Bioinformatics", "Molecular Nutrition \"Nutrient-Gene Interaction\"", "Gene Therapy", "Omics only"],
    correctAnswer: 1,
    explanation: "Molecular Nutrition “Nutrient-Gene Interaction”",
    explanationAr: "Molecular Nutrition “Nutrient-Gene Interaction”"
  },

  {
    id: 4,
    question: "Epigenomics links our genetics with the external environmental factors that affect them.",
    questionAr: "Epigenomics links our genetics with the external environmental factors that affect them.",
    type: 'true-false',
    options: ["True", "False"],
    optionsAr: ["True", "False"],
    correctAnswer: 0,
    explanation: "It is a science that links our genetics with the external environmental factors that affect them.",
    explanationAr: "It is a science that links our genetics with the external environmental factors that affect them."
  },

  {
    id: 5,
    question: "Lactase persistence/intolerance mutations are an example of:",
    questionAr: "Lactase persistence/intolerance mutations are an example of:",
    type: 'multiple-choice',
    options: ["Nutrigenomics", "Metabolomics", "Nutrigenetics", "Epigenomics"],
    optionsAr: ["Nutrigenomics", "Metabolomics", "Nutrigenetics", "Epigenomics"],
    correctAnswer: 2,
    explanation: "MTHFR gene variants affecting Folate metabolism; Lactase persistence/intolerance mutations.",
    explanationAr: "MTHFR gene variants affecting Folate metabolism; Lactase persistence/intolerance mutations."
  },

  {
    id: 6,
    question: "Resveratrol is obtained from:",
    questionAr: "Resveratrol is obtained from:",
    type: 'multiple-choice',
    options: ["Turmeric", "Fish", "Grapes", "Broccoli"],
    optionsAr: ["Turmeric", "Fish", "Grapes", "Broccoli"],
    correctAnswer: 2,
    explanation: "Curcumin (Turmeric) & Resveratrol (Grapes)",
    explanationAr: "Curcumin (Turmeric) & Resveratrol (Grapes)"
  },

  {
    id: 7,
    question: "Cancer is a disease in which the normal control of cell division is lost.",
    questionAr: "Cancer is a disease in which the normal control of cell division is lost.",
    type: 'true-false',
    options: ["True", "False"],
    optionsAr: ["True", "False"],
    correctAnswer: 0,
    explanation: "the normal control of cell division is lost",
    explanationAr: "the normal control of cell division is lost"
  },

  {
    id: 8,
    question: "The genetic risk to develop cancer at the same site in identical twins is more than 50 %.",
    questionAr: "The genetic risk to develop cancer at the same site in identical twins is more than 50 %.",
    type: 'true-false',
    options: ["True", "False"],
    optionsAr: ["True", "False"],
    correctAnswer: 1,
    explanation: "is less than 10 %.",
    explanationAr: "is less than 10 %."
  },

  {
    id: 9,
    question: "\"Abnormal or excessive fat accumulation that may impair health\" is the definition of:",
    questionAr: "\"Abnormal or excessive fat accumulation that may impair health\" is the definition of:",
    type: 'multiple-choice',
    options: ["cancer", "neuropathy", "diabetes", "overweight and obesity"],
    optionsAr: ["cancer", "neuropathy", "diabetes", "overweight and obesity"],
    correctAnswer: 3,
    explanation: "The WHO defines overweight and obesity as “abnormal or excessive fat accumulation that may impair health”.",
    explanationAr: "The WHO defines overweight and obesity as “abnormal or excessive fat accumulation that may impair health”."
  },

  {
    id: 10,
    question: "The diet that focuses on genes that play a role in weight gain is called:",
    questionAr: "The diet that focuses on genes that play a role in weight gain is called:",
    type: 'multiple-choice',
    options: ["low glycemic diet", "keto diet", "DNA diet", "DASH diet"],
    optionsAr: ["low glycemic diet", "keto diet", "DNA diet", "DASH diet"],
    correctAnswer: 2,
    explanation: "the diet known as the “DNA diet” or gene diet",
    explanationAr: "the diet known as the “DNA diet” or gene diet"
  },

  {
    id: 11,
    question: "Which type of diabetes needs insulin immediately?",
    questionAr: "Which type of diabetes needs insulin immediately?",
    type: 'multiple-choice',
    options: ["Gestational only", "Type 1", "Type 2", "none"],
    optionsAr: ["Gestational only", "Type 1", "Type 2", "none"],
    correctAnswer: 1,
    explanation: "Type 1: Immediate need for insulin",
    explanationAr: "Type 1: Immediate need for insulin"
  },

  {
    id: 12,
    question: "Which type can utilize other medications instead of or in addition to insulin?",
    questionAr: "Which type can utilize other medications instead of or in addition to insulin?",
    type: 'multiple-choice',
    options: ["Type 1", "none", "both only in children", "Type 2"],
    optionsAr: ["Type 1", "none", "both only in children", "Type 2"],
    correctAnswer: 3,
    explanation: "Type 2: Can utilize other medications instead of or in addition to insulin",
    explanationAr: "Type 2: Can utilize other medications instead of or in addition to insulin"
  },

  {
    id: 13,
    question: "In T1D the body can no longer produce insulin.",
    questionAr: "In T1D the body can no longer produce insulin.",
    type: 'true-false',
    options: ["True", "False"],
    optionsAr: ["True", "False"],
    correctAnswer: 0,
    explanation: "the body can no longer produce insulin",
    explanationAr: "the body can no longer produce insulin"
  },

  {
    id: 14,
    question: "In neuropathy, loss of feeling is dangerous because:",
    questionAr: "In neuropathy, loss of feeling is dangerous because:",
    type: 'multiple-choice',
    options: ["kidneys fail", "vision is lost", "glucose falls", "even small injuries will be unnoticed"],
    optionsAr: ["kidneys fail", "vision is lost", "glucose falls", "even small injuries will be unnoticed"],
    correctAnswer: 3,
    explanation: "even small injuries will be unnoticed, leading to ulcerations",
    explanationAr: "even small injuries will be unnoticed, leading to ulcerations"
  },

  {
    id: 15,
    question: "Insulin resistance increases the translocation of GLUT-4 to the cell membrane.",
    questionAr: "Insulin resistance increases the translocation of GLUT-4 to the cell membrane.",
    type: 'true-false',
    options: ["True", "False"],
    optionsAr: ["True", "False"],
    correctAnswer: 1,
    explanation: "impaired translocation of GLUT-4 glucose transporters to the cell membrane.",
    explanationAr: "impaired translocation of GLUT-4 glucose transporters to the cell membrane."
  },

  {
    id: 16,
    question: "In HPLC the circles filling the column represent the:",
    questionAr: "In HPLC the circles filling the column represent the:",
    type: 'multiple-choice',
    options: ["Mobile Phase", "Mixture", "Detector", "Stationary Phase"],
    optionsAr: ["Mobile Phase", "Mixture", "Detector", "Stationary Phase"],
    correctAnswer: 3,
    explanation: "Stationary Phase",
    explanationAr: "Stationary Phase"
  },

  {
    id: 17,
    question: "HPLC is accurate and highly reproducible.",
    questionAr: "HPLC is accurate and highly reproducible.",
    type: 'true-false',
    options: ["True", "False"],
    optionsAr: ["True", "False"],
    correctAnswer: 0,
    explanation: "accurate and highly reproducible.",
    explanationAr: "accurate and highly reproducible."
  },

  {
    id: 18,
    question: "Complexity is one of the advantages of HPLC.",
    questionAr: "Complexity is one of the advantages of HPLC.",
    type: 'true-false',
    options: ["True", "False"],
    optionsAr: ["True", "False"],
    correctAnswer: 1,
    explanation: "Disadvantages Of HPLC: 1-Cost. 2-Complexity.",
    explanationAr: "Disadvantages Of HPLC: 1-Cost. 2-Complexity."
  },

  {
    id: 19,
    question: "Which is an advantage of DNA microarray?",
    questionAr: "Which is an advantage of DNA microarray?",
    type: 'multiple-choice',
    options: ["High-throughput analysis of thousands of genetic targets in one experiment", "Relatively expensive", "Requires bioinformatics", "Requires specialized data analysis"],
    optionsAr: ["High-throughput analysis of thousands of genetic targets in one experiment", "Relatively expensive", "Requires bioinformatics", "Requires specialized data analysis"],
    correctAnswer: 0,
    explanation: "High-throughput analysis of thousands of genetic targets in one experiment.",
    explanationAr: "High-throughput analysis of thousands of genetic targets in one experiment."
  },

  {
    id: 20,
    question: "Which component deposits probes or handles samples accurately?",
    questionAr: "Which component deposits probes or handles samples accurately?",
    type: 'multiple-choice',
    options: ["Spotter / Liquid Handler", "Microarray Slide", "Heated Lid", "Microarray Scanner"],
    optionsAr: ["Spotter / Liquid Handler", "Microarray Slide", "Heated Lid", "Microarray Scanner"],
    correctAnswer: 0,
    explanation: "Spotter / Liquid Handler: Deposits probes or handles samples accurately",
    explanationAr: "Spotter / Liquid Handler: Deposits probes or handles samples accurately"
  },

  {
    id: 21,
    question: "The correct order of PCR steps is:",
    questionAr: "The correct order of PCR steps is:",
    type: 'multiple-choice',
    options: ["Denaturation, Annealing, Elongation", "Elongation, Annealing, Denaturation", "Denaturation, Elongation, Annealing", "Annealing, Denaturation, Elongation"],
    optionsAr: ["Denaturation, Annealing, Elongation", "Elongation, Annealing, Denaturation", "Denaturation, Elongation, Annealing", "Annealing, Denaturation, Elongation"],
    correctAnswer: 0,
    explanation: "1 Denaturation, 2 Annealing, 3 Elongation",
    explanationAr: "1 Denaturation, 2 Annealing, 3 Elongation"
  },

  {
    id: 22,
    question: "131 °F in PCR corresponds to which step?",
    questionAr: "131 °F in PCR corresponds to which step?",
    type: 'multiple-choice',
    options: ["Extension", "Final storage", "Denaturation", "Annealing"],
    optionsAr: ["Extension", "Final storage", "Denaturation", "Annealing"],
    correctAnswer: 3,
    explanation: "about 55 °C )131 °F(",
    explanationAr: "about 55 °C )131 °F("
  },

  {
    id: 23,
    question: "203 °F in PCR corresponds to which step?",
    questionAr: "203 °F in PCR corresponds to which step?",
    type: 'multiple-choice',
    options: ["Annealing", "Extension", "none", "Denaturation"],
    optionsAr: ["Annealing", "Extension", "none", "Denaturation"],
    correctAnswer: 3,
    explanation: "about 95 °C )203 °F(",
    explanationAr: "about 95 °C )203 °F("
  },

  {
    id: 24,
    question: "Which enzyme begins adding nucleotides onto the ends of the annealed primers?",
    questionAr: "Which enzyme begins adding nucleotides onto the ends of the annealed primers?",
    type: 'multiple-choice',
    options: ["amylase", "lactase", "DNA polymerase", "ligase"],
    optionsAr: ["amylase", "lactase", "DNA polymerase", "ligase"],
    correctAnswer: 2,
    explanation: "the DNA polymerase begins adding nucleotides onto the ends of the annealed primers.",
    explanationAr: "the DNA polymerase begins adding nucleotides onto the ends of the annealed primers."
  },

  {
    id: 25,
    question: "Which holds PCR tubes and rapidly changes the temperature?",
    questionAr: "Which holds PCR tubes and rapidly changes the temperature?",
    type: 'multiple-choice',
    options: ["Optical Detection System", "Heated Lid", "Control Panel", "Thermal Block"],
    optionsAr: ["Optical Detection System", "Heated Lid", "Control Panel", "Thermal Block"],
    correctAnswer: 3,
    explanation: "Thermal Block: Holds PCR tubes and rapidly changes the temperature during amplification cycles.",
    explanationAr: "Thermal Block: Holds PCR tubes and rapidly changes the temperature during amplification cycles."
  },

  {
    id: 26,
    question: "Which allows the user to program temperatures, incubation times and number of cycles?",
    questionAr: "Which allows the user to program temperatures, incubation times and number of cycles?",
    type: 'multiple-choice',
    options: ["Control Panel and Display", "Thermal Block", "Heated Lid", "Optical Detection System"],
    optionsAr: ["Control Panel and Display", "Thermal Block", "Heated Lid", "Optical Detection System"],
    correctAnswer: 0,
    explanation: "Allows the user to program temperatures, incubation times, and the number of PCR cycles.",
    explanationAr: "Allows the user to program temperatures, incubation times, and the number of PCR cycles."
  },

  {
    id: 27,
    question: "Mass spectrometers can identify unknown compounds via:",
    questionAr: "Mass spectrometers can identify unknown compounds via:",
    type: 'multiple-choice',
    options: ["color change", "molecular weight determination", "hybridization", "PCR cycles"],
    optionsAr: ["color change", "molecular weight determination", "hybridization", "PCR cycles"],
    correctAnswer: 1,
    explanation: "identify unknown compounds via molecular weight determination",
    explanationAr: "identify unknown compounds via molecular weight determination"
  },

]

// Part 9 - Picture Questions
export const quizPart9: Question[] = [

  {
    id: 1,
    question: "Write the name of part 1 in the image: ________.",
    questionAr: "Write the name of part 1 in the image: ________.",
    type: 'fill-blank',
    options: ["Mobile phase"],
    optionsAr: ["Mobile phase"],
    correctAnswer: 0,
    explanation: "Mobile phase",
    explanationAr: "Mobile phase",
    image: "/questions/q1.jpg"
  },

  {
    id: 2,
    question: "Write the name of part 2 in the image: ________.",
    questionAr: "Write the name of part 2 in the image: ________.",
    type: 'fill-blank',
    options: ["Pump"],
    optionsAr: ["Pump"],
    correctAnswer: 0,
    explanation: "Pump (Solvent Delivery): delivers the solvent",
    explanationAr: "Pump (Solvent Delivery): delivers the solvent",
    image: "/questions/q1.jpg"
  },

  {
    id: 3,
    question: "Write the name of part 3 in the image: ________.",
    questionAr: "Write the name of part 3 in the image: ________.",
    type: 'fill-blank',
    options: ["Injector"],
    optionsAr: ["Injector"],
    correctAnswer: 0,
    explanation: "Injector (Sample Injection)",
    explanationAr: "Injector (Sample Injection)",
    image: "/questions/q1.jpg"
  },

  {
    id: 4,
    question: "Write the name of part 4 in the image: ________.",
    questionAr: "Write the name of part 4 in the image: ________.",
    type: 'fill-blank',
    options: ["Column"],
    optionsAr: ["Column"],
    correctAnswer: 0,
    explanation: "Column (Separation)",
    explanationAr: "Column (Separation)",
    image: "/questions/q1.jpg"
  },

  {
    id: 5,
    question: "Write the name of part 5 in the image: ________.",
    questionAr: "Write the name of part 5 in the image: ________.",
    type: 'fill-blank',
    options: ["Detector"],
    optionsAr: ["Detector"],
    correctAnswer: 0,
    explanation: "Detector",
    explanationAr: "Detector",
    image: "/questions/q1.jpg"
  },

  {
    id: 6,
    question: "Write the name of part 6 in the image: ________.",
    questionAr: "Write the name of part 6 in the image: ________.",
    type: 'fill-blank',
    options: ["Data Processor"],
    optionsAr: ["Data Processor"],
    correctAnswer: 0,
    explanation: "Data Processor",
    explanationAr: "Data Processor",
    image: "/questions/q1.jpg"
  },

  {
    id: 7,
    question: "Write the name of part 7 in the image: ________.",
    questionAr: "Write the name of part 7 in the image: ________.",
    type: 'fill-blank',
    options: ["HPLC"],
    optionsAr: ["HPLC"],
    correctAnswer: 0,
    explanation: "Device name: HPLC - High-Performance Liquid Chromatography is a separation technique",
    explanationAr: "Device name: HPLC - High-Performance Liquid Chromatography is a separation technique",
    image: "/questions/q1.jpg"
  },

  {
    id: 8,
    question: "Write the name of part 1 in the image: ________.",
    questionAr: "Write the name of part 1 in the image: ________.",
    type: 'fill-blank',
    options: ["Mixture"],
    optionsAr: ["Mixture"],
    correctAnswer: 0,
    explanation: "Mixture (a + b + c)",
    explanationAr: "Mixture (a + b + c)",
    image: "/questions/q2.jpg"
  },

  {
    id: 9,
    question: "Write the name of part 2 in the image: ________.",
    questionAr: "Write the name of part 2 in the image: ________.",
    type: 'fill-blank',
    options: ["Stationary Phase"],
    optionsAr: ["Stationary Phase"],
    correctAnswer: 0,
    explanation: "Stationary Phase",
    explanationAr: "Stationary Phase",
    image: "/questions/q2.jpg"
  },

  {
    id: 10,
    question: "Write the name of part 3 in the image: ________.",
    questionAr: "Write the name of part 3 in the image: ________.",
    type: 'fill-blank',
    options: ["Mobile Phase"],
    optionsAr: ["Mobile Phase"],
    correctAnswer: 0,
    explanation: "Mobile Phase",
    explanationAr: "Mobile Phase",
    image: "/questions/q2.jpg"
  },

  {
    id: 11,
    question: "Write the name of part 4 in the image: ________.",
    questionAr: "Write the name of part 4 in the image: ________.",
    type: 'fill-blank',
    options: ["Column"],
    optionsAr: ["Column"],
    correctAnswer: 0,
    explanation: "Column",
    explanationAr: "Column",
    image: "/questions/q2.jpg"
  },

  {
    id: 12,
    question: "Write the name of part 1 in the image: ________.",
    questionAr: "Write the name of part 1 in the image: ________.",
    type: 'fill-blank',
    options: ["Sanger DNA sequencing"],
    optionsAr: ["Sanger DNA sequencing"],
    correctAnswer: 0,
    explanation: "Sanger DNA sequencing: Sequence 500 - 700 DNA bases per reaction",
    explanationAr: "Sanger DNA sequencing: Sequence 500 - 700 DNA bases per reaction",
    image: "/questions/q3.jpg"
  },

  {
    id: 13,
    question: "Write the name of part 2 in the image: ________.",
    questionAr: "Write the name of part 2 in the image: ________.",
    type: 'fill-blank',
    options: ["Massively parallel DNA sequencing"],
    optionsAr: ["Massively parallel DNA sequencing"],
    correctAnswer: 0,
    explanation: "Massively parallel DNA sequencing: Sequence 100 - 5,000 DNA bases per reaction",
    explanationAr: "Massively parallel DNA sequencing: Sequence 100 - 5,000 DNA bases per reaction",
    image: "/questions/q3.jpg"
  },

  {
    id: 14,
    question: "Write the name of part 3 in the image: ________.",
    questionAr: "Write the name of part 3 in the image: ________.",
    type: 'fill-blank',
    options: ["Nanopore DNA sequencing"],
    optionsAr: ["Nanopore DNA sequencing"],
    correctAnswer: 0,
    explanation: "Nanopore DNA sequencing: Single molecule DNA sequencing",
    explanationAr: "Nanopore DNA sequencing: Single molecule DNA sequencing",
    image: "/questions/q3.jpg"
  },

  {
    id: 15,
    question: "Write the name of part 1 in the image: ________.",
    questionAr: "Write the name of part 1 in the image: ________.",
    type: 'fill-blank',
    options: ["DNA Microarray"],
    optionsAr: ["DNA Microarray"],
    correctAnswer: 0,
    explanation: "DNA Microarray: Components and Workflow",
    explanationAr: "DNA Microarray: Components and Workflow",
    image: "/questions/q4.jpg"
  },

  {
    id: 16,
    question: "Write the name of part 2 in the image: ________.",
    questionAr: "Write the name of part 2 in the image: ________.",
    type: 'fill-blank',
    options: ["Glass Slide"],
    optionsAr: ["Glass Slide"],
    correctAnswer: 0,
    explanation: "Glass Slide: A solid support",
    explanationAr: "Glass Slide: A solid support",
    image: "/questions/q4.jpg"
  },

  {
    id: 17,
    question: "Write the name of part 3 in the image: ________.",
    questionAr: "Write the name of part 3 in the image: ________.",
    type: 'fill-blank',
    options: ["DNA Probes"],
    optionsAr: ["DNA Probes"],
    correctAnswer: 0,
    explanation: "DNA Probes: short DNA sequences immobilized at specific spots",
    explanationAr: "DNA Probes: short DNA sequences immobilized at specific spots",
    image: "/questions/q4.jpg"
  },

  {
    id: 18,
    question: "Write the name of part 4 in the image: ________.",
    questionAr: "Write the name of part 4 in the image: ________.",
    type: 'fill-blank',
    options: ["Fluorescent Signal"],
    optionsAr: ["Fluorescent Signal"],
    correctAnswer: 0,
    explanation: "Fluorescent Signal: indicates hybridization",
    explanationAr: "Fluorescent Signal: indicates hybridization",
    image: "/questions/q4.jpg"
  },

  {
    id: 19,
    question: "Write the name of part 5 in the image: ________.",
    questionAr: "Write the name of part 5 in the image: ________.",
    type: 'fill-blank',
    options: ["Microarray Scanner"],
    optionsAr: ["Microarray Scanner"],
    correctAnswer: 0,
    explanation: "Microarray Scanner: Reads the fluorescence signals from the slide",
    explanationAr: "Microarray Scanner: Reads the fluorescence signals from the slide",
    image: "/questions/q4.jpg"
  },

  {
    id: 20,
    question: "Write the name of part 6 in the image: ________.",
    questionAr: "Write the name of part 6 in the image: ________.",
    type: 'fill-blank',
    options: ["Computer Software"],
    optionsAr: ["Computer Software"],
    correctAnswer: 0,
    explanation: "Computer Software: Processes and visualizes the data",
    explanationAr: "Computer Software: Processes and visualizes the data",
    image: "/questions/q4.jpg"
  },

  {
    id: 21,
    question: "Write the name of part 1 in the image: ________.",
    questionAr: "Write the name of part 1 in the image: ________.",
    type: 'fill-blank',
    options: ["DNA primer"],
    optionsAr: ["DNA primer"],
    correctAnswer: 0,
    explanation: "DNA primer",
    explanationAr: "DNA primer",
    image: "/questions/q5.jpg"
  },

  {
    id: 22,
    question: "Write the name of part 2 in the image: ________.",
    questionAr: "Write the name of part 2 in the image: ________.",
    type: 'fill-blank',
    options: ["Nucleotide"],
    optionsAr: ["Nucleotide"],
    correctAnswer: 0,
    explanation: "Nucleotide",
    explanationAr: "Nucleotide",
    image: "/questions/q5.jpg"
  },

  {
    id: 23,
    question: "Write the name of part 3 in the image: ________.",
    questionAr: "Write the name of part 3 in the image: ________.",
    type: 'fill-blank',
    options: ["Denaturation"],
    optionsAr: ["Denaturation"],
    correctAnswer: 0,
    explanation: "Denaturation: about 95 °C",
    explanationAr: "Denaturation: about 95 °C",
    image: "/questions/q5.jpg"
  },

  {
    id: 24,
    question: "Write the name of part 4 in the image: ________.",
    questionAr: "Write the name of part 4 in the image: ________.",
    type: 'fill-blank',
    options: ["Annealing"],
    optionsAr: ["Annealing"],
    correctAnswer: 0,
    explanation: "Annealing: about 55 °C",
    explanationAr: "Annealing: about 55 °C",
    image: "/questions/q5.jpg"
  },

  {
    id: 25,
    question: "Write the name of part 5 in the image: ________.",
    questionAr: "Write the name of part 5 in the image: ________.",
    type: 'fill-blank',
    options: ["Elongation"],
    optionsAr: ["Elongation"],
    correctAnswer: 0,
    explanation: "Elongation (Extension): about 72 °C",
    explanationAr: "Elongation (Extension): about 72 °C",
    image: "/questions/q5.jpg"
  },

  {
    id: 26,
    question: "Write the name of part 1 in the image: ________.",
    questionAr: "Write the name of part 1 in the image: ________.",
    type: 'fill-blank',
    options: ["PCR Machine"],
    optionsAr: ["PCR Machine"],
    correctAnswer: 0,
    explanation: "PCR Machine (Polymerase Chain Reaction)",
    explanationAr: "PCR Machine (Polymerase Chain Reaction)",
    image: "/questions/q6.jpg"
  },

  {
    id: 27,
    question: "Write the name of part 2 in the image: ________.",
    questionAr: "Write the name of part 2 in the image: ________.",
    type: 'fill-blank',
    options: ["Target DNA"],
    optionsAr: ["Target DNA"],
    correctAnswer: 0,
    explanation: "Target DNA",
    explanationAr: "Target DNA",
    image: "/questions/q6.jpg"
  },

  {
    id: 28,
    question: "Write the name of part 3 in the image: ________.",
    questionAr: "Write the name of part 3 in the image: ________.",
    type: 'fill-blank',
    options: ["Primers"],
    optionsAr: ["Primers"],
    correctAnswer: 0,
    explanation: "Primers",
    explanationAr: "Primers",
    image: "/questions/q6.jpg"
  },

  {
    id: 29,
    question: "Write the name of part 4 in the image: ________.",
    questionAr: "Write the name of part 4 in the image: ________.",
    type: 'fill-blank',
    options: ["Nucleotides"],
    optionsAr: ["Nucleotides"],
    correctAnswer: 0,
    explanation: "Nucleotides",
    explanationAr: "Nucleotides",
    image: "/questions/q6.jpg"
  },

  {
    id: 30,
    question: "Write the name of part 5 in the image: ________.",
    questionAr: "Write the name of part 5 in the image: ________.",
    type: 'fill-blank',
    options: ["DNA polymerase"],
    optionsAr: ["DNA polymerase"],
    correctAnswer: 0,
    explanation: "DNA polymerase",
    explanationAr: "DNA polymerase",
    image: "/questions/q6.jpg"
  },

  {
    id: 31,
    question: "Write the name of part 1 in the image: ________.",
    questionAr: "Write the name of part 1 in the image: ________.",
    type: 'fill-blank',
    options: ["Thermal Block"],
    optionsAr: ["Thermal Block"],
    correctAnswer: 0,
    explanation: "Thermal Block: Holds PCR tubes and rapidly changes the temperature",
    explanationAr: "Thermal Block: Holds PCR tubes and rapidly changes the temperature",
    image: "/questions/q7.jpg"
  },

  {
    id: 32,
    question: "Write the name of part 2 in the image: ________.",
    questionAr: "Write the name of part 2 in the image: ________.",
    type: 'fill-blank',
    options: ["Heated Lid"],
    optionsAr: ["Heated Lid"],
    correctAnswer: 0,
    explanation: "Heated Lid: Helps prevent condensation and reduces evaporation",
    explanationAr: "Heated Lid: Helps prevent condensation and reduces evaporation",
    image: "/questions/q7.jpg"
  },

  {
    id: 33,
    question: "Write the name of part 3 in the image: ________.",
    questionAr: "Write the name of part 3 in the image: ________.",
    type: 'fill-blank',
    options: ["Control Panel and Display"],
    optionsAr: ["Control Panel and Display"],
    correctAnswer: 0,
    explanation: "Control Panel and Display: program temperatures, incubation times, number of cycles",
    explanationAr: "Control Panel and Display: program temperatures, incubation times, number of cycles",
    image: "/questions/q7.jpg"
  },

  {
    id: 34,
    question: "Write the name of part 4 in the image: ________.",
    questionAr: "Write the name of part 4 in the image: ________.",
    type: 'fill-blank',
    options: ["Optical Detection System"],
    optionsAr: ["Optical Detection System"],
    correctAnswer: 0,
    explanation: "Optical Detection System (Real-Time PCR only): Detects fluorescence signals during amplification",
    explanationAr: "Optical Detection System (Real-Time PCR only): Detects fluorescence signals during amplification",
    image: "/questions/q7.jpg"
  },

  {
    id: 35,
    question: "Write the name of part 5 in the image: ________.",
    questionAr: "Write the name of part 5 in the image: ________.",
    type: 'fill-blank',
    options: ["Thermal Cycler"],
    optionsAr: ["Thermal Cycler"],
    correctAnswer: 0,
    explanation: "Thermal Cycler",
    explanationAr: "Thermal Cycler",
    image: "/questions/q7.jpg"
  },

  {
    id: 36,
    question: "Write the name of part 1 in the image: ________.",
    questionAr: "Write the name of part 1 in the image: ________.",
    type: 'fill-blank',
    options: ["Mass Spectrometry"],
    optionsAr: ["Mass Spectrometry"],
    correctAnswer: 0,
    explanation: "Mass Spectrometry (device: mass spectrometer)",
    explanationAr: "Mass Spectrometry (device: mass spectrometer)",
    image: "/questions/q8.jpg"
  },

  {
    id: 37,
    question: "Write the name of part 2 in the image: ________.",
    questionAr: "Write the name of part 2 in the image: ________.",
    type: 'fill-blank',
    options: ["Sample"],
    optionsAr: ["Sample"],
    correctAnswer: 0,
    explanation: "Sample",
    explanationAr: "Sample",
    image: "/questions/q8.jpg"
  },

  {
    id: 38,
    question: "Write the name of part 3 in the image: ________.",
    questionAr: "Write the name of part 3 in the image: ________.",
    type: 'fill-blank',
    options: ["Sample vaporizer"],
    optionsAr: ["Sample vaporizer"],
    correctAnswer: 0,
    explanation: "Sample vaporizer (heater)",
    explanationAr: "Sample vaporizer (heater)",
    image: "/questions/q8.jpg"
  },

  {
    id: 39,
    question: "Write the name of part 4 in the image: ________.",
    questionAr: "Write the name of part 4 in the image: ________.",
    type: 'fill-blank',
    options: ["Gas sample injection point"],
    optionsAr: ["Gas sample injection point"],
    correctAnswer: 0,
    explanation: "Gas sample injection point",
    explanationAr: "Gas sample injection point",
    image: "/questions/q8.jpg"
  },

  {
    id: 40,
    question: "Write the name of part 5 in the image: ________.",
    questionAr: "Write the name of part 5 in the image: ________.",
    type: 'fill-blank',
    options: ["Electron beam"],
    optionsAr: ["Electron beam"],
    correctAnswer: 0,
    explanation: "Electron beam",
    explanationAr: "Electron beam",
    image: "/questions/q8.jpg"
  },

  {
    id: 41,
    question: "Write the name of part 6 in the image: ________.",
    questionAr: "Write the name of part 6 in the image: ________.",
    type: 'fill-blank',
    options: ["Accelerated ions"],
    optionsAr: ["Accelerated ions"],
    correctAnswer: 0,
    explanation: "Accelerated ions",
    explanationAr: "Accelerated ions",
    image: "/questions/q8.jpg"
  },

  {
    id: 42,
    question: "Write the name of part 7 in the image: ________.",
    questionAr: "Write the name of part 7 in the image: ________.",
    type: 'fill-blank',
    options: ["Magnet"],
    optionsAr: ["Magnet"],
    correctAnswer: 0,
    explanation: "Magnet",
    explanationAr: "Magnet",
    image: "/questions/q8.jpg"
  },

  {
    id: 43,
    question: "Write the name of part 8 in the image: ________.",
    questionAr: "Write the name of part 8 in the image: ________.",
    type: 'fill-blank',
    options: ["Magnetic field"],
    optionsAr: ["Magnetic field"],
    correctAnswer: 0,
    explanation: "Magnetic field",
    explanationAr: "Magnetic field",
    image: "/questions/q8.jpg"
  },

  {
    id: 44,
    question: "Write the name of part 9 in the image: ________.",
    questionAr: "Write the name of part 9 in the image: ________.",
    type: 'fill-blank',
    options: ["Detector"],
    optionsAr: ["Detector"],
    correctAnswer: 0,
    explanation: "Detector",
    explanationAr: "Detector",
    image: "/questions/q8.jpg"
  },

]

// ═══════════════════════════════════════════════════════════════
// ⬆️ انتهى جزء الأسئلة ⬆️
// ═══════════════════════════════════════════════════════════════


// ═══════════════════════════════════════════════════════════════
// الجزء 10: بنك الأسئلة الشفوي - المحاضرة 1
// ═══════════════════════════════════════════════════════════════

export const quizPart10: Question[] = [

  {
    id: 1,
    question: "Molecular nutrition has emerged as a new area in nutritional science following both advances in:",
    questionAr: "Molecular nutrition has emerged as a new area in nutritional science following both advances in:",
    type: 'multiple-choice',
    options: ["Organic chemistry and food technology", "Molecular biology and requirements for explaining the organism’s responses to nutrients at a molecular level", "Clinical medicine and pharmacology", "Microbiology and immunology"],
    optionsAr: ["Organic chemistry and food technology", "Molecular biology and requirements for explaining the organism’s responses to nutrients at a molecular level", "Clinical medicine and pharmacology", "Microbiology and immunology"],
    correctAnswer: 1,
    explanation: "“Molecular nutrition has emerged as a new area in nutritional science following both advances in molecular biology and requirements for explaining the organism’s responses to nutrients at a molecular level.”",
    explanationAr: "“Molecular nutrition has emerged as a new area in nutritional science following both advances in molecular biology and requirements for explaining the organism’s responses to nutrients at a molecular level.”"
  },

  {
    id: 2,
    question: "Which of the following is NOT one of the responses of the organism to nutrients at a molecular level mentioned in the lecture?",
    questionAr: "Which of the following is NOT one of the responses of the organism to nutrients at a molecular level mentioned in the lecture?",
    type: 'multiple-choice',
    options: ["Gene expression", "Signal transduction", "Covalent modifications of proteins", "Lipid peroxidation"],
    optionsAr: ["Gene expression", "Signal transduction", "Covalent modifications of proteins", "Lipid peroxidation"],
    correctAnswer: 3,
    explanation: "“These include gene expression, signal transduction, and covalent modifications of proteins.”",
    explanationAr: "“These include gene expression, signal transduction, and covalent modifications of proteins.”"
  },

  {
    id: 3,
    question: "______ are the paradigm for the interplay between the genome and the environment.",
    questionAr: "______ are the paradigm for the interplay between the genome and the environment.",
    type: 'multiple-choice',
    options: ["Gene-nutrient interactions", "Protein-protein interactions", "Enzyme-substrate interactions", "Hormone-receptor interactions"],
    optionsAr: ["Gene-nutrient interactions", "Protein-protein interactions", "Enzyme-substrate interactions", "Hormone-receptor interactions"],
    correctAnswer: 0,
    explanation: "“Gene-nutrient interactions are the paradigm for the interplay between the genome and the environment.”",
    explanationAr: "“Gene-nutrient interactions are the paradigm for the interplay between the genome and the environment.”"
  },

  {
    id: 4,
    question: "Which of the following is NOT one of the applications of “omics” that facilitated molecular nutrition understanding?",
    questionAr: "Which of the following is NOT one of the applications of “omics” that facilitated molecular nutrition understanding?",
    type: 'multiple-choice',
    options: ["Genomics", "Transcriptome", "Proteome", "Microbiome"],
    optionsAr: ["Genomics", "Transcriptome", "Proteome", "Microbiome"],
    correctAnswer: 3,
    explanation: "“Applications of “omics”, such as genomics, transcriptome, proteome, and metabolome, facilitated molecular nutrition understanding.”",
    explanationAr: "“Applications of “omics”, such as genomics, transcriptome, proteome, and metabolome, facilitated molecular nutrition understanding.”"
  },

  {
    id: 5,
    question: "Kitajka et al. (2004) investigated the brain gene-expression changes in rats in response to different ______-enriched diets using a high-density microarray.",
    questionAr: "Kitajka et al. (2004) investigated the brain gene-expression changes in rats in response to different ______-enriched diets using a high-density microarray.",
    type: 'multiple-choice',
    options: ["Polyunsaturated fatty acid (PUFA)", "Protein", "Fructose", "Folic acid"],
    optionsAr: ["Polyunsaturated fatty acid (PUFA)", "Protein", "Fructose", "Folic acid"],
    correctAnswer: 0,
    explanation: "“Kitajka et al. (2004) investigated the brain gene-expression changes in response to different polyunsaturated fatty acid (PUFA)-enriched diets in rats using a high-density microarray.”",
    explanationAr: "“Kitajka et al. (2004) investigated the brain gene-expression changes in response to different polyunsaturated fatty acid (PUFA)-enriched diets in rats using a high-density microarray.”"
  },

  {
    id: 6,
    question: "Kitajka et al. found that the effects of PUFA-enriched diets on gene expression in the central nervous tissue appear to be mainly dependent on their effects on membrane composition.",
    questionAr: "Kitajka et al. found that the effects of PUFA-enriched diets on gene expression in the central nervous tissue appear to be mainly dependent on their effects on membrane composition.",
    type: 'true-false',
    options: ["True", "False"],
    optionsAr: ["True", "False"],
    correctAnswer: 1,
    explanation: "“…and these effects appear to be mainly independent of their effects on membrane composition, facilitating the understanding of the beneficial effects of the ω-3 PUFA on the nervous system.”",
    explanationAr: "“…and these effects appear to be mainly independent of their effects on membrane composition, facilitating the understanding of the beneficial effects of the ω-3 PUFA on the nervous system.”"
  },

  {
    id: 7,
    question: "The Kitajka study facilitated the understanding of the beneficial effects of which of the following on the nervous system?",
    questionAr: "The Kitajka study facilitated the understanding of the beneficial effects of which of the following on the nervous system?",
    type: 'multiple-choice',
    options: ["ω-6 PUFA", "ω-3 PUFA", "Saturated fatty acids", "Vitamin E"],
    optionsAr: ["ω-6 PUFA", "ω-3 PUFA", "Saturated fatty acids", "Vitamin E"],
    correctAnswer: 1,
    explanation: "“…facilitating the understanding of the beneficial effects of the ω-3 PUFA on the nervous system.”",
    explanationAr: "“…facilitating the understanding of the beneficial effects of the ω-3 PUFA on the nervous system.”"
  },

  {
    id: 8,
    question: "The ultimate goals in the application of the powerful “omics” techniques are to expand our understanding of metabolism and nutrition and to determine how this relates to health and disease.",
    questionAr: "The ultimate goals in the application of the powerful “omics” techniques are to expand our understanding of metabolism and nutrition and to determine how this relates to health and disease.",
    type: 'true-false',
    options: ["True", "False"],
    optionsAr: ["True", "False"],
    correctAnswer: 0,
    explanation: "“The ultimate goals in the application of the powerful “omics” techniques are to expand our understanding of metabolism and nutrition and to determine how this relates to health and disease.”",
    explanationAr: "“The ultimate goals in the application of the powerful “omics” techniques are to expand our understanding of metabolism and nutrition and to determine how this relates to health and disease.”"
  },

  {
    id: 9,
    question: "The scientist Mendel established the laws of genetics in which century?",
    questionAr: "The scientist Mendel established the laws of genetics in which century?",
    type: 'multiple-choice',
    options: ["Seventeenth century", "Eighteenth century", "Nineteenth century", "Twentieth century"],
    optionsAr: ["Seventeenth century", "Eighteenth century", "Nineteenth century", "Twentieth century"],
    correctAnswer: 2,
    explanation: "“Since the scientist Mendel established the laws of genetics in the nineteenth century, long before knowing anything about genes…”",
    explanationAr: "“Since the scientist Mendel established the laws of genetics in the nineteenth century, long before knowing anything about genes…”"
  },

  {
    id: 10,
    question: "The Human Genome Project was launched in:",
    questionAr: "The Human Genome Project was launched in:",
    type: 'multiple-choice',
    options: ["1953", "1900", "1990", "2003"],
    optionsAr: ["1953", "1900", "1990", "2003"],
    correctAnswer: 2,
    explanation: "“…and up to the launch of the Human Genome Project in 1990.” Also: “…the Human Genome Project, which was formally launched in 1990 with the aim of fully revealing the genetic material.”",
    explanationAr: "“…and up to the launch of the Human Genome Project in 1990.” Also: “…the Human Genome Project, which was formally launched in 1990 with the aim of fully revealing the genetic material.”"
  },

  {
    id: 11,
    question: "The structure of the DNA molecule was discovered in 1953.",
    questionAr: "The structure of the DNA molecule was discovered in 1953.",
    type: 'true-false',
    options: ["True", "False"],
    optionsAr: ["True", "False"],
    correctAnswer: 0,
    explanation: "“…through the discovery of the genetic chromosomes and the structure of the DNA molecule in 1953…”",
    explanationAr: "“…through the discovery of the genetic chromosomes and the structure of the DNA molecule in 1953…”"
  },

  {
    id: 12,
    question: "The genetic language is written with how many letters (nitrogenous bases)?",
    questionAr: "The genetic language is written with how many letters (nitrogenous bases)?",
    type: 'multiple-choice',
    options: ["Two", "Three", "Four", "Six"],
    optionsAr: ["Two", "Three", "Four", "Six"],
    correctAnswer: 2,
    explanation: "“…which are four letters that are the nitrogenous foundations: TGCA, meaning adenine, cytosine, guanine, and thymine…”",
    explanationAr: "“…which are four letters that are the nitrogenous foundations: TGCA, meaning adenine, cytosine, guanine, and thymine…”"
  },

  {
    id: 13,
    question: "Each nitrogenous base is related to a pentagonal sugar and ______ to form a nucleotide.",
    questionAr: "Each nitrogenous base is related to a pentagonal sugar and ______ to form a nucleotide.",
    type: 'multiple-choice',
    options: ["Amino acid", "Phosphate", "Fatty acid", "Histone"],
    optionsAr: ["Amino acid", "Phosphate", "Fatty acid", "Histone"],
    correctAnswer: 1,
    explanation: "“…each of which is related to a pentagonal sugar and phosphate to form a nucleotide. The nucleotides cascade in a specific order to form a helix of two strands that make up the DNA.”",
    explanationAr: "“…each of which is related to a pentagonal sugar and phosphate to form a nucleotide. The nucleotides cascade in a specific order to form a helix of two strands that make up the DNA.”"
  },

  {
    id: 14,
    question: "Which of the following is NOT one of the serious diseases that gene therapy can cure according to the lecture?",
    questionAr: "Which of the following is NOT one of the serious diseases that gene therapy can cure according to the lecture?",
    type: 'multiple-choice',
    options: ["Cystic fibrosis", "Haemophilia", "Thalassemia", "Scurvy"],
    optionsAr: ["Cystic fibrosis", "Haemophilia", "Thalassemia", "Scurvy"],
    correctAnswer: 3,
    explanation: "“This type of treatment can cure serious diseases such as cystic fibrosis, haemophilia, thalassemia, sickle cell anemia and others.”",
    explanationAr: "“This type of treatment can cure serious diseases such as cystic fibrosis, haemophilia, thalassemia, sickle cell anemia and others.”"
  },

  {
    id: 15,
    question: "Diseases of monogeneous origin are diseases in which:",
    questionAr: "Diseases of monogeneous origin are diseases in which:",
    type: 'multiple-choice',
    options: ["Two genes are responsible for the disease", "One gene is responsible for the disease", "All genes are responsible for the disease", "No gene is responsible for the disease"],
    optionsAr: ["Two genes are responsible for the disease", "One gene is responsible for the disease", "All genes are responsible for the disease", "No gene is responsible for the disease"],
    correctAnswer: 1,
    explanation: "“…some diseases of monogeneous origin (one gene responsible for the disease)…”",
    explanationAr: "“…some diseases of monogeneous origin (one gene responsible for the disease)…”"
  },

  {
    id: 16,
    question: "The largest number of chronic diseases such as cardiovascular disease, type 2 diabetes and most cancerous diseases are greatly affected by external factors such as nutrition, lifestyle and environment.",
    questionAr: "The largest number of chronic diseases such as cardiovascular disease, type 2 diabetes and most cancerous diseases are greatly affected by external factors such as nutrition, lifestyle and environment.",
    type: 'true-false',
    options: ["True", "False"],
    optionsAr: ["True", "False"],
    correctAnswer: 0,
    explanation: "“…the largest number of chronic diseases such as cardiovascular disease, type 2 diabetes and most cancerous diseases, are greatly affected by external factors such as nutrition, lifestyle and environment.”",
    explanationAr: "“…the largest number of chronic diseases such as cardiovascular disease, type 2 diabetes and most cancerous diseases, are greatly affected by external factors such as nutrition, lifestyle and environment.”"
  },

  {
    id: 17,
    question: "Epigenetics examines the functional changes that occur to the genetics that:",
    questionAr: "Epigenetics examines the functional changes that occur to the genetics that:",
    type: 'multiple-choice',
    options: ["Include a change in the nucleotides of the DNA chain", "Do not include a change in the nucleotides of the DNA chain", "Include the deletion of a chromosome", "Include the addition of a new gene"],
    optionsAr: ["Include a change in the nucleotides of the DNA chain", "Do not include a change in the nucleotides of the DNA chain", "Include the deletion of a chromosome", "Include the addition of a new gene"],
    correctAnswer: 1,
    explanation: "“…and examines the functional changes that occur to the genetics that do not include a change in the nucleotides of the DNA chain.”",
    explanationAr: "“…and examines the functional changes that occur to the genetics that do not include a change in the nucleotides of the DNA chain.”"
  },

  {
    id: 18,
    question: "Chromosomes are strands of DNA wrapped like a reel of thread around basic proteins called:",
    questionAr: "Chromosomes are strands of DNA wrapped like a reel of thread around basic proteins called:",
    type: 'multiple-choice',
    options: ["Histones", "Enzymes", "Ligands", "Hormones"],
    optionsAr: ["Histones", "Enzymes", "Ligands", "Hormones"],
    correctAnswer: 0,
    explanation: "“Genes are carried on chromosomes (chromosomes), which are strands of DNA, and have been wrapped in beautiful systems like a reel of thread around basic proteins called histones.”",
    explanationAr: "“Genes are carried on chromosomes (chromosomes), which are strands of DNA, and have been wrapped in beautiful systems like a reel of thread around basic proteins called histones.”"
  },

  {
    id: 19,
    question: "A somatic cell contains how many chromosomes?",
    questionAr: "A somatic cell contains how many chromosomes?",
    type: 'multiple-choice',
    options: ["23", "44", "46", "48"],
    optionsAr: ["23", "44", "46", "48"],
    correctAnswer: 2,
    explanation: "“A somatic cell contains 46 chromosomes, half of which are from the father and the other half from the mother, and the forty-six chromosomes include two chromosomes specific to sexes X and Y.”",
    explanationAr: "“A somatic cell contains 46 chromosomes, half of which are from the father and the other half from the mother, and the forty-six chromosomes include two chromosomes specific to sexes X and Y.”"
  },

  {
    id: 20,
    question: "A female inherits an X chromosome from both parents.",
    questionAr: "A female inherits an X chromosome from both parents.",
    type: 'true-false',
    options: ["True", "False"],
    optionsAr: ["True", "False"],
    correctAnswer: 0,
    explanation: "“A female inherits an X chromosome from both parents, a male inherits an X chromosome from the mother and a Y chromosome from her father.”",
    explanationAr: "“A female inherits an X chromosome from both parents, a male inherits an X chromosome from the mother and a Y chromosome from her father.”"
  },

  {
    id: 21,
    question: "In animal experiments, a diet rich in fructose disrupted memory in mice, while an alternative diet rich in ______ corrected this harmful effect.",
    questionAr: "In animal experiments, a diet rich in fructose disrupted memory in mice, while an alternative diet rich in ______ corrected this harmful effect.",
    type: 'multiple-choice',
    options: ["Omega-3 fats", "Saturated fats", "Protein", "Starch"],
    optionsAr: ["Omega-3 fats", "Saturated fats", "Protein", "Starch"],
    correctAnswer: 0,
    explanation: "“In animal experiments, a diet rich in fructose disrupted memory in mice, while an alternative diet rich in omega-3 fats corrected this harmful effect of fructose.”",
    explanationAr: "“In animal experiments, a diet rich in fructose disrupted memory in mice, while an alternative diet rich in omega-3 fats corrected this harmful effect of fructose.”"
  },

  {
    id: 22,
    question: "Stopping a pregnant woman from consuming alcohol and taking ______ supplements during pregnancy can protect her baby from the negative influence of her genes on the growth and development of the fetus’s nervous system.",
    questionAr: "Stopping a pregnant woman from consuming alcohol and taking ______ supplements during pregnancy can protect her baby from the negative influence of her genes on the growth and development of the fetus’s nervous system.",
    type: 'multiple-choice',
    options: ["Iron", "Vitamin C", "Folic acid", "Calcium"],
    optionsAr: ["Iron", "Vitamin C", "Folic acid", "Calcium"],
    correctAnswer: 2,
    explanation: "“In humans, it is known that stopping a pregnant woman from consuming alcohol and taking folic acid supplements during pregnancy can protect her baby from the negative influence of her genes on the growth and development of the fetus’s nervous system.”",
    explanationAr: "“In humans, it is known that stopping a pregnant woman from consuming alcohol and taking folic acid supplements during pregnancy can protect her baby from the negative influence of her genes on the growth and development of the fetus’s nervous system.”"
  },

  {
    id: 23,
    question: "Epigenomics investigates the formative changes that occur in the genes and involve a change in the nucleotides of the DNA chain.",
    questionAr: "Epigenomics investigates the formative changes that occur in the genes and involve a change in the nucleotides of the DNA chain.",
    type: 'true-false',
    options: ["True", "False"],
    optionsAr: ["True", "False"],
    correctAnswer: 1,
    explanation: "“This science investigates the functional (not the formative) changes that occur in the genes that do not involve a change in the nucleotides of the DNA chain.”",
    explanationAr: "“This science investigates the functional (not the formative) changes that occur in the genes that do not involve a change in the nucleotides of the DNA chain.”"
  },

  {
    id: 24,
    question: "In the DNA double helix, the link between the two strands takes place through the nitrogenous bases, which are linked by ______ forming the ladder rungs, while sugar and phosphate form the two sides of the ladder.",
    questionAr: "In the DNA double helix, the link between the two strands takes place through the nitrogenous bases, which are linked by ______ forming the ladder rungs, while sugar and phosphate form the two sides of the ladder.",
    type: 'multiple-choice',
    options: ["Peptide bonds", "Hydrogen bonds", "Glycosidic bonds", "Disulfide bonds"],
    optionsAr: ["Peptide bonds", "Hydrogen bonds", "Glycosidic bonds", "Disulfide bonds"],
    correctAnswer: 1,
    explanation: "“…which are linked by hydrogen bonds forming the ladder rungs, while sugar and phosphate form the two sides of the ladder.”",
    explanationAr: "“…which are linked by hydrogen bonds forming the ladder rungs, while sugar and phosphate form the two sides of the ladder.”"
  },

  {
    id: 25,
    question: "According to the DNA figure (base pairs and sugar phosphate backbone), the base pairs are:",
    questionAr: "According to the DNA figure (base pairs and sugar phosphate backbone), the base pairs are:",
    type: 'multiple-choice',
    options: ["Adenine with Guanine, and Thymine with Cytosine", "Adenine with Cytosine, and Thymine with Guanine", "Adenine with Thymine, and Guanine with Cytosine", "Adenine with Adenine, and Guanine with Guanine"],
    optionsAr: ["Adenine with Guanine, and Thymine with Cytosine", "Adenine with Cytosine, and Thymine with Guanine", "Adenine with Thymine, and Guanine with Cytosine", "Adenine with Adenine, and Guanine with Guanine"],
    correctAnswer: 2,
    explanation: "From the figure: Adenine is paired with Thymine and Guanine is paired with Cytosine; the “Sugar phosphate backbone” forms the outer helix and the “Base pairs” form the rungs.",
    explanationAr: "From the figure: Adenine is paired with Thymine and Guanine is paired with Cytosine; the “Sugar phosphate backbone” forms the outer helix and the “Base pairs” form the rungs."
  },

  {
    id: 26,
    question: "The human genome contains about how many genes?",
    questionAr: "The human genome contains about how many genes?",
    type: 'multiple-choice',
    options: ["10 thousand", "25 thousand", "46 thousand", "100 thousand"],
    optionsAr: ["10 thousand", "25 thousand", "46 thousand", "100 thousand"],
    correctAnswer: 1,
    explanation: "“The human genome contains about 25 thousand genes, which scientists have been able to identify and study…”",
    explanationAr: "“The human genome contains about 25 thousand genes, which scientists have been able to identify and study…”"
  },

  {
    id: 27,
    question: "Types of cancers are associated with a defect in the ______ gene, known as the genome keeper.",
    questionAr: "Types of cancers are associated with a defect in the ______ gene, known as the genome keeper.",
    type: 'multiple-choice',
    options: ["p53", "PAH", "AMY1", "LCT"],
    optionsAr: ["p53", "PAH", "AMY1", "LCT"],
    correctAnswer: 0,
    explanation: "“For example, types of cancers are associated with a defect in the p53 gene, known as the genome keeper. If this defective gene can be replaced, then the activity of the cancer cells can be stopped.”",
    explanationAr: "“For example, types of cancers are associated with a defect in the p53 gene, known as the genome keeper. If this defective gene can be replaced, then the activity of the cancer cells can be stopped.”"
  }
]


// ═══════════════════════════════════════════════════════════════
// الجزء 11: بنك الأسئلة الشفوي - المحاضرة 2
// ═══════════════════════════════════════════════════════════════

export const quizPart11: Question[] = [

  {
    id: 1,
    question: "One of the key discoveries after the Human Genome is the existence of:",
    questionAr: "One of the key discoveries after the Human Genome is the existence of:",
    type: 'multiple-choice',
    options: ["Differences in the genetic sequence of each individual", "Identical genetic sequences in all individuals", "Only four genes in each individual", "Genes that are not affected by diet"],
    optionsAr: ["Differences in the genetic sequence of each individual", "Identical genetic sequences in all individuals", "Only four genes in each individual", "Genes that are not affected by diet"],
    correctAnswer: 0,
    explanation: "“One of the key discoveries is the existence of differences in the genetic sequence of each individual.”",
    explanationAr: "“One of the key discoveries is the existence of differences in the genetic sequence of each individual.”"
  },

  {
    id: 2,
    question: "The differences in the genetic sequence are responsible for each person responding in a different way to the environmental and lifestyle factors, such as diet.",
    questionAr: "The differences in the genetic sequence are responsible for each person responding in a different way to the environmental and lifestyle factors, such as diet.",
    type: 'true-false',
    options: ["True", "False"],
    optionsAr: ["True", "False"],
    correctAnswer: 0,
    explanation: "“These differences are the responsible for each person responding in a different way to the environmental and lifestyle factors, such as diet.”",
    explanationAr: "“These differences are the responsible for each person responding in a different way to the environmental and lifestyle factors, such as diet.”"
  },

  {
    id: 3,
    question: "Dietetics genetics is the science that studies the relationship between:",
    questionAr: "Dietetics genetics is the science that studies the relationship between:",
    type: 'multiple-choice',
    options: ["Nutrition, genetics and human health", "Nutrition, physical activity and obesity", "Genetics, microbiology and food safety", "Nutrition, economics and health"],
    optionsAr: ["Nutrition, genetics and human health", "Nutrition, physical activity and obesity", "Genetics, microbiology and food safety", "Nutrition, economics and health"],
    correctAnswer: 0,
    explanation: "“It is the science that studies the relationship between nutrition, genetics and human health.”",
    explanationAr: "“It is the science that studies the relationship between nutrition, genetics and human health.”"
  },

  {
    id: 4,
    question: "Which of the following is the second concept that falls within the trinity of the relationship between nutrition, genetics and health?",
    questionAr: "Which of the following is the second concept that falls within the trinity of the relationship between nutrition, genetics and health?",
    type: 'multiple-choice',
    options: ["The effect of nutrition on genetics", "The effect of genes on nutrition, and choosing the appropriate diet according to our genes", "The effect of lifestyle on nutrition", "The effect of health on genes"],
    optionsAr: ["The effect of nutrition on genetics", "The effect of genes on nutrition, and choosing the appropriate diet according to our genes", "The effect of lifestyle on nutrition", "The effect of health on genes"],
    correctAnswer: 1,
    explanation: "“1- The effect of nutrition on genetics; Hence our health 2- The effect of genes on nutrition, and choosing the appropriate diet according to our genes.”",
    explanationAr: "“1- The effect of nutrition on genetics; Hence our health 2- The effect of genes on nutrition, and choosing the appropriate diet according to our genes.”"
  },

  {
    id: 5,
    question: "Nutrigenetics is concerned with knowing:",
    questionAr: "Nutrigenetics is concerned with knowing:",
    type: 'multiple-choice',
    options: ["The effect of nutrients on DNA and gene expression", "The influence of genetic variations in the organism response to nutrients", "The effect of nutrients on the epigenome only", "The digestion of nutrients in the intestine"],
    optionsAr: ["The effect of nutrients on DNA and gene expression", "The influence of genetic variations in the organism response to nutrients", "The effect of nutrients on the epigenome only", "The digestion of nutrients in the intestine"],
    correctAnswer: 1,
    explanation: "“Nutrigenetics to know the influence of genetic variations in the organism response to nutrients, whereas nutrigenomics studies the effect of nutrients on DNA and gene expression…”",
    explanationAr: "“Nutrigenetics to know the influence of genetic variations in the organism response to nutrients, whereas nutrigenomics studies the effect of nutrients on DNA and gene expression…”"
  },

  {
    id: 6,
    question: "Nutrigenomics studies:",
    questionAr: "Nutrigenomics studies:",
    type: 'multiple-choice',
    options: ["The influence of genetic variations in the organism response to nutrients", "The effect of nutrients on DNA and gene expression", "The effect of polymorphisms on enzymes only", "The effect of diet on the number of chromosomes"],
    optionsAr: ["The influence of genetic variations in the organism response to nutrients", "The effect of nutrients on DNA and gene expression", "The effect of polymorphisms on enzymes only", "The effect of diet on the number of chromosomes"],
    correctAnswer: 1,
    explanation: "“…whereas nutrigenomics studies the effect of nutrients on DNA and gene expression; it often includes the effects on DNA structure such as the epigenome…”",
    explanationAr: "“…whereas nutrigenomics studies the effect of nutrients on DNA and gene expression; it often includes the effects on DNA structure such as the epigenome…”"
  },

  {
    id: 7,
    question: "According to Figure 1 (Nutritional Genomics, Gene-Nutrient interactions), nutrigenetics is associated with ______, while nutrigenomic is associated with ______.",
    questionAr: "According to Figure 1 (Nutritional Genomics, Gene-Nutrient interactions), nutrigenetics is associated with ______, while nutrigenomic is associated with ______.",
    type: 'multiple-choice',
    options: ["Gene expression; Polymorphisms", "Polymorphisms; Gene expression", "Metabolism; Polymorphisms", "Gene expression; Metabolism"],
    optionsAr: ["Gene expression; Polymorphisms", "Polymorphisms; Gene expression", "Metabolism; Polymorphisms", "Gene expression; Metabolism"],
    correctAnswer: 1,
    explanation: "From Figure 1: the arrow labeled “Nutrigenetics – Polymorphisms” runs from Genes to Nutrients, and the arrow labeled “Nutrigenomic – Gene expression” runs from Nutrients to Genes; both form “Gene-Nutrient interactions”.",
    explanationAr: "From Figure 1: the arrow labeled “Nutrigenetics – Polymorphisms” runs from Genes to Nutrients, and the arrow labeled “Nutrigenomic – Gene expression” runs from Nutrients to Genes; both form “Gene-Nutrient interactions”."
  },

  {
    id: 8,
    question: "According to Figure 2, nutrigenomics considers dietary components as signals detected by cellular sensing systems that transduce these into the expression of proteins that regulate:",
    questionAr: "According to Figure 2, nutrigenomics considers dietary components as signals detected by cellular sensing systems that transduce these into the expression of proteins that regulate:",
    type: 'multiple-choice',
    options: ["Metabolite levels", "Chromosome number", "DNA sequence", "Histone structure"],
    optionsAr: ["Metabolite levels", "Chromosome number", "DNA sequence", "Histone structure"],
    correctAnswer: 0,
    explanation: "“In essence, nutrigenomics considers dietary components as signals detected by cellular sensing systems that transduce these into the expression of proteins that regulate metabolite levels (Fig. 2).”",
    explanationAr: "“In essence, nutrigenomics considers dietary components as signals detected by cellular sensing systems that transduce these into the expression of proteins that regulate metabolite levels (Fig. 2).”"
  },

  {
    id: 9,
    question: "In Figure 2, regulated gene transcription occurs via nutrients acting directly or indirectly as:",
    questionAr: "In Figure 2, regulated gene transcription occurs via nutrients acting directly or indirectly as:",
    type: 'multiple-choice',
    options: ["Enzymes", "Transcription factors", "Hormones", "Histones"],
    optionsAr: ["Enzymes", "Transcription factors", "Hormones", "Histones"],
    correctAnswer: 1,
    explanation: "From Figure 2: “Regulated gene transcription via nutrients acting directly or indirectly as transcription factors”, which leads to “Regulated cell growth and division”.",
    explanationAr: "From Figure 2: “Regulated gene transcription via nutrients acting directly or indirectly as transcription factors”, which leads to “Regulated cell growth and division”."
  },

  {
    id: 10,
    question: "In Figure 2, which of the following are the dietary nutrients that lead to “Transduction of signal via sensory mechanisms” and “Metabolism”?",
    questionAr: "In Figure 2, which of the following are the dietary nutrients that lead to “Transduction of signal via sensory mechanisms” and “Metabolism”?",
    type: 'multiple-choice',
    options: ["Micronutrients, macronutrients and other food components", "Only macronutrients", "Only micronutrients", "Only other food components"],
    optionsAr: ["Micronutrients, macronutrients and other food components", "Only macronutrients", "Only micronutrients", "Only other food components"],
    correctAnswer: 0,
    explanation: "From Figure 2: “Dietary nutrients” branch into “Micronutrients”, “Macronutrients” and “Other food components”.",
    explanationAr: "From Figure 2: “Dietary nutrients” branch into “Micronutrients”, “Macronutrients” and “Other food components”."
  },

  {
    id: 11,
    question: "According to Figure 3, health status = ______ exposure × genome.",
    questionAr: "According to Figure 3, health status = ______ exposure × genome.",
    type: 'multiple-choice',
    options: ["The integral from conception to now of", "The integral from birth to death of", "The sum from weaning to adulthood of", "The integral from now to old age of"],
    optionsAr: ["The integral from conception to now of", "The integral from birth to death of", "The sum from weaning to adulthood of", "The integral from now to old age of"],
    correctAnswer: 0,
    explanation: "“Recognition that an individuals nutrition-related health condition is a complex function of their genome and lifelong dietary exposure (Fig. 3).” The equation in the figure is: health status = ∫ (conception → now) exposure × genome.",
    explanationAr: "“Recognition that an individuals nutrition-related health condition is a complex function of their genome and lifelong dietary exposure (Fig. 3).” The equation in the figure is: health status = ∫ (conception → now) exposure × genome."
  },

  {
    id: 12,
    question: "Chronic diseases such as heart disease, diabetes, obesity and cancer occur due to a single genetic mutation.",
    questionAr: "Chronic diseases such as heart disease, diabetes, obesity and cancer occur due to a single genetic mutation.",
    type: 'true-false',
    options: ["True", "False"],
    optionsAr: ["True", "False"],
    correctAnswer: 1,
    explanation: "“These diseases, despite their genetic origin, do not occur due to a single genetic mutation, but rather as a result of the interaction of several genes with each other, in addition to external factors such as nutrition, lifestyle and the surrounding environment.”",
    explanationAr: "“These diseases, despite their genetic origin, do not occur due to a single genetic mutation, but rather as a result of the interaction of several genes with each other, in addition to external factors such as nutrition, lifestyle and the surrounding environment.”"
  },

  {
    id: 13,
    question: "Which of the following is known to negatively affect genes and activate their pathogenic mechanisms?",
    questionAr: "Which of the following is known to negatively affect genes and activate their pathogenic mechanisms?",
    type: 'multiple-choice',
    options: ["White sugar, refined oils, food colorings", "Fruits and vegetables", "Whole grains", "Fatty fish"],
    optionsAr: ["White sugar, refined oils, food colorings", "Fruits and vegetables", "Whole grains", "Fatty fish"],
    correctAnswer: 0,
    explanation: "“It is known the role of white sugar, refined oils, food colorings, and some chemical compounds in negatively affecting genes and activating their pathogenic mechanisms.”",
    explanationAr: "“It is known the role of white sugar, refined oils, food colorings, and some chemical compounds in negatively affecting genes and activating their pathogenic mechanisms.”"
  },

  {
    id: 14,
    question: "Every human being has a genetic predisposition to infection with a number of these diseases, and his affliction with these diseases is inevitable.",
    questionAr: "Every human being has a genetic predisposition to infection with a number of these diseases, and his affliction with these diseases is inevitable.",
    type: 'true-false',
    options: ["True", "False"],
    optionsAr: ["True", "False"],
    correctAnswer: 1,
    explanation: "“Every human being has a genetic predisposition to infection with a number of these diseases, but his affliction with these diseases is not inevitable. Rather, it depends on the type of food we eat and other healthy habits.”",
    explanationAr: "“Every human being has a genetic predisposition to infection with a number of these diseases, but his affliction with these diseases is not inevitable. Rather, it depends on the type of food we eat and other healthy habits.”"
  },

  {
    id: 15,
    question: "The lack of some nutrients necessary for the synthesis of DNA, especially the ______, can cause chemical changes in the genetics.",
    questionAr: "The lack of some nutrients necessary for the synthesis of DNA, especially the ______, can cause chemical changes in the genetics.",
    type: 'multiple-choice',
    options: ["B vitamins", "Vitamin C", "Vitamin K", "Vitamin A"],
    optionsAr: ["B vitamins", "Vitamin C", "Vitamin K", "Vitamin A"],
    correctAnswer: 0,
    explanation: "“…and the lack of some nutrients necessary for the synthesis of DNA, especially the B vitamins; It can cause chemical changes in the genetics.”",
    explanationAr: "“…and the lack of some nutrients necessary for the synthesis of DNA, especially the B vitamins; It can cause chemical changes in the genetics.”"
  },

  {
    id: 16,
    question: "A defect in the DNA methylation process causes many chronic diseases such as:",
    questionAr: "A defect in the DNA methylation process causes many chronic diseases such as:",
    type: 'multiple-choice',
    options: ["Heart disease, cancer, and autoimmune diseases", "Rickets and scurvy", "Night blindness and anemia", "Goiter and beriberi"],
    optionsAr: ["Heart disease, cancer, and autoimmune diseases", "Rickets and scurvy", "Night blindness and anemia", "Goiter and beriberi"],
    correctAnswer: 0,
    explanation: "“For example: a defect in the DNA methylation process, this defect causes many chronic diseases such as heart disease, cancer, and autoimmune diseases.”",
    explanationAr: "“For example: a defect in the DNA methylation process, this defect causes many chronic diseases such as heart disease, cancer, and autoimmune diseases.”"
  },

  {
    id: 17,
    question: "When you eat foods rich in sugars such as glucose and fructose, the liver converts them into fats, and the increase in fat production leads to the suppression of the gene that controls:",
    questionAr: "When you eat foods rich in sugars such as glucose and fructose, the liver converts them into fats, and the increase in fat production leads to the suppression of the gene that controls:",
    type: 'multiple-choice',
    options: ["Insulin and glucagon", "Estrogen and testosterone (sex hormones)", "Thyroxine and cortisol", "Leptin and ghrelin"],
    optionsAr: ["Insulin and glucagon", "Estrogen and testosterone (sex hormones)", "Thyroxine and cortisol", "Leptin and ghrelin"],
    correctAnswer: 1,
    explanation: "“…the increase in fat production leads to the suppression of the gene that controls sex hormones, specifically estrogen and testosterone.”",
    explanationAr: "“…the increase in fat production leads to the suppression of the gene that controls sex hormones, specifically estrogen and testosterone.”"
  },

  {
    id: 18,
    question: "In the study on sugars, disabling this gene due to high-sugar eating leads to an increase in the amount of sex hormones and thus an increase in acne, infertility, and uterine cancer in obese women.",
    questionAr: "In the study on sugars, disabling this gene due to high-sugar eating leads to an increase in the amount of sex hormones and thus an increase in acne, infertility, and uterine cancer in obese women.",
    type: 'true-false',
    options: ["True", "False"],
    optionsAr: ["True", "False"],
    correctAnswer: 0,
    explanation: "“…disabling this gene due to high-sugar eating leads to an increase in the amount of sex hormones and thus an increase in acne, infertility, and uterine cancer in obese women.”",
    explanationAr: "“…disabling this gene due to high-sugar eating leads to an increase in the amount of sex hormones and thus an increase in acne, infertility, and uterine cancer in obese women.”"
  },

  {
    id: 19,
    question: "According to the concept of the effect of genetics on nutrition, while some foods cause obesity for some people, they can be the cause of thinness for others.",
    questionAr: "According to the concept of the effect of genetics on nutrition, while some foods cause obesity for some people, they can be the cause of thinness for others.",
    type: 'true-false',
    options: ["True", "False"],
    optionsAr: ["True", "False"],
    correctAnswer: 0,
    explanation: "“…some genetic genes affect the absorption and metabolism of different substances as well as the quality of the response to nutrients, and while some foods cause obesity for some people, they can be the cause of thinness for others.”",
    explanationAr: "“…some genetic genes affect the absorption and metabolism of different substances as well as the quality of the response to nutrients, and while some foods cause obesity for some people, they can be the cause of thinness for others.”"
  },

  {
    id: 20,
    question: "The DNA diet is:",
    questionAr: "The DNA diet is:",
    type: 'multiple-choice',
    options: ["A diet for the mass population", "A personalized diet that is appropriate for an individual", "A diet that completely excludes carbohydrates", "A diet based only on blood glucose"],
    optionsAr: ["A diet for the mass population", "A personalized diet that is appropriate for an individual", "A diet that completely excludes carbohydrates", "A diet based only on blood glucose"],
    correctAnswer: 1,
    explanation: "“The DNA diet consists of gathering information from the DNA, finding out which foods are suitable and which to avoid for that particular DNA holder, then preparing and planning the diet accordingly. It is a personalized diet that is appropriate for an individual.”",
    explanationAr: "“The DNA diet consists of gathering information from the DNA, finding out which foods are suitable and which to avoid for that particular DNA holder, then preparing and planning the diet accordingly. It is a personalized diet that is appropriate for an individual.”"
  },

  {
    id: 21,
    question: "Which of the following is the DNA diet specifically helpful in?",
    questionAr: "Which of the following is the DNA diet specifically helpful in?",
    type: 'multiple-choice',
    options: ["Dieting, eating disorders, nutritional deficiencies, and lifestyle diseases like diabetes and cardiovascular diseases", "Only infectious diseases", "Only bone fractures", "Only genetic diseases of monogeneous origin"],
    optionsAr: ["Dieting, eating disorders, nutritional deficiencies, and lifestyle diseases like diabetes and cardiovascular diseases", "Only infectious diseases", "Only bone fractures", "Only genetic diseases of monogeneous origin"],
    correctAnswer: 0,
    explanation: "“DNA diet is specifically helpful in dieting, eating disorders, nutritional deficiencies, and lifestyle diseases like diabetes, cardiovascular diseases, etc.”",
    explanationAr: "“DNA diet is specifically helpful in dieting, eating disorders, nutritional deficiencies, and lifestyle diseases like diabetes, cardiovascular diseases, etc.”"
  },

  {
    id: 22,
    question: "In the DNA diet, which samples are sent for testing to extract the information used to suggest the appropriate diet chart?",
    questionAr: "In the DNA diet, which samples are sent for testing to extract the information used to suggest the appropriate diet chart?",
    type: 'multiple-choice',
    options: ["DNA and blood samples", "Urine and stool samples", "Saliva and hair samples only", "Skin and bone samples"],
    optionsAr: ["DNA and blood samples", "Urine and stool samples", "Saliva and hair samples only", "Skin and bone samples"],
    correctAnswer: 0,
    explanation: "“After the DNA and blood samples are sent for testing, the information is extracted from them and is used to suggest the appropriate diet chart for the individual.”",
    explanationAr: "“After the DNA and blood samples are sent for testing, the information is extracted from them and is used to suggest the appropriate diet chart for the individual.”"
  },

  {
    id: 23,
    question: "According to Figure 4 (Types of DNA Diet), how many types of DNA diet are shown?",
    questionAr: "According to Figure 4 (Types of DNA Diet), how many types of DNA diet are shown?",
    type: 'multiple-choice',
    options: ["Three", "Four", "Five", "Six"],
    optionsAr: ["Three", "Four", "Five", "Six"],
    correctAnswer: 3,
    explanation: "Figure 4 shows six types: High-Fat Diet, Low-Fat Diet, High-Protein Diet, Balanced Diet, High-Carbohydrate Diet, and Moderate-Protein Diet. (Text: “Some examples of varying DNA diets are as follows FIG 4”.)",
    explanationAr: "Figure 4 shows six types: High-Fat Diet, Low-Fat Diet, High-Protein Diet, Balanced Diet, High-Carbohydrate Diet, and Moderate-Protein Diet. (Text: “Some examples of varying DNA diets are as follows FIG 4”.)"
  },

  {
    id: 24,
    question: "According to Figure 4, which of the following foods is NOT listed under the High-Fat Diet?",
    questionAr: "According to Figure 4, which of the following foods is NOT listed under the High-Fat Diet?",
    type: 'multiple-choice',
    options: ["Salmon", "Nuts and seeds", "Olive oil", "Greek yogurt"],
    optionsAr: ["Salmon", "Nuts and seeds", "Olive oil", "Greek yogurt"],
    correctAnswer: 3,
    explanation: "From Figure 4: the High-Fat Diet includes salmon, nuts and seeds, olive oil and avocado. Greek yogurt appears under the High-Protein Diet and the Balanced Diet.",
    explanationAr: "From Figure 4: the High-Fat Diet includes salmon, nuts and seeds, olive oil and avocado. Greek yogurt appears under the High-Protein Diet and the Balanced Diet."
  },

  {
    id: 25,
    question: "According to Figure 4, soy and tofu are listed under which type of DNA diet?",
    questionAr: "According to Figure 4, soy and tofu are listed under which type of DNA diet?",
    type: 'multiple-choice',
    options: ["Low-Fat Diet", "High-Carbohydrate Diet", "Moderate-Protein Diet", "High-Fat Diet"],
    optionsAr: ["Low-Fat Diet", "High-Carbohydrate Diet", "Moderate-Protein Diet", "High-Fat Diet"],
    correctAnswer: 2,
    explanation: "From Figure 4: the Moderate-Protein Diet includes nuts, whole grains, legumes, quinoa, and soy and tofu.",
    explanationAr: "From Figure 4: the Moderate-Protein Diet includes nuts, whole grains, legumes, quinoa, and soy and tofu."
  },

  {
    id: 26,
    question: "It is known that genes carry facts about only ______ of diseases, like diabetes mellitus and obesity.",
    questionAr: "It is known that genes carry facts about only ______ of diseases, like diabetes mellitus and obesity.",
    type: 'multiple-choice',
    options: ["Five to ten percent", "Twenty to thirty percent", "Fifty percent", "Ninety percent"],
    optionsAr: ["Five to ten percent", "Twenty to thirty percent", "Fifty percent", "Ninety percent"],
    correctAnswer: 0,
    explanation: "“It is known that genes carry facts about only five to ten percent of diseases, like diabetes mellitus and obesity. Therefore, the DNA diets fail to provide complete knowledge of the individual diet that a person should follow.”",
    explanationAr: "“It is known that genes carry facts about only five to ten percent of diseases, like diabetes mellitus and obesity. Therefore, the DNA diets fail to provide complete knowledge of the individual diet that a person should follow.”"
  },

  {
    id: 27,
    question: "The DNA diet is trendy for weight loss.",
    questionAr: "The DNA diet is trendy for weight loss.",
    type: 'true-false',
    options: ["True", "False"],
    optionsAr: ["True", "False"],
    correctAnswer: 0,
    explanation: "“The DNA diet is trendy for weight loss.”",
    explanationAr: "“The DNA diet is trendy for weight loss.”"
  },

  {
    id: 28,
    question: "According to the conclusion, because the DNA diet lacks research in crucial areas, it is advisable to:",
    questionAr: "According to the conclusion, because the DNA diet lacks research in crucial areas, it is advisable to:",
    type: 'multiple-choice',
    options: ["Follow it without consulting anyone", "Consult a registered physician and a dietician mandatorily before giving it a try", "Completely exclude a type of food from the diet", "Stop eating carbohydrates"],
    optionsAr: ["Follow it without consulting anyone", "Consult a registered physician and a dietician mandatorily before giving it a try", "Completely exclude a type of food from the diet", "Stop eating carbohydrates"],
    correctAnswer: 1,
    explanation: "“But, today, it lacks research in crucial areas, so it is advisable to consult a registered physician and a dietician mandatorily before giving it a try.”",
    explanationAr: "“But, today, it lacks research in crucial areas, so it is advisable to consult a registered physician and a dietician mandatorily before giving it a try.”"
  }
]


// ═══════════════════════════════════════════════════════════════
// الجزء 12: بنك الأسئلة الشفوي - المحاضرة 3
// ═══════════════════════════════════════════════════════════════

export const quizPart12: Question[] = [

  {
    id: 1,
    question: "Phenylketonuria (PKU) is an autosomal recessive disease that is typically caused by a deficiency of:",
    questionAr: "Phenylketonuria (PKU) is an autosomal recessive disease that is typically caused by a deficiency of:",
    type: 'multiple-choice',
    options: ["Tetrahydrobiopterin", "Phenylalanine hydroxylase (PAH)", "Tyrosinase", "Lactase"],
    optionsAr: ["Tetrahydrobiopterin", "Phenylalanine hydroxylase (PAH)", "Tyrosinase", "Lactase"],
    correctAnswer: 1,
    explanation: "“Phenylketonuria (PKU) is an autosomal recessive disease that is typically caused by a deficiency of phenylalanine hydroxylase (PAH).”",
    explanationAr: "“Phenylketonuria (PKU) is an autosomal recessive disease that is typically caused by a deficiency of phenylalanine hydroxylase (PAH).”"
  },

  {
    id: 2,
    question: "The condition specifically referred to as malignant PKU is caused by a deficiency of:",
    questionAr: "The condition specifically referred to as malignant PKU is caused by a deficiency of:",
    type: 'multiple-choice',
    options: ["Phenylalanine hydroxylase", "Tetrahydrobiopterin cofactor/BH4", "Tyrosine", "Phenylpyruvate"],
    optionsAr: ["Phenylalanine hydroxylase", "Tetrahydrobiopterin cofactor/BH4", "Tyrosine", "Phenylpyruvate"],
    correctAnswer: 1,
    explanation: "“It can also be caused by a deficiency of tetrahydrobiopterin cofactor/BH4 (this condition is specifically referred to as malignant PKU).”",
    explanationAr: "“It can also be caused by a deficiency of tetrahydrobiopterin cofactor/BH4 (this condition is specifically referred to as malignant PKU).”"
  },

  {
    id: 3,
    question: "According to the PKU figure, the enzyme phenylalanine hydroxylase converts ______ to ______, and this step is blocked in PKU.",
    questionAr: "According to the PKU figure, the enzyme phenylalanine hydroxylase converts ______ to ______, and this step is blocked in PKU.",
    type: 'multiple-choice',
    options: ["Tyrosine; phenylalanine", "Phenylalanine; tyrosine", "Phenylalanine; phenylpyruvate", "Dihydrobiopterin; tetrahydrobiopterin"],
    optionsAr: ["Tyrosine; phenylalanine", "Phenylalanine; tyrosine", "Phenylalanine; phenylpyruvate", "Dihydrobiopterin; tetrahydrobiopterin"],
    correctAnswer: 1,
    explanation: "From the figure: Phenylalanine → (phenylalanine hydroxylase, marked X) → Tyrosine, which leads to oxidation, protein synthesis, catecholamines, thyroxine and melanin. The tetrahydrobiopterin ↔ dihydrobiopterin cycle is also marked X, and phenylalanine is diverted to phenylpyruvate, then phenyllactate and phenylacetate.",
    explanationAr: "From the figure: Phenylalanine → (phenylalanine hydroxylase, marked X) → Tyrosine, which leads to oxidation, protein synthesis, catecholamines, thyroxine and melanin. The tetrahydrobiopterin ↔ dihydrobiopterin cycle is also marked X, and phenylalanine is diverted to phenylpyruvate, then phenyllactate and phenylacetate."
  },

  {
    id: 4,
    question: "Which of the following give urine a characteristic “musty” or “mousey” odor in PKU?",
    questionAr: "Which of the following give urine a characteristic “musty” or “mousey” odor in PKU?",
    type: 'multiple-choice',
    options: ["Phenyllactate, phenylacetate, and phenylpyruvate", "Tyrosine and melanin", "Glucose and fructose", "Lactate and pyruvate"],
    optionsAr: ["Phenyllactate, phenylacetate, and phenylpyruvate", "Tyrosine and melanin", "Glucose and fructose", "Lactate and pyruvate"],
    correctAnswer: 0,
    explanation: "“This increase in phenylalanine will also lead to elevated levels of phenylalanine metabolites such as phenyllactate, phenylacetate, and phenylpyruvate, which give urine a characteristic “musty” or “mousey” odor.”",
    explanationAr: "“This increase in phenylalanine will also lead to elevated levels of phenylalanine metabolites such as phenyllactate, phenylacetate, and phenylpyruvate, which give urine a characteristic “musty” or “mousey” odor.”"
  },

  {
    id: 5,
    question: "Tyrosine will also be deficient in PKU patients because it is derived from phenylalanine.",
    questionAr: "Tyrosine will also be deficient in PKU patients because it is derived from phenylalanine.",
    type: 'true-false',
    options: ["True", "False"],
    optionsAr: ["True", "False"],
    correctAnswer: 0,
    explanation: "“Tyrosine will also be deficient in patients because it is derived from phenylalanine.”",
    explanationAr: "“Tyrosine will also be deficient in patients because it is derived from phenylalanine.”"
  },

  {
    id: 6,
    question: "Hypopigmentation is common in PKU patients because melanin formation starts with:",
    questionAr: "Hypopigmentation is common in PKU patients because melanin formation starts with:",
    type: 'multiple-choice',
    options: ["Hydroxylation of tyrosine, a process inhibited by high levels of phenylalanine", "Hydroxylation of tryptophan, a process inhibited by low levels of phenylalanine", "Methylation of DNA", "Oxidation of phenylpyruvate"],
    optionsAr: ["Hydroxylation of tyrosine, a process inhibited by high levels of phenylalanine", "Hydroxylation of tryptophan, a process inhibited by low levels of phenylalanine", "Methylation of DNA", "Oxidation of phenylpyruvate"],
    correctAnswer: 0,
    explanation: "“Hypopigmentation is common in patients (fair her, blue eyes, light skin color) simply because melanin formation starts with hydroxylation of tyrosine, a process inhibited by high levels of phenylalanine in PKU.”",
    explanationAr: "“Hypopigmentation is common in patients (fair her, blue eyes, light skin color) simply because melanin formation starts with hydroxylation of tyrosine, a process inhibited by high levels of phenylalanine in PKU.”"
  },

  {
    id: 7,
    question: "Which of the following is NOT one of the other signs of PKU mentioned in the lecture?",
    questionAr: "Which of the following is NOT one of the other signs of PKU mentioned in the lecture?",
    type: 'multiple-choice',
    options: ["Seizures", "Microcephaly", "Tremor", "Macrocephaly"],
    optionsAr: ["Seizures", "Microcephaly", "Tremor", "Macrocephaly"],
    correctAnswer: 3,
    explanation: "“Other signs can include seizures, microcephaly,tremor and eczema.”",
    explanationAr: "“Other signs can include seizures, microcephaly,tremor and eczema.”"
  },

  {
    id: 8,
    question: "Serum analysis of phenylalanine is the initial step in screening patients for PKU. Levels above ______ are suspicious.",
    questionAr: "Serum analysis of phenylalanine is the initial step in screening patients for PKU. Levels above ______ are suspicious.",
    type: 'multiple-choice',
    options: ["60 mcmol/L", "90 mcmol/L", "120 mcmol/L", "240 mcmol/L"],
    optionsAr: ["60 mcmol/L", "90 mcmol/L", "120 mcmol/L", "240 mcmol/L"],
    correctAnswer: 2,
    explanation: "“Serum analysis of phenylalanine is the initial step in screening patients for PKU. Levels above > 120 mcmol/L are suspicious.”",
    explanationAr: "“Serum analysis of phenylalanine is the initial step in screening patients for PKU. Levels above > 120 mcmol/L are suspicious.”"
  },

  {
    id: 9,
    question: "Which artificial sweetener must be avoided in PKU patients because it contains phenylalanine?",
    questionAr: "Which artificial sweetener must be avoided in PKU patients because it contains phenylalanine?",
    type: 'multiple-choice',
    options: ["Aspartame", "Saccharin", "Sucralose", "Stevia"],
    optionsAr: ["Aspartame", "Saccharin", "Sucralose", "Stevia"],
    correctAnswer: 0,
    explanation: "“Aspartame (artificial sweetener) must be avoided in PKU patients because it contains phenylalanine.”",
    explanationAr: "“Aspartame (artificial sweetener) must be avoided in PKU patients because it contains phenylalanine.”"
  },

  {
    id: 10,
    question: "In the treatment of PKU, tyrosine is decreased in the patient’s diet.",
    questionAr: "In the treatment of PKU, tyrosine is decreased in the patient’s diet.",
    type: 'true-false',
    options: ["True", "False"],
    optionsAr: ["True", "False"],
    correctAnswer: 1,
    explanation: "“Phenylalanine restriction in the patient’s diet.” and “Tyrosine increase in the patient’s diet.”",
    explanationAr: "“Phenylalanine restriction in the patient’s diet.” and “Tyrosine increase in the patient’s diet.”"
  },

  {
    id: 11,
    question: "Newborn screening for PKU occurs ______ after birth because at birth enzyme levels will be normal due to maternal supply in the baby’s blood stream.",
    questionAr: "Newborn screening for PKU occurs ______ after birth because at birth enzyme levels will be normal due to maternal supply in the baby’s blood stream.",
    type: 'multiple-choice',
    options: ["2-3 days", "2-3 weeks", "2-3 months", "Immediately at birth"],
    optionsAr: ["2-3 days", "2-3 weeks", "2-3 months", "Immediately at birth"],
    correctAnswer: 0,
    explanation: "“Newborn screening for this condition occurs 2-3 days after birth because at birth enzyme levels will be normal due to maternal supply in the baby’s blood stream.”",
    explanationAr: "“Newborn screening for this condition occurs 2-3 days after birth because at birth enzyme levels will be normal due to maternal supply in the baby’s blood stream.”"
  },

  {
    id: 12,
    question: "PKU is a genetic condition that is preventible.",
    questionAr: "PKU is a genetic condition that is preventible.",
    type: 'true-false',
    options: ["True", "False"],
    optionsAr: ["True", "False"],
    correctAnswer: 1,
    explanation: "“This genetic condition is not preventible, but is screened for in the US”",
    explanationAr: "“This genetic condition is not preventible, but is screened for in the US”"
  },

  {
    id: 13,
    question: "Vitamin E affects all genes by its:",
    questionAr: "Vitamin E affects all genes by its:",
    type: 'multiple-choice',
    options: ["Protective action against free radical damage on the genetic material of the DNA", "Role in the synthesis of FAD", "Role in the synthesis of NAD", "Role in the manufacture of purine"],
    optionsAr: ["Protective action against free radical damage on the genetic material of the DNA", "Role in the synthesis of FAD", "Role in the synthesis of NAD", "Role in the manufacture of purine"],
    correctAnswer: 0,
    explanation: "“it was found that vitamin E affects all genes by its protective action against free radical damage on the genetic material of the DNA.”",
    explanationAr: "“it was found that vitamin E affects all genes by its protective action against free radical damage on the genetic material of the DNA.”"
  },

  {
    id: 14,
    question: "Thiamine “vitamin B1” affects all genes in terms of being considered part of the synthesis of:",
    questionAr: "Thiamine “vitamin B1” affects all genes in terms of being considered part of the synthesis of:",
    type: 'multiple-choice',
    options: ["Flavin adenine dinucleotide (FAD)", "Thiamine pyrophosphate (TPP)", "Nicotinamide adenine dinucleotide (NAD)", "Adenosine triphosphate (ATP)"],
    optionsAr: ["Flavin adenine dinucleotide (FAD)", "Thiamine pyrophosphate (TPP)", "Nicotinamide adenine dinucleotide (NAD)", "Adenosine triphosphate (ATP)"],
    correctAnswer: 1,
    explanation: "“…thiamine, “vitamin B1”, also affects all genes in terms of being considered part of the synthesis of thiamine pyrophosphate (TPP), which plays a role in supplying vital energy to the body.”",
    explanationAr: "“…thiamine, “vitamin B1”, also affects all genes in terms of being considered part of the synthesis of thiamine pyrophosphate (TPP), which plays a role in supplying vital energy to the body.”"
  },

  {
    id: 15,
    question: "Riboflavin “vitamin B2” affects all genes in terms of being considered part of the composition of:",
    questionAr: "Riboflavin “vitamin B2” affects all genes in terms of being considered part of the composition of:",
    type: 'multiple-choice',
    options: ["Thiamine pyrophosphate (TPP)", "Nicotinamide adenine dinucleotide (NAD)", "Flavin adenine dinucleotide (FAD)", "Purine"],
    optionsAr: ["Thiamine pyrophosphate (TPP)", "Nicotinamide adenine dinucleotide (NAD)", "Flavin adenine dinucleotide (FAD)", "Purine"],
    correctAnswer: 2,
    explanation: "“…the riboflavin “vitamin B2” affects all genes in terms of being considered part of the composition of the biological material Flavin adenine dInuclotide (FAD), which plays a major role in the production of the vital energy complex important for the body adenosine triphosphate (ATP).”",
    explanationAr: "“…the riboflavin “vitamin B2” affects all genes in terms of being considered part of the composition of the biological material Flavin adenine dInuclotide (FAD), which plays a major role in the production of the vital energy complex important for the body adenosine triphosphate (ATP).”"
  },

  {
    id: 16,
    question: "Niacin affects all genes in terms of being considered part of the synthesis of:",
    questionAr: "Niacin affects all genes in terms of being considered part of the synthesis of:",
    type: 'multiple-choice',
    options: ["Flavin adenine dinucleotide (FAD)", "Thiamine pyrophosphate (TPP)", "Nicotinamide adenine dinucleotide (NAD)", "Nucleic acids only"],
    optionsAr: ["Flavin adenine dinucleotide (FAD)", "Thiamine pyrophosphate (TPP)", "Nicotinamide adenine dinucleotide (NAD)", "Nucleic acids only"],
    correctAnswer: 2,
    explanation: "“It affects all genes in terms of being considered part of the synthesis of nicotinamidadenine dinuclotide (NAD), and therefore it plays a role in the production of the important bioenergy compound of the body, adenosine triphosphate (ATP).”",
    explanationAr: "“It affects all genes in terms of being considered part of the synthesis of nicotinamidadenine dinuclotide (NAD), and therefore it plays a role in the production of the important bioenergy compound of the body, adenosine triphosphate (ATP).”"
  },

  {
    id: 17,
    question: "Which vitamin affects all genes with its activity related to the manufacture of the nitrogenous bases that enter into the formation of nucleic acids?",
    questionAr: "Which vitamin affects all genes with its activity related to the manufacture of the nitrogenous bases that enter into the formation of nucleic acids?",
    type: 'multiple-choice',
    options: ["Vitamin B6", "Vitamin E", "Thiamine", "Niacin"],
    optionsAr: ["Vitamin B6", "Vitamin E", "Thiamine", "Niacin"],
    correctAnswer: 0,
    explanation: "“And it was found that vitamin “B6” affects all genes with its activity related to the manufacture of purine and premen in the body, which are the nitrogenous bases that enter into the formation of nucleic acids.”",
    explanationAr: "“And it was found that vitamin “B6” affects all genes with its activity related to the manufacture of purine and premen in the body, which are the nitrogenous bases that enter into the formation of nucleic acids.”"
  },

  {
    id: 18,
    question: "Beef liver or chicken liver gives how many of the five required vitamins affecting genes?",
    questionAr: "Beef liver or chicken liver gives how many of the five required vitamins affecting genes?",
    type: 'multiple-choice',
    options: ["Two", "Three", "Four", "All five"],
    optionsAr: ["Two", "Three", "Four", "All five"],
    correctAnswer: 3,
    explanation: "“1- beef liver or chicken liver, which is It gives the five required vitamins.”",
    explanationAr: "“1- beef liver or chicken liver, which is It gives the five required vitamins.”"
  },

  {
    id: 19,
    question: "A night of “wheat with milk” (Balila) with bananas: Balila gives four vitamins, which are:",
    questionAr: "A night of “wheat with milk” (Balila) with bananas: Balila gives four vitamins, which are:",
    type: 'multiple-choice',
    options: ["E – B1 – B2 – niacin", "E – niacin – B6 – B1", "B1 – B2 – B6 – niacin", "E – B2 – B6 – B1"],
    optionsAr: ["E – B1 – B2 – niacin", "E – niacin – B6 – B1", "B1 – B2 – B6 – niacin", "E – B2 – B6 – B1"],
    correctAnswer: 0,
    explanation: "“2-: a night of “wheat with milk” with bananas, where Balila gives four vitamins “E - B1 - B2 - niacin”, and gives bananas B6.”",
    explanationAr: "“2-: a night of “wheat with milk” with bananas, where Balila gives four vitamins “E - B1 - B2 - niacin”, and gives bananas B6.”"
  },

  {
    id: 20,
    question: "Mackerel or salmon gives three vitamins, namely ______, and lentils give vitamins ______.",
    questionAr: "Mackerel or salmon gives three vitamins, namely ______, and lentils give vitamins ______.",
    type: 'multiple-choice',
    options: ["E – niacin – B6; B1 – B2", "E – B1 – B2; niacin – B6", "B1 – B2 – B6; E – niacin", "E – niacin – B1; B2 – B6"],
    optionsAr: ["E – niacin – B6; B1 – B2", "E – B1 – B2; niacin – B6", "B1 – B2 – B6; E – niacin", "E – niacin – B1; B2 – B6"],
    correctAnswer: 0,
    explanation: "“3- mackerel or salmon, and lentils; Where mackerel or salmon gives three vitamins, namely “E - niacin - B6”, and lentils give vitamin B1 - B2.”",
    explanationAr: "“3- mackerel or salmon, and lentils; Where mackerel or salmon gives three vitamins, namely “E - niacin - B6”, and lentils give vitamin B1 - B2.”"
  },

  {
    id: 21,
    question: "In the meal of peanuts, yogurt, dried apricots and sesame paste, which food gives vitamin B2?",
    questionAr: "In the meal of peanuts, yogurt, dried apricots and sesame paste, which food gives vitamin B2?",
    type: 'multiple-choice',
    options: ["Peanut", "Tahini", "Yogurt", "Dried apricot"],
    optionsAr: ["Peanut", "Tahini", "Yogurt", "Dried apricot"],
    correctAnswer: 2,
    explanation: "“4- peanuts and yogurt and dried apricots and sesame paste.. where gives peanut vitamin «e - niacin», and give tahini vitamin «B1», gives yogurt vitamin «B 2», and gives dried vitamin apricot «6».”",
    explanationAr: "“4- peanuts and yogurt and dried apricots and sesame paste.. where gives peanut vitamin «e - niacin», and give tahini vitamin «B1», gives yogurt vitamin «B 2», and gives dried vitamin apricot «6».”"
  },

  {
    id: 22,
    question: "Selenium is considered a strong antioxidant, which supports many vital processes in the body, especially if selenium is associated with:",
    questionAr: "Selenium is considered a strong antioxidant, which supports many vital processes in the body, especially if selenium is associated with:",
    type: 'multiple-choice',
    options: ["Vitamin E", "Vitamin D", "Vitamin K", "Folic acid"],
    optionsAr: ["Vitamin E", "Vitamin D", "Vitamin K", "Folic acid"],
    correctAnswer: 0,
    explanation: "“Selenium is one of the important elements, which belongs to the category of mineral salts, and selenium is considered a strong antioxidant, which supports many vital processes in the body, especially if selenium is associated with vitamin E.”",
    explanationAr: "“Selenium is one of the important elements, which belongs to the category of mineral salts, and selenium is considered a strong antioxidant, which supports many vital processes in the body, especially if selenium is associated with vitamin E.”"
  },

  {
    id: 23,
    question: "In a study on men at risk of prostate cancer, how much cauliflower were they fed for a year, resulting in a change in gene expression that reduces the risk of prostate cancer?",
    questionAr: "In a study on men at risk of prostate cancer, how much cauliflower were they fed for a year, resulting in a change in gene expression that reduces the risk of prostate cancer?",
    type: 'multiple-choice',
    options: ["100 grams", "200 grams", "400 grams", "800 grams"],
    optionsAr: ["100 grams", "200 grams", "400 grams", "800 grams"],
    correctAnswer: 2,
    explanation: "“In another study conducted on men at risk of prostate cancer who were fed 400 grams of cauliflower for a year, scientists observed a change in gene expression that reduces the risk of prostate cancer.”",
    explanationAr: "“In another study conducted on men at risk of prostate cancer who were fed 400 grams of cauliflower for a year, scientists observed a change in gene expression that reduces the risk of prostate cancer.”"
  },

  {
    id: 24,
    question: "People who have a certain type of gene known as ______ do not give the same result when fed selenium-rich food such as cauliflower.",
    questionAr: "People who have a certain type of gene known as ______ do not give the same result when fed selenium-rich food such as cauliflower.",
    type: 'multiple-choice',
    options: ["GSTM1 genotype", "677T-allele", "Agouti", "AMY1"],
    optionsAr: ["GSTM1 genotype", "677T-allele", "Agouti", "AMY1"],
    correctAnswer: 0,
    explanation: "“…People who have a certain type of gene known as (GSTM1 genotype) leads itself to prostate carcinogenesis.”",
    explanationAr: "“…People who have a certain type of gene known as (GSTM1 genotype) leads itself to prostate carcinogenesis.”"
  },

  {
    id: 25,
    question: "In another study, scientists concluded that large amounts of folic acid lead to enhancing the growth of tumors due to its role in the secretion of DNA.",
    questionAr: "In another study, scientists concluded that large amounts of folic acid lead to enhancing the growth of tumors due to its role in the secretion of DNA.",
    type: 'true-false',
    options: ["True", "False"],
    optionsAr: ["True", "False"],
    correctAnswer: 0,
    explanation: "“In another study examining the effect of large amounts of folic acid on health, the scientists concluded that the increase leads to enhancing the growth of tumors due to its role in the secretion of DNA.”",
    explanationAr: "“In another study examining the effect of large amounts of folic acid on health, the scientists concluded that the increase leads to enhancing the growth of tumors due to its role in the secretion of DNA.”"
  },

  {
    id: 26,
    question: "In the Agouti gene study, pregnant mice were fed supplements rich in ______, and the result was a change in the color of the first children’s fur to brown.",
    questionAr: "In the Agouti gene study, pregnant mice were fed supplements rich in ______, and the result was a change in the color of the first children’s fur to brown.",
    type: 'multiple-choice',
    options: ["Vitamin B12 and folic acid", "Vitamin E and selenium", "Genistein and catechins", "Vitamin D and calcium"],
    optionsAr: ["Vitamin B12 and folic acid", "Vitamin E and selenium", "Genistein and catechins", "Vitamin D and calcium"],
    correctAnswer: 0,
    explanation: "“…they fed the first of them with nutritional supplements rich in vitamin B12 and folic acid, and the other did not take any nutritional supplement. The result was a change in the color of the first children’s fur to brown, while the children of the other sample maintained the same characteristics of the mother and came out with a matching yellow color.”",
    explanationAr: "“…they fed the first of them with nutritional supplements rich in vitamin B12 and folic acid, and the other did not take any nutritional supplement. The result was a change in the color of the first children’s fur to brown, while the children of the other sample maintained the same characteristics of the mother and came out with a matching yellow color.”"
  },

  {
    id: 27,
    question: "Genistein is a ______ found in soybeans and other plants, and a study showed that it activates genes that lead to the death of cancerous breast cells and reduce their growth.",
    questionAr: "Genistein is a ______ found in soybeans and other plants, and a study showed that it activates genes that lead to the death of cancerous breast cells and reduce their growth.",
    type: 'multiple-choice',
    options: ["Polyphenol", "Mineral", "Amino acid", "Fatty acid"],
    optionsAr: ["Polyphenol", "Mineral", "Amino acid", "Fatty acid"],
    correctAnswer: 0,
    explanation: "“Genistein Is a polyphenol found in soybeans and other plants.” and “And a study showed that genistein activates genes that lead to the death of cancerous breast cells and reduce their growth.”",
    explanationAr: "“Genistein Is a polyphenol found in soybeans and other plants.” and “And a study showed that genistein activates genes that lead to the death of cancerous breast cells and reduce their growth.”"
  },

  {
    id: 28,
    question: "In the study of catechins in tea on mice, after how long of feeding a high-fat diet were catechins added to the diet, leading to weight reduction?",
    questionAr: "In the study of catechins in tea on mice, after how long of feeding a high-fat diet were catechins added to the diet, leading to weight reduction?",
    type: 'multiple-choice',
    options: ["Four days", "Four weeks", "Four months", "Four years"],
    optionsAr: ["Four days", "Four weeks", "Four months", "Four years"],
    correctAnswer: 2,
    explanation: "“After four months of feeding the mice a high-fat diet that led to an increase in weight, fat accumulation, and the secretion of leptin, catechins were added to the diet, which led to weight reduction, and leptin, by activating the transcription (Medium-chain acyl COA dehydrogenase) that may stimulate the burning process.”",
    explanationAr: "“After four months of feeding the mice a high-fat diet that led to an increase in weight, fat accumulation, and the secretion of leptin, catechins were added to the diet, which led to weight reduction, and leptin, by activating the transcription (Medium-chain acyl COA dehydrogenase) that may stimulate the burning process.”"
  },

  {
    id: 29,
    question: "In metastasis, if breast cancer spreads to the lung, the cancer cells in the lung are lung cancer cells, not breast cancer cells.",
    questionAr: "In metastasis, if breast cancer spreads to the lung, the cancer cells in the lung are lung cancer cells, not breast cancer cells.",
    type: 'true-false',
    options: ["True", "False"],
    optionsAr: ["True", "False"],
    correctAnswer: 1,
    explanation: "“For example, if breast cancer spreads to the lung, the cancer cells in the lung are breast cancer cells, not lung cancer cells.” and “The new, metastatic tumor is the same type of cancer as the primary tumor.”",
    explanationAr: "“For example, if breast cancer spreads to the lung, the cancer cells in the lung are breast cancer cells, not lung cancer cells.” and “The new, metastatic tumor is the same type of cancer as the primary tumor.”"
  },

  {
    id: 30,
    question: "According to the WHO, around what fraction of cancer deaths are due to high body mass index, low fruit and vegetable intake, lack of physical activity, tobacco use and alcohol use?",
    questionAr: "According to the WHO, around what fraction of cancer deaths are due to high body mass index, low fruit and vegetable intake, lack of physical activity, tobacco use and alcohol use?",
    type: 'multiple-choice',
    options: ["One tenth", "One quarter", "One third", "One half"],
    optionsAr: ["One tenth", "One quarter", "One third", "One half"],
    correctAnswer: 2,
    explanation: "“Around one third of cancer deaths are due to high body mass index, low fruit and vegetable intake, lack of physical activity, tobacco use and alcohol use.”",
    explanationAr: "“Around one third of cancer deaths are due to high body mass index, low fruit and vegetable intake, lack of physical activity, tobacco use and alcohol use.”"
  },

  {
    id: 31,
    question: "According to Fig. 21 (Cancer cell metabolism), the two major nutrients consumed by cancer cells are:",
    questionAr: "According to Fig. 21 (Cancer cell metabolism), the two major nutrients consumed by cancer cells are:",
    type: 'multiple-choice',
    options: ["Glutamine and glucose", "Serine and glycine", "Lipids and nucleotides", "Glutamate and lactate"],
    optionsAr: ["Glutamine and glucose", "Serine and glycine", "Lipids and nucleotides", "Glutamate and lactate"],
    correctAnswer: 0,
    explanation: "“Fig. 21 Cancer cell metabolism. The two major nutrients consumed by cancer cells are the amino acid glutamine and glucose, which provide precursors for (i) nucleotides, (ii) the amino acids serine and glycine and (iii) lipids. Inside mitochondria glutamine is converted into glutamate.”",
    explanationAr: "“Fig. 21 Cancer cell metabolism. The two major nutrients consumed by cancer cells are the amino acid glutamine and glucose, which provide precursors for (i) nucleotides, (ii) the amino acids serine and glycine and (iii) lipids. Inside mitochondria glutamine is converted into glutamate.”"
  }
]


// ═══════════════════════════════════════════════════════════════
// الجزء 13: بنك الأسئلة الشفوي - المحاضرة 4
// ═══════════════════════════════════════════════════════════════

export const quizPart13: Question[] = [

  {
    id: 1,
    question: "Nutrigenomics aims to describe, characterize and integrate the interactions between:",
    questionAr: "Nutrigenomics aims to describe, characterize and integrate the interactions between:",
    type: 'multiple-choice',
    options: ["Diet and gene expression genome-wide", "Diet and blood pressure", "Genes and chromosomes only", "Exercise and metabolism"],
    optionsAr: ["Diet and gene expression genome-wide", "Diet and blood pressure", "Genes and chromosomes only", "Exercise and metabolism"],
    correctAnswer: 0,
    explanation: "“Nutrigenomics aims to describe, characterize and integrate these interactions between diet and gene expression genome-wide.”",
    explanationAr: "“Nutrigenomics aims to describe, characterize and integrate these interactions between diet and gene expression genome-wide.”"
  },

  {
    id: 2,
    question: "Human individuals that are genetically at risk for T2D, but not yet in a pre-diabetic state, may be recommended a customized diet, in order to avoid developing the disease.",
    questionAr: "Human individuals that are genetically at risk for T2D, but not yet in a pre-diabetic state, may be recommended a customized diet, in order to avoid developing the disease.",
    type: 'true-false',
    options: ["True", "False"],
    optionsAr: ["True", "False"],
    correctAnswer: 0,
    explanation: "“For example, human individuals that are genetically at risk for T2D, but not yet in a pre-diabetic state, may be recommended a customized diet, in order to avoid developing the disease.”",
    explanationAr: "“For example, human individuals that are genetically at risk for T2D, but not yet in a pre-diabetic state, may be recommended a customized diet, in order to avoid developing the disease.”"
  },

  {
    id: 3,
    question: "In nutrigenomics, some dietary molecules can have a direct effect on gene expression (A in Fig. 4). Which of the following describes (C in Fig. 4)?",
    questionAr: "In nutrigenomics, some dietary molecules can have a direct effect on gene expression (A in Fig. 4). Which of the following describes (C in Fig. 4)?",
    type: 'multiple-choice',
    options: ["Modulate, after being metabolized, the activity of a transcription factor", "Stimulate a signal transduction cascade that ends with the induction of a transcription factor", "Have a direct effect on gene expression", "Degrade DNA"],
    optionsAr: ["Modulate, after being metabolized, the activity of a transcription factor", "Stimulate a signal transduction cascade that ends with the induction of a transcription factor", "Have a direct effect on gene expression", "Degrade DNA"],
    correctAnswer: 1,
    explanation: "“Some of these molecules can (i) have a direct effect on gene expression (A in Fig. 4), (ii) modulate, after being metabolized, the activity of a transcription factor (B in Fig. 4) or (iii) stimulate a signal transduction cascade that ends with the induction of a transcription factor (C in Fig. 4).”",
    explanationAr: "“Some of these molecules can (i) have a direct effect on gene expression (A in Fig. 4), (ii) modulate, after being metabolized, the activity of a transcription factor (B in Fig. 4) or (iii) stimulate a signal transduction cascade that ends with the induction of a transcription factor (C in Fig. 4).”"
  },

  {
    id: 4,
    question: "According to the Fig. 2 caption (Basis of nutrigenomics), nutritional compounds may (a) ______.",
    questionAr: "According to the Fig. 2 caption (Basis of nutrigenomics), nutritional compounds may (a) ______.",
    type: 'multiple-choice',
    options: ["Act as direct ligands for transcription factors", "Be transcription factor modulators after a chemical conversion", "Serve as activators of signal transduction cascades", "Degrade vitamin D"],
    optionsAr: ["Act as direct ligands for transcription factors", "Be transcription factor modulators after a chemical conversion", "Serve as activators of signal transduction cascades", "Degrade vitamin D"],
    correctAnswer: 0,
    explanation: "“…they may (a) act as direct ligands for transcription factors, (b) be transcription factor modulators after a chemical conversion in primary or secondary metabolic pathways or (c) serve as activators of signal transduction cascades that end with the activation of a transcription factor.”",
    explanationAr: "“…they may (a) act as direct ligands for transcription factors, (b) be transcription factor modulators after a chemical conversion in primary or secondary metabolic pathways or (c) serve as activators of signal transduction cascades that end with the activation of a transcription factor.”"
  },

  {
    id: 5,
    question: "Vitamin D can be obtained in its D3 form from animals such as fatty fish, or as ______ from plants or fungi.",
    questionAr: "Vitamin D can be obtained in its D3 form from animals such as fatty fish, or as ______ from plants or fungi.",
    type: 'multiple-choice',
    options: ["D1", "D2", "D4", "D5"],
    optionsAr: ["D1", "D2", "D4", "D5"],
    correctAnswer: 1,
    explanation: "“Vitamin D is a micronutrient that can be obtained in its D 3 from animals, such as fatty fish, or as D 2 from plants or fungi (Fig. 5).”",
    explanationAr: "“Vitamin D is a micronutrient that can be obtained in its D 3 from animals, such as fatty fish, or as D 2 from plants or fungi (Fig. 5).”"
  },

  {
    id: 6,
    question: "The vitamin D3 production pathway in humans starts in the skin from ______ and uses essentially the energy of UV-B radiation from sunlight.",
    questionAr: "The vitamin D3 production pathway in humans starts in the skin from ______ and uses essentially the energy of UV-B radiation from sunlight.",
    type: 'multiple-choice',
    options: ["7-dehydrocholesterol", "Cholesterol esters", "Tyrosine", "Phenylalanine"],
    optionsAr: ["7-dehydrocholesterol", "Cholesterol esters", "Tyrosine", "Phenylalanine"],
    correctAnswer: 0,
    explanation: "“…it is critical to use their own vitamin D 3 production pathway, which starts in the skin from 7-dehydrocholesterol and uses essentially the energy of UV-B radiation from sunlight (Fig. 5).”",
    explanationAr: "“…it is critical to use their own vitamin D 3 production pathway, which starts in the skin from 7-dehydrocholesterol and uses essentially the energy of UV-B radiation from sunlight (Fig. 5).”"
  },

  {
    id: 7,
    question: "According to Fig. 5, the UV-B radiation that reaches the skin has a wavelength of:",
    questionAr: "According to Fig. 5, the UV-B radiation that reaches the skin has a wavelength of:",
    type: 'multiple-choice',
    options: ["190-215 nm", "290-315 nm", "390-415 nm", "490-515 nm"],
    optionsAr: ["190-215 nm", "290-315 nm", "390-415 nm", "490-515 nm"],
    correctAnswer: 1,
    explanation: "From Fig. 5: “UV-B (290-315nm)” reaches the skin, converting 7- Dehydrocholesterol to Pre-vitamin D3, which becomes Vitamin D3 with Heat.",
    explanationAr: "From Fig. 5: “UV-B (290-315nm)” reaches the skin, converting 7- Dehydrocholesterol to Pre-vitamin D3, which becomes Vitamin D3 with Heat."
  },

  {
    id: 8,
    question: "According to Fig. 5, which enzyme in the kidney converts 25-Hydroxyvitamin D3 to 1α,25-Dihydroxyvitamin D3 (the most active form)?",
    questionAr: "According to Fig. 5, which enzyme in the kidney converts 25-Hydroxyvitamin D3 to 1α,25-Dihydroxyvitamin D3 (the most active form)?",
    type: 'multiple-choice',
    options: ["25-OHase", "1α-OHase", "24-OHase", "Amylase"],
    optionsAr: ["25-OHase", "1α-OHase", "24-OHase", "Amylase"],
    correctAnswer: 1,
    explanation: "From Fig. 5: the liver (25-OHase) produces 25-Hydroxyvitamin D3, then the kidney (1α-OHase) produces 1α,25-Dihydroxyvitamin D3 (“Most active form”). 24-OHase leads to degradation.",
    explanationAr: "From Fig. 5: the liver (25-OHase) produces 25-Hydroxyvitamin D3, then the kidney (1α-OHase) produces 1α,25-Dihydroxyvitamin D3 (“Most active form”). 24-OHase leads to degradation."
  },

  {
    id: 9,
    question: "Irrespective of its origin, vitamin D is hydroxylated in the liver and the kidney to its biologically most active metabolite:",
    questionAr: "Irrespective of its origin, vitamin D is hydroxylated in the liver and the kidney to its biologically most active metabolite:",
    type: 'multiple-choice',
    options: ["25(OH)D3", "1,25(OH)2D3", "7-dehydrocholesterol", "Pre-vitamin D3"],
    optionsAr: ["25(OH)D3", "1,25(OH)2D3", "7-dehydrocholesterol", "Pre-vitamin D3"],
    correctAnswer: 1,
    explanation: "“Irrespective of its origin, vitamin D is hydroxylated in the liver and the kidney to its biologically most active metabolite 1,25(OH) 2 D 3, which acts as a high- affinity ligand to the nuclear receptor VDR.”",
    explanationAr: "“Irrespective of its origin, vitamin D is hydroxylated in the liver and the kidney to its biologically most active metabolite 1,25(OH) 2 D 3, which acts as a high- affinity ligand to the nuclear receptor VDR.”"
  },

  {
    id: 10,
    question: "VDR is a transcription factor and regulates more than ______ genes that are involved in the control of calcium homeostasis, bone formation, innate and adaptive immunity and cellular growth.",
    questionAr: "VDR is a transcription factor and regulates more than ______ genes that are involved in the control of calcium homeostasis, bone formation, innate and adaptive immunity and cellular growth.",
    type: 'multiple-choice',
    options: ["10", "100", "1000", "10,000"],
    optionsAr: ["10", "100", "1000", "10,000"],
    correctAnswer: 2,
    explanation: "“VDR is a transcription factor and regulates more than 1000 genes that are involved in the control of calcium homeostasis, bone formation, innate and adaptive immunity and cellular growth.”",
    explanationAr: "“VDR is a transcription factor and regulates more than 1000 genes that are involved in the control of calcium homeostasis, bone formation, innate and adaptive immunity and cellular growth.”"
  },

  {
    id: 11,
    question: "Endogenous vitamin D3 production depends on the melanin content of the skin, i.e. darker skin color can be a very effective natural sunscreen.",
    questionAr: "Endogenous vitamin D3 production depends on the melanin content of the skin, i.e. darker skin color can be a very effective natural sunscreen.",
    type: 'true-false',
    options: ["True", "False"],
    optionsAr: ["True", "False"],
    correctAnswer: 0,
    explanation: "“Moreover, endogenous vitamin D 3 production depends on the melanin content of the skin, i.e. darker skin color can be a very effective natural sunscreen.”",
    explanationAr: "“Moreover, endogenous vitamin D 3 production depends on the melanin content of the skin, i.e. darker skin color can be a very effective natural sunscreen.”"
  },

  {
    id: 12,
    question: "Calcitriol binds to VDR, which then forms a heterodimer with the:",
    questionAr: "Calcitriol binds to VDR, which then forms a heterodimer with the:",
    type: 'multiple-choice',
    options: ["Retinoid-X receptor", "Insulin receptor", "Histone", "Amylase"],
    optionsAr: ["Retinoid-X receptor", "Insulin receptor", "Histone", "Amylase"],
    correctAnswer: 0,
    explanation: "“Calcitriol (the active form of vitamin D, 1,25-(OH)2vitamin D3) binds to VDR, which then forms a heterodimer with the retinoid-X receptor. The VDR heterodimer then enters the nucleus and binds to Vitamin D responsive elements (VDRE) in genomic DNA.”",
    explanationAr: "“Calcitriol (the active form of vitamin D, 1,25-(OH)2vitamin D3) binds to VDR, which then forms a heterodimer with the retinoid-X receptor. The VDR heterodimer then enters the nucleus and binds to Vitamin D responsive elements (VDRE) in genomic DNA.”"
  },

  {
    id: 13,
    question: "In humans, the vitamin D receptor is encoded by the VDR gene located on chromosome:",
    questionAr: "In humans, the vitamin D receptor is encoded by the VDR gene located on chromosome:",
    type: 'multiple-choice',
    options: ["1q21", "2q21", "12q13", "7q11"],
    optionsAr: ["1q21", "2q21", "12q13", "7q11"],
    correctAnswer: 2,
    explanation: "“In humans, the vitamin D receptor is encoded by the VDR gene located on chromosome 12q13.”",
    explanationAr: "“In humans, the vitamin D receptor is encoded by the VDR gene located on chromosome 12q13.”"
  },

  {
    id: 14,
    question: "Light skin has a base level of eumelanin pigmentation that has adapted to environments of low UV radiation, and light skin provides better absorption of ultraviolet radiation, which helps the body synthesize higher amounts of vitamin D.",
    questionAr: "Light skin has a base level of eumelanin pigmentation that has adapted to environments of low UV radiation, and light skin provides better absorption of ultraviolet radiation, which helps the body synthesize higher amounts of vitamin D.",
    type: 'true-false',
    options: ["True", "False"],
    optionsAr: ["True", "False"],
    correctAnswer: 0,
    explanation: "“Light skin is a human skin color that has a base level of eumelanin pigmentation that has adapted to environments of low UV radiation.” and “Light skin provides better absorption qualities of ultraviolet radiation, which helps the body to synthesize higher amounts of vitamin D for bodily processes such as calcium development.”",
    explanationAr: "“Light skin is a human skin color that has a base level of eumelanin pigmentation that has adapted to environments of low UV radiation.” and “Light skin provides better absorption qualities of ultraviolet radiation, which helps the body to synthesize higher amounts of vitamin D for bodily processes such as calcium development.”"
  },

  {
    id: 15,
    question: "Light-skinned people who live near the equator, where there is abundant sunlight, are at an increased risk of:",
    questionAr: "Light-skinned people who live near the equator, where there is abundant sunlight, are at an increased risk of:",
    type: 'multiple-choice',
    options: ["Folate depletion", "Vitamin D toxicity", "Lactose intolerance", "Phenylketonuria"],
    optionsAr: ["Folate depletion", "Vitamin D toxicity", "Lactose intolerance", "Phenylketonuria"],
    correctAnswer: 0,
    explanation: "“On the other hand, light-skinned people who live near the equator, where there is abundant sunlight, are at an increased risk of folate depletion. As a consequence of folate depletion, they are at a higher risk of DNA damage, birth defects, and numerous types of cancers, especially skin cancer.”",
    explanationAr: "“On the other hand, light-skinned people who live near the equator, where there is abundant sunlight, are at an increased risk of folate depletion. As a consequence of folate depletion, they are at a higher risk of DNA damage, birth defects, and numerous types of cancers, especially skin cancer.”"
  },

  {
    id: 16,
    question: "Humans with darker skin who live further from the tropics have low vitamin D levels, which also can lead to health complications, including a greater risk of developing:",
    questionAr: "Humans with darker skin who live further from the tropics have low vitamin D levels, which also can lead to health complications, including a greater risk of developing:",
    type: 'multiple-choice',
    options: ["Schizophrenia", "Phenylketonuria", "Cystic fibrosis", "Haemophilia"],
    optionsAr: ["Schizophrenia", "Phenylketonuria", "Cystic fibrosis", "Haemophilia"],
    correctAnswer: 0,
    explanation: "“Humans with darker skin who live further from the tropics have low vitamin D levels, which also can lead to health complications, both physical and mental, including a greater risk of developing schizophrenia.”",
    explanationAr: "“Humans with darker skin who live further from the tropics have low vitamin D levels, which also can lead to health complications, both physical and mental, including a greater risk of developing schizophrenia.”"
  },

  {
    id: 17,
    question: "The main evolutionary driver for skin darkening most likely was the protection of the photosensitive B vitamin:",
    questionAr: "The main evolutionary driver for skin darkening most likely was the protection of the photosensitive B vitamin:",
    type: 'multiple-choice',
    options: ["Thiamine", "Folate", "Riboflavin", "Niacin"],
    optionsAr: ["Thiamine", "Folate", "Riboflavin", "Niacin"],
    correctAnswer: 1,
    explanation: "“Permanent dark skin better protects against the deleterious effects of solar UV-B radiation, such as sunburns and skin cancer, but the main evolutionary driver for skin darkening most likely was the protection of the photosensitive B vitamin folate.”",
    explanationAr: "“Permanent dark skin better protects against the deleterious effects of solar UV-B radiation, such as sunburns and skin cancer, but the main evolutionary driver for skin darkening most likely was the protection of the photosensitive B vitamin folate.”"
  },

  {
    id: 18,
    question: "The salivary enzyme amylase is encoded by a cluster of AMY1 genes on chromosome ______, and the number of copies can be up to ______ per haploid genome.",
    questionAr: "The salivary enzyme amylase is encoded by a cluster of AMY1 genes on chromosome ______, and the number of copies can be up to ______ per haploid genome.",
    type: 'multiple-choice',
    options: ["1; nine", "2; five", "12; nine", "1; twelve"],
    optionsAr: ["1; nine", "2; five", "12; nine", "1; twelve"],
    correctAnswer: 0,
    explanation: "“The salivary enzyme amylase, encoded by a cluster of AMY1 genes on chromosome 1, is the central human protein that hydrolyzes starch. The number of copies of the AMY1 gene varies among human individuals (it can be up to nine copies per haploid genome) and directly correlates with enzyme concentrations.”",
    explanationAr: "“The salivary enzyme amylase, encoded by a cluster of AMY1 genes on chromosome 1, is the central human protein that hydrolyzes starch. The number of copies of the AMY1 gene varies among human individuals (it can be up to nine copies per haploid genome) and directly correlates with enzyme concentrations.”"
  },

  {
    id: 19,
    question: "In Japan, large amounts of rice and starch are consumed reflecting many copies of the AMY1 gene, whereas in the genetically closely related ______ population (primarily eating fish and meat) significantly less AMY1 copies are found.",
    questionAr: "In Japan, large amounts of rice and starch are consumed reflecting many copies of the AMY1 gene, whereas in the genetically closely related ______ population (primarily eating fish and meat) significantly less AMY1 copies are found.",
    type: 'multiple-choice',
    options: ["Siberian Yakut", "European", "African", "Egyptian"],
    optionsAr: ["Siberian Yakut", "European", "African", "Egyptian"],
    correctAnswer: 0,
    explanation: "“For example, in Japan large amounts of rice and starch from other sources are consumed reflecting many copies of the AMY1 gene, whereas in the genetically closely related Siberian Yakut population (primarily eating fish and meat) significantly less AMY1 copies are found.”",
    explanationAr: "“For example, in Japan large amounts of rice and starch from other sources are consumed reflecting many copies of the AMY1 gene, whereas in the genetically closely related Siberian Yakut population (primarily eating fish and meat) significantly less AMY1 copies are found.”"
  },

  {
    id: 20,
    question: "Alcohol dehydrogenases (ADH) facilitate the interconversion between alcohols and aldehydes or ketones with the reduction of:",
    questionAr: "Alcohol dehydrogenases (ADH) facilitate the interconversion between alcohols and aldehydes or ketones with the reduction of:",
    type: 'multiple-choice',
    options: ["NAD+ to NADH", "NADH to NAD+", "FAD to FADH2", "ATP to ADP"],
    optionsAr: ["NAD+ to NADH", "NADH to NAD+", "FAD to FADH2", "ATP to ADP"],
    correctAnswer: 0,
    explanation: "“…facilitate the interconversion between alcohols and aldehydes or ketones with the reduction of nicotinamide adenine dinucleotide (NAD+) to NADH.”",
    explanationAr: "“…facilitate the interconversion between alcohols and aldehydes or ketones with the reduction of nicotinamide adenine dinucleotide (NAD+) to NADH.”"
  },

  {
    id: 21,
    question: "The genes of the alcohol dehydrogenase (ADH) cluster that encode for ethanol metabolizing enzymes are another example of a gene locus that was positively selected when agriculture made the production of fermented alcoholic beverages easy.",
    questionAr: "The genes of the alcohol dehydrogenase (ADH) cluster that encode for ethanol metabolizing enzymes are another example of a gene locus that was positively selected when agriculture made the production of fermented alcoholic beverages easy.",
    type: 'true-false',
    options: ["True", "False"],
    optionsAr: ["True", "False"],
    correctAnswer: 0,
    explanation: "“The genes of alcohol dehydrogenase (ADH) cluster that encode for ethanol metabolizing enzymes are another example of a gene locus that was positively selected when agriculture made the production of fermented alcoholic beverages easy.”",
    explanationAr: "“The genes of alcohol dehydrogenase (ADH) cluster that encode for ethanol metabolizing enzymes are another example of a gene locus that was positively selected when agriculture made the production of fermented alcoholic beverages easy.”"
  },

  {
    id: 22,
    question: "Lactase is an enzyme expressed in the intestine that splits the disaccharide lactose (“milk sugar”) into:",
    questionAr: "Lactase is an enzyme expressed in the intestine that splits the disaccharide lactose (“milk sugar”) into:",
    type: 'multiple-choice',
    options: ["Glucose and galactose", "Glucose and fructose", "Galactose and fructose", "Glucose and glucose"],
    optionsAr: ["Glucose and galactose", "Glucose and fructose", "Galactose and fructose", "Glucose and glucose"],
    correctAnswer: 0,
    explanation: "“Lactase is an enzyme that is expressed in the intestine and splits the disaccharide lactose (“milk sugar”) into glucose and galactose.”",
    explanationAr: "“Lactase is an enzyme that is expressed in the intestine and splits the disaccharide lactose (“milk sugar”) into glucose and galactose.”"
  },

  {
    id: 23,
    question: "Lactase non-persistence (adult-type hypolactasia or lactose intolerance) represents:",
    questionAr: "Lactase non-persistence (adult-type hypolactasia or lactose intolerance) represents:",
    type: 'multiple-choice',
    options: ["An autosomal dominant trait", "An autosomal recessive trait characterized by diminished expression of the LCT gene after weaning", "An X-linked trait", "A trait characterized by increased expression of the LCT gene after weaning"],
    optionsAr: ["An autosomal dominant trait", "An autosomal recessive trait characterized by diminished expression of the LCT gene after weaning", "An X-linked trait", "A trait characterized by increased expression of the LCT gene after weaning"],
    correctAnswer: 1,
    explanation: "“Lactase non-persistence, also referred to as adult-type hypolactasia or lactose intolerance, represents an autosomal recessive trait that is characterized by diminished expression of the LCT gene after weaning.”",
    explanationAr: "“Lactase non-persistence, also referred to as adult-type hypolactasia or lactose intolerance, represents an autosomal recessive trait that is characterized by diminished expression of the LCT gene after weaning.”"
  },

  {
    id: 24,
    question: "Lactase non-persistence is still present in ______ of the human population, since the new variant of the LCT gene has emerged only within the last ______ years, primarily in parts of Europe after the start of dairy farming.",
    questionAr: "Lactase non-persistence is still present in ______ of the human population, since the new variant of the LCT gene has emerged only within the last ______ years, primarily in parts of Europe after the start of dairy farming.",
    type: 'multiple-choice',
    options: ["Less than 10%; 1,000", "More than half; 10,000", "More than half; 100,000", "Less than half; 10,000"],
    optionsAr: ["Less than 10%; 1,000", "More than half; 10,000", "More than half; 100,000", "Less than half; 10,000"],
    correctAnswer: 1,
    explanation: "“It is still present in more than half of the human population, since the new variant of the LCT gene has emerged only within the last 10,000 years, primarily in parts of Europe after the start of dairy farming.”",
    explanationAr: "“It is still present in more than half of the human population, since the new variant of the LCT gene has emerged only within the last 10,000 years, primarily in parts of Europe after the start of dairy farming.”"
  },

  {
    id: 25,
    question: "The single nucleotide polymorphisms (SNPs) associated with lactase persistence are located approximately ______ and ______ upstream of the LCT gene within the MCM6 gene on chromosome 2.",
    questionAr: "The single nucleotide polymorphisms (SNPs) associated with lactase persistence are located approximately ______ and ______ upstream of the LCT gene within the MCM6 gene on chromosome 2.",
    type: 'multiple-choice',
    options: ["4 kb and 12 kb", "14 kb and 22 kb", "24 kb and 32 kb", "40 kb and 220 kb"],
    optionsAr: ["4 kb and 12 kb", "14 kb and 22 kb", "24 kb and 32 kb", "40 kb and 220 kb"],
    correctAnswer: 1,
    explanation: "“The single nucleotide polymorphism (SNPs) associated with lactase persistence are located approximately 14 kb and 22 kb upstream of the LCT gene within exons 13 and 9 of the mini chromosome maintenance type 6 (MCM6) gene on chromosome 2 (Fig. 6).” Note: the Fig. 6 caption places these SNPs “within introns 9 and 13 of the MCM6 gene in African and European populations”.",
    explanationAr: "“The single nucleotide polymorphism (SNPs) associated with lactase persistence are located approximately 14 kb and 22 kb upstream of the LCT gene within exons 13 and 9 of the mini chromosome maintenance type 6 (MCM6) gene on chromosome 2 (Fig. 6).” Note: the Fig. 6 caption places these SNPs “within introns 9 and 13 of the MCM6 gene in African and European populations”."
  },

  {
    id: 26,
    question: "According to Fig. 6, the SNP in intron 13 located at −13,910 bp has which base change?",
    questionAr: "According to Fig. 6, the SNP in intron 13 located at −13,910 bp has which base change?",
    type: 'multiple-choice',
    options: ["G/A", "G/C", "T/G", "C/T"],
    optionsAr: ["G/A", "G/C", "T/G", "C/T"],
    correctAnswer: 3,
    explanation: "From Fig. 6: Intron 9 shows G/A at −22,018 bp; Intron 13 shows G/C at −14,010 bp, T/G at −13,915 bp, C/T at −13,910 bp and C/G at −13,907 bp.",
    explanationAr: "From Fig. 6: Intron 9 shows G/A at −22,018 bp; Intron 13 shows G/C at −14,010 bp, T/G at −13,915 bp, C/T at −13,910 bp and C/G at −13,907 bp."
  },

  {
    id: 27,
    question: "The LCT and MCM6 genes are both located on the long arm (q) of chromosome 2 in region 21. The locus can be expressed as:",
    questionAr: "The LCT and MCM6 genes are both located on the long arm (q) of chromosome 2 in region 21. The locus can be expressed as:",
    type: 'multiple-choice',
    options: ["12q13", "2q21", "2p21", "1q21"],
    optionsAr: ["12q13", "2q21", "2p21", "1q21"],
    correctAnswer: 1,
    explanation: "“The LCT and MCM6 genes are both located on the long arm (q) of chromosome 2 in region 21. The locus can be expressed as 2q21.”",
    explanationAr: "“The LCT and MCM6 genes are both located on the long arm (q) of chromosome 2 in region 21. The locus can be expressed as 2q21.”"
  },

  {
    id: 28,
    question: "The LCT gene provides the instructions for making lactase, and the specific DNA sequence in the MCM6 gene helps control whether the LCT gene is turned on or off.",
    questionAr: "The LCT gene provides the instructions for making lactase, and the specific DNA sequence in the MCM6 gene helps control whether the LCT gene is turned on or off.",
    type: 'true-false',
    options: ["True", "False"],
    optionsAr: ["True", "False"],
    correctAnswer: 0,
    explanation: "“The LCT gene provides the instructions for making lactase. The specific DNA sequence in the MCM6 gene helps control whether the LCT gene is turned on or off.”",
    explanationAr: "“The LCT gene provides the instructions for making lactase. The specific DNA sequence in the MCM6 gene helps control whether the LCT gene is turned on or off.”"
  },

  {
    id: 29,
    question: "The science of the effect of nutrition on genetics is built on three branches, which are:",
    questionAr: "The science of the effect of nutrition on genetics is built on three branches, which are:",
    type: 'multiple-choice',
    options: ["DNA transcription, protein structure and functions, and metabolism", "DNA replication, lipid structure, and digestion", "Gene therapy, epigenetics, and metabolism", "Absorption, digestion, and excretion"],
    optionsAr: ["DNA transcription, protein structure and functions, and metabolism", "DNA replication, lipid structure, and digestion", "Gene therapy, epigenetics, and metabolism", "Absorption, digestion, and excretion"],
    correctAnswer: 0,
    explanation: "“The science of the effect of nutrition on genetics is built on three branches: DNA transcription, protein structure and functions, and metabolism.”",
    explanationAr: "“The science of the effect of nutrition on genetics is built on three branches: DNA transcription, protein structure and functions, and metabolism.”"
  },

  {
    id: 30,
    question: "Food influences gene expression through its effect on:",
    questionAr: "Food influences gene expression through its effect on:",
    type: 'multiple-choice',
    options: ["Transcription", "Replication only", "Chromosome number", "Bone density"],
    optionsAr: ["Transcription", "Replication only", "Chromosome number", "Bone density"],
    correctAnswer: 0,
    explanation: "“Food influences gene expression through its effect on transcription.”",
    explanationAr: "“Food influences gene expression through its effect on transcription.”"
  }
]


// ═══════════════════════════════════════════════════════════════
// الجزء 14: الشيت العملي المحلول (Question 1: MCQ + Question 2: True/False)
// ═══════════════════════════════════════════════════════════════

export const quizPart14: Question[] = [

  {
    id: 1,
    question: "The WHO defines …………….as abnormal or excessive fat accumulation that may impair health",
    questionAr: "The WHO defines …………….as abnormal or excessive fat accumulation that may impair health",
    type: 'multiple-choice',
    options: ["Obesity", "cancer", "diabetes"],
    optionsAr: ["Obesity", "cancer", "diabetes"],
    correctAnswer: 0,
    explanation: "The WHO defines overweight and obesity as “abnormal or excessive fat accumulation that may impair health”. (Lesson 6: Nutrition and Obesity, slide 2)",
    explanationAr: "The WHO defines overweight and obesity as “abnormal or excessive fat accumulation that may impair health”. (Lesson 6: Nutrition and Obesity, slide 2)"
  },

  {
    id: 2,
    question: "The most commonly used measure of obesity is the…………...",
    questionAr: "The most commonly used measure of obesity is the…………...",
    type: 'multiple-choice',
    options: ["BMR", "RDA", "BMI"],
    optionsAr: ["BMR", "RDA", "BMI"],
    correctAnswer: 2,
    explanation: "The most commonly used measure of obesity: It is the BMI (Lesson 6: Nutrition and Obesity, slide 3)",
    explanationAr: "The most commonly used measure of obesity: It is the BMI (Lesson 6: Nutrition and Obesity, slide 3)"
  },

  {
    id: 3,
    question: "A person is defined as ……………..if the BMI is 18.5–24.9 kg/m 2",
    questionAr: "A person is defined as ……………..if the BMI is 18.5–24.9 kg/m 2",
    type: 'multiple-choice',
    options: ["normal weight", "overweight", "obese"],
    optionsAr: ["normal weight", "overweight", "obese"],
    correctAnswer: 0,
    explanation: "A person is defined as normal weight if his/her BMI is 18.5–24.9 kg/m² (Lesson 6: Nutrition and Obesity, slide 3)",
    explanationAr: "A person is defined as normal weight if his/her BMI is 18.5–24.9 kg/m² (Lesson 6: Nutrition and Obesity, slide 3)"
  },

  {
    id: 4,
    question: "A person is defined as ……………..if the BMI is 25–29.9kg/m 2",
    questionAr: "A person is defined as ……………..if the BMI is 25–29.9kg/m 2",
    type: 'multiple-choice',
    options: ["normal weight", "overweight", "obese"],
    optionsAr: ["normal weight", "overweight", "obese"],
    correctAnswer: 1,
    explanation: "overweight if the BMI is 25–29.9 (Lesson 6: Nutrition and Obesity, slide 3)",
    explanationAr: "overweight if the BMI is 25–29.9 (Lesson 6: Nutrition and Obesity, slide 3)"
  },

  {
    id: 5,
    question: "A person is defined as ……………..if the BMI is ≥ 30 kg/m 2",
    questionAr: "A person is defined as ……………..if the BMI is ≥ 30 kg/m 2",
    type: 'multiple-choice',
    options: ["normal weight", "overweight", "obese"],
    optionsAr: ["normal weight", "overweight", "obese"],
    correctAnswer: 2,
    explanation: "or obese if the (BMI) ≥ 30. (Lesson 6: Nutrition and Obesity, slide 3)",
    explanationAr: "or obese if the (BMI) ≥ 30. (Lesson 6: Nutrition and Obesity, slide 3)"
  },

  {
    id: 6,
    question: "The future is promising in the field of solutions to the problem of obesity, thanks to the diet known as the …………...",
    questionAr: "The future is promising in the field of solutions to the problem of obesity, thanks to the diet known as the …………...",
    type: 'multiple-choice',
    options: ["zone diet", "DNA diet", "vegan diet"],
    optionsAr: ["zone diet", "DNA diet", "vegan diet"],
    correctAnswer: 1,
    explanation: "the future is promising in the field of solutions to the problem of obesity, thanks to the diet known as the “DNA diet” or gene diet (Lesson 6: Nutrition and Obesity, slide 6)",
    explanationAr: "the future is promising in the field of solutions to the problem of obesity, thanks to the diet known as the “DNA diet” or gene diet (Lesson 6: Nutrition and Obesity, slide 6)"
  },

  {
    id: 7,
    question: "………….is defined as a disease, in which the normal control of cell division is lost, so that an individual cell multiplies inappropriately to form a primary tumor.",
    questionAr: "………….is defined as a disease, in which the normal control of cell division is lost, so that an individual cell multiplies inappropriately to form a primary tumor.",
    type: 'multiple-choice',
    options: ["Cancer", "obesity", "diabetes"],
    optionsAr: ["Cancer", "obesity", "diabetes"],
    correctAnswer: 0,
    explanation: "Cancer is defined as a disease, in which the normal control of cell division is lost (Lesson 7: Nutrition and Cancer, slide 2)",
    explanationAr: "Cancer is defined as a disease, in which the normal control of cell division is lost (Lesson 7: Nutrition and Cancer, slide 2)"
  },

  {
    id: 8,
    question: "Around one…………. of cancer deaths are due to high body mass index.",
    questionAr: "Around one…………. of cancer deaths are due to high body mass index.",
    type: 'multiple-choice',
    options: ["second", "third", "fourth"],
    optionsAr: ["second", "third", "fourth"],
    correctAnswer: 1,
    explanation: "Around one third of cancer deaths are due to high body mass index, low fruit and vegetable intake, lack of physical activity, tobacco use and alcohol use. (Lesson 7: Nutrition and Cancer, slide 5)",
    explanationAr: "Around one third of cancer deaths are due to high body mass index, low fruit and vegetable intake, lack of physical activity, tobacco use and alcohol use. (Lesson 7: Nutrition and Cancer, slide 5)"
  },

  {
    id: 9,
    question: "Dietary factors account for approximately ……………. % of cancer cases.",
    questionAr: "Dietary factors account for approximately ……………. % of cancer cases.",
    type: 'multiple-choice',
    options: ["10", "20", "30"],
    optionsAr: ["10", "20", "30"],
    correctAnswer: 2,
    explanation: "dietary factors account for approximately 30 % of cancer cases in industrialized countries (Lesson 7: Nutrition and Cancer, slide 5)",
    explanationAr: "dietary factors account for approximately 30 % of cancer cases in industrialized countries (Lesson 7: Nutrition and Cancer, slide 5)"
  },

  {
    id: 10,
    question: "The role of environmental factors affecting the epigenome, since the genetic risk to develop cancer at the same site is ………… 10 %.",
    questionAr: "The role of environmental factors affecting the epigenome, since the genetic risk to develop cancer at the same site is ………… 10 %.",
    type: 'multiple-choice',
    options: ["Less than", "more than", "equal"],
    optionsAr: ["Less than", "more than", "equal"],
    correctAnswer: 0,
    explanation: "the genetic risk to develop cancer at the same site is less than 10 %. (Lesson 7: Nutrition and Cancer, slide 6)",
    explanationAr: "the genetic risk to develop cancer at the same site is less than 10 %. (Lesson 7: Nutrition and Cancer, slide 6)"
  },

  {
    id: 11,
    question: "The role of environmental factors affecting the epigenome, since the genetic risk to develop cancer at the same site is Less than ……….. %.",
    questionAr: "The role of environmental factors affecting the epigenome, since the genetic risk to develop cancer at the same site is Less than ……….. %.",
    type: 'multiple-choice',
    options: ["5", "10", "15"],
    optionsAr: ["5", "10", "15"],
    correctAnswer: 1,
    explanation: "the genetic risk to develop cancer at the same site is less than 10 %. (Lesson 7: Nutrition and Cancer, slide 6)",
    explanationAr: "the genetic risk to develop cancer at the same site is less than 10 %. (Lesson 7: Nutrition and Cancer, slide 6)"
  },

  {
    id: 12,
    question: "…………………………. can be defined as the study of the complete set of epigenetic modifications in a cell or a tissue at a given time.",
    questionAr: "…………………………. can be defined as the study of the complete set of epigenetic modifications in a cell or a tissue at a given time.",
    type: 'multiple-choice',
    options: ["Epigenomics", "Metabolomics", "Proteomics"],
    optionsAr: ["Epigenomics", "Metabolomics", "Proteomics"],
    correctAnswer: 0,
    explanation: "Epigenomics can be defined as the study of the complete set of epigenetic modifications in a cell or a tissue at a given time. (Lesson 1: Introduction, slide 6)",
    explanationAr: "Epigenomics can be defined as the study of the complete set of epigenetic modifications in a cell or a tissue at a given time. (Lesson 1: Introduction, slide 6)"
  },

  {
    id: 13,
    question: "…………… is calculated as weight in kilograms divided by the square of the height in meters.",
    questionAr: "…………… is calculated as weight in kilograms divided by the square of the height in meters.",
    type: 'multiple-choice',
    options: ["BMI", "BMR", "RDA"],
    optionsAr: ["BMI", "BMR", "RDA"],
    correctAnswer: 0,
    explanation: "BMI (which is calculated as weight in kilograms divided by the square of the height in meters) (Lesson 6: Nutrition and Obesity, slide 3)",
    explanationAr: "BMI (which is calculated as weight in kilograms divided by the square of the height in meters) (Lesson 6: Nutrition and Obesity, slide 3)"
  },

  {
    id: 14,
    question: "Diabetes is considered ……………………………. disease.",
    questionAr: "Diabetes is considered ……………………………. disease.",
    type: 'multiple-choice',
    options: ["a metabolic", "an autoimmune", "a respiratory"],
    optionsAr: ["a metabolic", "an autoimmune", "a respiratory"],
    correctAnswer: 0,
    explanation: "Diabetes is a chronic, metabolic disease (Lesson 2: Nutrition and Diabetes, slide 2)",
    explanationAr: "Diabetes is a chronic, metabolic disease (Lesson 2: Nutrition and Diabetes, slide 2)"
  },

  {
    id: 15,
    question: "…………………is a chronic, metabolic disease characterized by elevated levels of blood glucose, which leads over time to serious damage to the heart, blood vessels, eyes, kidneys, and nerves.",
    questionAr: "…………………is a chronic, metabolic disease characterized by elevated levels of blood glucose, which leads over time to serious damage to the heart, blood vessels, eyes, kidneys, and nerves.",
    type: 'multiple-choice',
    options: ["Cancer", "Milk Allergy", "Diabetes"],
    optionsAr: ["Cancer", "Milk Allergy", "Diabetes"],
    correctAnswer: 2,
    explanation: "Diabetes is a chronic, metabolic disease characterized by elevated levels of blood glucose (or blood sugar) (Lesson 2: Nutrition and Diabetes, slide 2)",
    explanationAr: "Diabetes is a chronic, metabolic disease characterized by elevated levels of blood glucose (or blood sugar) (Lesson 2: Nutrition and Diabetes, slide 2)"
  },

  {
    id: 16,
    question: "One of the best foods for gestational diabetes is ……………….",
    questionAr: "One of the best foods for gestational diabetes is ……………….",
    type: 'multiple-choice',
    options: ["Rice", "Oats", "White wheat flour"],
    optionsAr: ["Rice", "Oats", "White wheat flour"],
    correctAnswer: 1,
    explanation: "(صورة) The Best Diet for Gestational Diabetes … Carbohydrates: Brown Rice, Quinoa, Oats (Lesson 2: Nutrition and Diabetes, slide 15)",
    explanationAr: "(صورة) The Best Diet for Gestational Diabetes … Carbohydrates: Brown Rice, Quinoa, Oats (Lesson 2: Nutrition and Diabetes, slide 15)"
  },

  {
    id: 17,
    question: "………………. means determining the order of the four chemical building blocks, The sequence tells scientists the kind of genetic information that is carried in a particular DNA segment.",
    questionAr: "………………. means determining the order of the four chemical building blocks, The sequence tells scientists the kind of genetic information that is carried in a particular DNA segment.",
    type: 'multiple-choice',
    options: ["DHPLC", "DNA Sequencing", "PCR"],
    optionsAr: ["DHPLC", "DNA Sequencing", "PCR"],
    correctAnswer: 1,
    explanation: "Sequencing DNA means determining the order of the four chemical building blocks - called \"bases\" (Lesson 3: Laboratory devices, slide 9)",
    explanationAr: "Sequencing DNA means determining the order of the four chemical building blocks - called \"bases\" (Lesson 3: Laboratory devices, slide 9)"
  },

  {
    id: 18,
    question: "…………………is a separation technique which used to separate a mixture of compounds into its individual components based on physical and chemical properties.",
    questionAr: "…………………is a separation technique which used to separate a mixture of compounds into its individual components based on physical and chemical properties.",
    type: 'multiple-choice',
    options: ["HPLC", "PMS", "PCR"],
    optionsAr: ["HPLC", "PMS", "PCR"],
    correctAnswer: 0,
    explanation: "High-Performance Liquid Chromatography is a separation technique which used to separate a mixture of compounds into its individual components (Lesson 3: Laboratory devices, slide 3)",
    explanationAr: "High-Performance Liquid Chromatography is a separation technique which used to separate a mixture of compounds into its individual components (Lesson 3: Laboratory devices, slide 3)"
  },

  {
    id: 19,
    question: "…………….. consists of three major processes: isolation, purification, and concentration.",
    questionAr: "…………….. consists of three major processes: isolation, purification, and concentration.",
    type: 'multiple-choice',
    options: ["HPLC", "Protein Mass Spectrometry", "Nucleic acid extraction"],
    optionsAr: ["HPLC", "Protein Mass Spectrometry", "Nucleic acid extraction"],
    correctAnswer: 2,
    explanation: "Nucleic acid extraction consists of three major processes: isolation, purification, and concentration. (Lesson 4: Microchip & PCR, slide 4)",
    explanationAr: "Nucleic acid extraction consists of three major processes: isolation, purification, and concentration. (Lesson 4: Microchip & PCR, slide 4)"
  },

  {
    id: 20,
    question: "Obesity is the consequence of excess white adipose tissue (WAT) accumulation and develops when energy intake exceeds energy expenditure.",
    questionAr: "Obesity is the consequence of excess white adipose tissue (WAT) accumulation and develops when energy intake exceeds energy expenditure.",
    type: 'true-false',
    options: ["√", "×"],
    optionsAr: ["√", "×"],
    correctAnswer: 0,
    explanation: "Obesity is the consequence of excess white adipose tissue (WAT) accumulation and develops when energy intake exceeds energy expenditure. (Lesson 6: Nutrition and Obesity, slide 2)",
    explanationAr: "Obesity is the consequence of excess white adipose tissue (WAT) accumulation and develops when energy intake exceeds energy expenditure. (Lesson 6: Nutrition and Obesity, slide 2)"
  },

  {
    id: 21,
    question: "BMI which is calculated as weight in kilograms divided by the square of the height in meters",
    questionAr: "BMI which is calculated as weight in kilograms divided by the square of the height in meters",
    type: 'true-false',
    options: ["√", "×"],
    optionsAr: ["√", "×"],
    correctAnswer: 0,
    explanation: "calculated as weight in kilograms divided by the square of the height in meters (Lesson 6: Nutrition and Obesity, slide 3)",
    explanationAr: "calculated as weight in kilograms divided by the square of the height in meters (Lesson 6: Nutrition and Obesity, slide 3)"
  },

  {
    id: 22,
    question: "A dietary factor that convincingly reduces the risk of weight gain and obesity is dietary fiber.",
    questionAr: "A dietary factor that convincingly reduces the risk of weight gain and obesity is dietary fiber.",
    type: 'true-false',
    options: ["√", "×"],
    optionsAr: ["√", "×"],
    correctAnswer: 0,
    explanation: "(جدول) Convincing, Decreased risk: High dietary intake of non-starch polysaccharides (dietary fiber) (Lesson 6: Nutrition and Obesity, slide 4)",
    explanationAr: "(جدول) Convincing, Decreased risk: High dietary intake of non-starch polysaccharides (dietary fiber) (Lesson 6: Nutrition and Obesity, slide 4)"
  },

  {
    id: 23,
    question: "A dietary factor that convincingly increase the risk of weight gain and obesity is dietary fiber.",
    questionAr: "A dietary factor that convincingly increase the risk of weight gain and obesity is dietary fiber.",
    type: 'true-false',
    options: ["√", "×"],
    optionsAr: ["√", "×"],
    correctAnswer: 1,
    explanation: "(جدول) \"dietary fiber\" is under \"Convincing, Decreased risk\" (Lesson 6: Nutrition and Obesity, slide 4)",
    explanationAr: "(جدول) \"dietary fiber\" is under \"Convincing, Decreased risk\" (Lesson 6: Nutrition and Obesity, slide 4)"
  },

  {
    id: 24,
    question: "Regular physical activity convincingly reduces the risk of weight gain and obesity.",
    questionAr: "Regular physical activity convincingly reduces the risk of weight gain and obesity.",
    type: 'true-false',
    options: ["√", "×"],
    optionsAr: ["√", "×"],
    correctAnswer: 0,
    explanation: "(جدول) Convincing, Decreased risk: Regular physical activity (Lesson 6: Nutrition and Obesity, slide 4)",
    explanationAr: "(جدول) Convincing, Decreased risk: Regular physical activity (Lesson 6: Nutrition and Obesity, slide 4)"
  },

  {
    id: 25,
    question: "Regular physical activity convincingly increases the risk of weight gain and obesity.",
    questionAr: "Regular physical activity convincingly increases the risk of weight gain and obesity.",
    type: 'true-false',
    options: ["√", "×"],
    optionsAr: ["√", "×"],
    correctAnswer: 1,
    explanation: "(جدول) \"Regular physical activity\" is under \"Decreased risk\" (Lesson 6: Nutrition and Obesity, slide 4)",
    explanationAr: "(جدول) \"Regular physical activity\" is under \"Decreased risk\" (Lesson 6: Nutrition and Obesity, slide 4)"
  },

  {
    id: 26,
    question: "The dietary factor that convincingly increases the risk of weight gain and obesity is high intake of energy-dense foods.",
    questionAr: "The dietary factor that convincingly increases the risk of weight gain and obesity is high intake of energy-dense foods.",
    type: 'true-false',
    options: ["√", "×"],
    optionsAr: ["√", "×"],
    correctAnswer: 0,
    explanation: "(جدول) Convincing, Increased risk: High intake of energy-dense micronutrient-poor foods (Lesson 6: Nutrition and Obesity, slide 4)",
    explanationAr: "(جدول) Convincing, Increased risk: High intake of energy-dense micronutrient-poor foods (Lesson 6: Nutrition and Obesity, slide 4)"
  },

  {
    id: 27,
    question: "The dietary factor that convincingly decreases the risk of weight gain and obesity is high intake of energy-dense foods.",
    questionAr: "The dietary factor that convincingly decreases the risk of weight gain and obesity is high intake of energy-dense foods.",
    type: 'true-false',
    options: ["√", "×"],
    optionsAr: ["√", "×"],
    correctAnswer: 1,
    explanation: "(جدول) \"High intake of energy-dense micronutrient-poor foods\" is under \"Increased risk\" (Lesson 6: Nutrition and Obesity, slide 4)",
    explanationAr: "(جدول) \"High intake of energy-dense micronutrient-poor foods\" is under \"Increased risk\" (Lesson 6: Nutrition and Obesity, slide 4)"
  },

  {
    id: 28,
    question: "Other dietary factors that have shown a probably increased risk of weight gain and obesity are high intake of sugar-sweetened soft drinks and fruit juices.",
    questionAr: "Other dietary factors that have shown a probably increased risk of weight gain and obesity are high intake of sugar-sweetened soft drinks and fruit juices.",
    type: 'true-false',
    options: ["√", "×"],
    optionsAr: ["√", "×"],
    correctAnswer: 0,
    explanation: "(جدول) probable, Increased risk: High intake of sugars-sweetened soft drinks and fruit juices. (Lesson 6: Nutrition and Obesity, slide 4)",
    explanationAr: "(جدول) probable, Increased risk: High intake of sugars-sweetened soft drinks and fruit juices. (Lesson 6: Nutrition and Obesity, slide 4)"
  },

  {
    id: 29,
    question: "Other dietary factors that have shown a probably decreased risk of weight gain and obesity are high intake of sugar-sweetened soft drinks and fruit juices.",
    questionAr: "Other dietary factors that have shown a probably decreased risk of weight gain and obesity are high intake of sugar-sweetened soft drinks and fruit juices.",
    type: 'true-false',
    options: ["√", "×"],
    optionsAr: ["√", "×"],
    correctAnswer: 1,
    explanation: "(جدول) \"High intake of sugars-sweetened soft drinks and fruit juices\" is under \"Increased risk\" (Lesson 6: Nutrition and Obesity, slide 4)",
    explanationAr: "(جدول) \"High intake of sugars-sweetened soft drinks and fruit juices\" is under \"Increased risk\" (Lesson 6: Nutrition and Obesity, slide 4)"
  },

  {
    id: 30,
    question: "With the increasing incidence of obesity and chronic diseases such as type 2 diabetes, dietary genetics may have a curative role in the future.",
    questionAr: "With the increasing incidence of obesity and chronic diseases such as type 2 diabetes, dietary genetics may have a curative role in the future.",
    type: 'true-false',
    options: ["√", "×"],
    optionsAr: ["√", "×"],
    correctAnswer: 0,
    explanation: "dietary genetics may have a curative role in the future. (Lesson 6: Nutrition and Obesity, slide 5)",
    explanationAr: "dietary genetics may have a curative role in the future. (Lesson 6: Nutrition and Obesity, slide 5)"
  },

  {
    id: 31,
    question: "Gene diet, which depends on genetic testing and focusing on the genes that play a role in weight gain and gain.",
    questionAr: "Gene diet, which depends on genetic testing and focusing on the genes that play a role in weight gain and gain.",
    type: 'true-false',
    options: ["√", "×"],
    optionsAr: ["√", "×"],
    correctAnswer: 0,
    explanation: "which depends on genetic testing and focusing on the genes that play a role in weight gain and gain. (Lesson 6: Nutrition and Obesity, slide 6)",
    explanationAr: "which depends on genetic testing and focusing on the genes that play a role in weight gain and gain. (Lesson 6: Nutrition and Obesity, slide 6)"
  },

  {
    id: 32,
    question: "Gene diet providing us with information about genes related to metabolism, fat absorption, and thus determining the effect of nutrients, and helping to build a special diet for each case",
    questionAr: "Gene diet providing us with information about genes related to metabolism, fat absorption, and thus determining the effect of nutrients, and helping to build a special diet for each case",
    type: 'true-false',
    options: ["√", "×"],
    optionsAr: ["√", "×"],
    correctAnswer: 0,
    explanation: "Providing us with information about genes related to metabolism, fat absorption, and thus determining the effect of nutrients, and helping to build a special diet for each case (Lesson 6: Nutrition and Obesity, slide 6)",
    explanationAr: "Providing us with information about genes related to metabolism, fat absorption, and thus determining the effect of nutrients, and helping to build a special diet for each case (Lesson 6: Nutrition and Obesity, slide 6)"
  },

  {
    id: 33,
    question: "people will begin to use data that mixes genes and behaviors for individuals to develop diets that contribute to their weight loss.",
    questionAr: "people will begin to use data that mixes genes and behaviors for individuals to develop diets that contribute to their weight loss.",
    type: 'true-false',
    options: ["√", "×"],
    optionsAr: ["√", "×"],
    correctAnswer: 0,
    explanation: "people will begin to use data that mixes genes and behaviors for individuals to develop diets that contribute to their weight loss. (Lesson 6: Nutrition and Obesity, slide 8)",
    explanationAr: "people will begin to use data that mixes genes and behaviors for individuals to develop diets that contribute to their weight loss. (Lesson 6: Nutrition and Obesity, slide 8)"
  },

  {
    id: 34,
    question: "The following a gene map diet alone will not contribute to weight loss and weight loss without practicing physical activity.",
    questionAr: "The following a gene map diet alone will not contribute to weight loss and weight loss without practicing physical activity.",
    type: 'true-false',
    options: ["√", "×"],
    optionsAr: ["√", "×"],
    correctAnswer: 0,
    explanation: "following a gene map diet alone will not contribute to weight loss and weight loss without practicing physical activity (Lesson 6: Nutrition and Obesity, slide 9)",
    explanationAr: "following a gene map diet alone will not contribute to weight loss and weight loss without practicing physical activity (Lesson 6: Nutrition and Obesity, slide 9)"
  },

  {
    id: 35,
    question: "The following a gene map diet alone will contribute to weight loss",
    questionAr: "The following a gene map diet alone will contribute to weight loss",
    type: 'true-false',
    options: ["√", "×"],
    optionsAr: ["√", "×"],
    correctAnswer: 1,
    explanation: "following a gene map diet alone will not contribute to weight loss (Lesson 6: Nutrition and Obesity, slide 9)",
    explanationAr: "following a gene map diet alone will not contribute to weight loss (Lesson 6: Nutrition and Obesity, slide 9)"
  },

  {
    id: 36,
    question: "Cancer can arise from different tissues and organs in the body, thus there are many different forms of cancer.",
    questionAr: "Cancer can arise from different tissues and organs in the body, thus there are many different forms of cancer.",
    type: 'true-false',
    options: ["√", "×"],
    optionsAr: ["√", "×"],
    correctAnswer: 0,
    explanation: "Cancer can arise from different tissues and organs in the body, thus there are many different forms of cancer. (Lesson 7: Nutrition and Cancer, slide 3)",
    explanationAr: "Cancer can arise from different tissues and organs in the body, thus there are many different forms of cancer. (Lesson 7: Nutrition and Cancer, slide 3)"
  },

  {
    id: 37,
    question: "The complex interaction between genetic variation, individual metabolic characteristics and diet significantly contributes to cancer.",
    questionAr: "The complex interaction between genetic variation, individual metabolic characteristics and diet significantly contributes to cancer.",
    type: 'true-false',
    options: ["√", "×"],
    optionsAr: ["√", "×"],
    correctAnswer: 0,
    explanation: "The complex interaction between genetic variation, individual metabolic characteristics and diet significantly contributes to cancer. (Lesson 7: Nutrition and Cancer, slide 3)",
    explanationAr: "The complex interaction between genetic variation, individual metabolic characteristics and diet significantly contributes to cancer. (Lesson 7: Nutrition and Cancer, slide 3)"
  },

  {
    id: 38,
    question: "dietary molecules can both increase and reduce the cancer risk.",
    questionAr: "dietary molecules can both increase and reduce the cancer risk.",
    type: 'true-false',
    options: ["√", "×"],
    optionsAr: ["√", "×"],
    correctAnswer: 0,
    explanation: "dietary molecules can both increase or reduce the cancer risk (Lesson 7: Nutrition and Cancer, slide 4)",
    explanationAr: "dietary molecules can both increase or reduce the cancer risk (Lesson 7: Nutrition and Cancer, slide 4)"
  },

  {
    id: 39,
    question: "The WHO, diet is one of the most important environmental factors contributing to cancer risk.",
    questionAr: "The WHO, diet is one of the most important environmental factors contributing to cancer risk.",
    type: 'true-false',
    options: ["√", "×"],
    optionsAr: ["√", "×"],
    correctAnswer: 0,
    explanation: "according to the WHO, diet is one of the most important environmental factors contributing to cancer risk. (Lesson 7: Nutrition and Cancer, slide 5)",
    explanationAr: "according to the WHO, diet is one of the most important environmental factors contributing to cancer risk. (Lesson 7: Nutrition and Cancer, slide 5)"
  },

  {
    id: 40,
    question: "Cancer risk is mainly due to environmental factors affecting the epigenome rather than due to genetic factors.",
    questionAr: "Cancer risk is mainly due to environmental factors affecting the epigenome rather than due to genetic factors.",
    type: 'true-false',
    options: ["√", "×"],
    optionsAr: ["√", "×"],
    correctAnswer: 0,
    explanation: "Cancer risk is mainly due to environmental factors affecting the epigenome rather then due to genetic factors. (Lesson 7: Nutrition and Cancer, slide 6)",
    explanationAr: "Cancer risk is mainly due to environmental factors affecting the epigenome rather then due to genetic factors. (Lesson 7: Nutrition and Cancer, slide 6)"
  },

  {
    id: 41,
    question: "Cancer risk is mainly due to environmental factors not affecting the epigenome rather than due to genetic factors.",
    questionAr: "Cancer risk is mainly due to environmental factors not affecting the epigenome rather than due to genetic factors.",
    type: 'true-false',
    options: ["√", "×"],
    optionsAr: ["√", "×"],
    correctAnswer: 1,
    explanation: "environmental factors affecting the epigenome (Lesson 7: Nutrition and Cancer, slide 6)",
    explanationAr: "environmental factors affecting the epigenome (Lesson 7: Nutrition and Cancer, slide 6)"
  },

  {
    id: 42,
    question: "There is convincing evidence that physical activity decreases the risk of colon cancer.",
    questionAr: "There is convincing evidence that physical activity decreases the risk of colon cancer.",
    type: 'true-false',
    options: ["√", "×"],
    optionsAr: ["√", "×"],
    correctAnswer: 0,
    explanation: "(جدول) Convincing, Decreased risk: Physical activity (colon) (Lesson 7: Nutrition and Cancer, slide 7)",
    explanationAr: "(جدول) Convincing, Decreased risk: Physical activity (colon) (Lesson 7: Nutrition and Cancer, slide 7)"
  },

  {
    id: 43,
    question: "There is convincing evidence that physical activity increases the risk of colon cancer.",
    questionAr: "There is convincing evidence that physical activity increases the risk of colon cancer.",
    type: 'true-false',
    options: ["√", "×"],
    optionsAr: ["√", "×"],
    correctAnswer: 1,
    explanation: "(جدول) \"Physical activity (colon)\" is under \"Decreased risk\" (Lesson 7: Nutrition and Cancer, slide 7)",
    explanationAr: "(جدول) \"Physical activity (colon)\" is under \"Decreased risk\" (Lesson 7: Nutrition and Cancer, slide 7)"
  },

  {
    id: 44,
    question: "Dietary factors that probably increase the cancer risk include high intake of preserved meat.",
    questionAr: "Dietary factors that probably increase the cancer risk include high intake of preserved meat.",
    type: 'true-false',
    options: ["√", "×"],
    optionsAr: ["√", "×"],
    correctAnswer: 0,
    explanation: "(جدول) Probable, Increased risk: Preserved meat (colorectum) (Lesson 7: Nutrition and Cancer, slide 7)",
    explanationAr: "(جدول) Probable, Increased risk: Preserved meat (colorectum) (Lesson 7: Nutrition and Cancer, slide 7)"
  },

  {
    id: 45,
    question: "Dietary factors that probably decrease the cancer risk include high intake of preserved meat.",
    questionAr: "Dietary factors that probably decrease the cancer risk include high intake of preserved meat.",
    type: 'true-false',
    options: ["√", "×"],
    optionsAr: ["√", "×"],
    correctAnswer: 1,
    explanation: "(جدول) \"Preserved meat (colorectum)\" is under \"Increased risk\" (Lesson 7: Nutrition and Cancer, slide 7)",
    explanationAr: "(جدول) \"Preserved meat (colorectum)\" is under \"Increased risk\" (Lesson 7: Nutrition and Cancer, slide 7)"
  },

  {
    id: 46,
    question: "Probably protective factors the cancer risk are the consumption of fruit and vegetables and physical activity.",
    questionAr: "Probably protective factors the cancer risk are the consumption of fruit and vegetables and physical activity.",
    type: 'true-false',
    options: ["√", "×"],
    optionsAr: ["√", "×"],
    correctAnswer: 0,
    explanation: "(جدول) Probable, Decreased risk: Fruits and vegetables … Physical activity (breast) (Lesson 7: Nutrition and Cancer, slide 7)",
    explanationAr: "(جدول) Probable, Decreased risk: Fruits and vegetables … Physical activity (breast) (Lesson 7: Nutrition and Cancer, slide 7)"
  },

  {
    id: 47,
    question: "Lack of physical exercise and poor eating habit can lead to obesity or overweight.",
    questionAr: "Lack of physical exercise and poor eating habit can lead to obesity or overweight.",
    type: 'true-false',
    options: ["√", "×"],
    optionsAr: ["√", "×"],
    correctAnswer: 0,
    explanation: "(جدول) Increased risk: Sedentary lifestyles, High intake of energy-dense micronutrient-poor foods (Lesson 6: Nutrition and Obesity, slide 4)",
    explanationAr: "(جدول) Increased risk: Sedentary lifestyles, High intake of energy-dense micronutrient-poor foods (Lesson 6: Nutrition and Obesity, slide 4)"
  },

  {
    id: 48,
    question: "Nutrigenetics studies the effect of nutrients on DNA and gene expression; it often includes the effects on DNA structure.",
    questionAr: "Nutrigenetics studies the effect of nutrients on DNA and gene expression; it often includes the effects on DNA structure.",
    type: 'true-false',
    options: ["√", "×"],
    optionsAr: ["√", "×"],
    correctAnswer: 1,
    explanation: "Nutrigenetics: Effect of genetic variation on response to diet. Nutrigenomics: Effect of dietary nutrients on gene expression. (Lesson 1: Introduction, slide 3)",
    explanationAr: "Nutrigenetics: Effect of genetic variation on response to diet. Nutrigenomics: Effect of dietary nutrients on gene expression. (Lesson 1: Introduction, slide 3)"
  },

  {
    id: 49,
    question: "Nutrigenomics know the influence of genetic variations in the organism response to nutrients.",
    questionAr: "Nutrigenomics know the influence of genetic variations in the organism response to nutrients.",
    type: 'true-false',
    options: ["√", "×"],
    optionsAr: ["√", "×"],
    correctAnswer: 1,
    explanation: "Nutrigenetics focuses on how host genetics dictate dietary responses, while Nutrigenomics studies how diet modulates gene activity. (Lesson 1: Introduction, slide 9)",
    explanationAr: "Nutrigenetics focuses on how host genetics dictate dietary responses, while Nutrigenomics studies how diet modulates gene activity. (Lesson 1: Introduction, slide 9)"
  },

  {
    id: 50,
    question: "Diabetes is a chronic, metabolic disease characterized by elevated levels of blood glucose, which leads over time to serious damage to the heart, blood vessels, eyes, kidneys and nerves.",
    questionAr: "Diabetes is a chronic, metabolic disease characterized by elevated levels of blood glucose, which leads over time to serious damage to the heart, blood vessels, eyes, kidneys and nerves.",
    type: 'true-false',
    options: ["√", "×"],
    optionsAr: ["√", "×"],
    correctAnswer: 0,
    explanation: "which leads over time to serious damage to the heart, blood vessels, eyes, kidneys and nerves. (Lesson 2: Nutrition and Diabetes, slide 2)",
    explanationAr: "which leads over time to serious damage to the heart, blood vessels, eyes, kidneys and nerves. (Lesson 2: Nutrition and Diabetes, slide 2)"
  },

  {
    id: 51,
    question: "Diabetes type 1 previously known as insulin-dependent, juvenile.",
    questionAr: "Diabetes type 1 previously known as insulin-dependent, juvenile.",
    type: 'true-false',
    options: ["√", "×"],
    optionsAr: ["√", "×"],
    correctAnswer: 0,
    explanation: "T1D (previously known as insulin-dependent, juvenile or childhood-onset) (Lesson 2: Nutrition and Diabetes, slide 5)",
    explanationAr: "T1D (previously known as insulin-dependent, juvenile or childhood-onset) (Lesson 2: Nutrition and Diabetes, slide 5)"
  },

  {
    id: 52,
    question: "In diabetes type 1 case, the body cells resist insulin.",
    questionAr: "In diabetes type 1 case, the body cells resist insulin.",
    type: 'true-false',
    options: ["√", "×"],
    optionsAr: ["√", "×"],
    correctAnswer: 1,
    explanation: "the body can no longer produce insulin (Lesson 2: Nutrition and Diabetes, slide 5)",
    explanationAr: "the body can no longer produce insulin (Lesson 2: Nutrition and Diabetes, slide 5)"
  },

  {
    id: 53,
    question: "Diabetes type 2 formerly called non-insulin-dependent, or adult-onset.",
    questionAr: "Diabetes type 2 formerly called non-insulin-dependent, or adult-onset.",
    type: 'true-false',
    options: ["√", "×"],
    optionsAr: ["√", "×"],
    correctAnswer: 0,
    explanation: "T2D diabetes (formerly called non-insulin-dependent, or adult-onset) (Lesson 2: Nutrition and Diabetes, slide 8)",
    explanationAr: "T2D diabetes (formerly called non-insulin-dependent, or adult-onset) (Lesson 2: Nutrition and Diabetes, slide 8)"
  },

  {
    id: 54,
    question: "In diabetes type 2 case, the body can no longer produce insulin.",
    questionAr: "In diabetes type 2 case, the body can no longer produce insulin.",
    type: 'true-false',
    options: ["√", "×"],
    optionsAr: ["√", "×"],
    correctAnswer: 1,
    explanation: "over time pancreas makes less insulin and the cells resist the insulin. (Lesson 2: Nutrition and Diabetes, slide 8)",
    explanationAr: "over time pancreas makes less insulin and the cells resist the insulin. (Lesson 2: Nutrition and Diabetes, slide 8)"
  },

  {
    id: 55,
    question: "Gestational diabetes is hypoglycaemia with blood glucose values above normal but below that diagnostic of diabetes.",
    questionAr: "Gestational diabetes is hypoglycaemia with blood glucose values above normal but below that diagnostic of diabetes.",
    type: 'true-false',
    options: ["√", "×"],
    optionsAr: ["√", "×"],
    correctAnswer: 1,
    explanation: "Gestational diabetes is hyperglycaemia (Lesson 2: Nutrition and Diabetes, slide 13)",
    explanationAr: "Gestational diabetes is hyperglycaemia (Lesson 2: Nutrition and Diabetes, slide 13)"
  },

  {
    id: 56,
    question: "Gestational diabetes is hyperglycaemia with blood glucose values above normal but below that diagnostic of diabetes.",
    questionAr: "Gestational diabetes is hyperglycaemia with blood glucose values above normal but below that diagnostic of diabetes.",
    type: 'true-false',
    options: ["√", "×"],
    optionsAr: ["√", "×"],
    correctAnswer: 0,
    explanation: "Gestational diabetes is hyperglycaemia with blood glucose values above normal but below those diagnostic of diabetes. (Lesson 2: Nutrition and Diabetes, slide 13)",
    explanationAr: "Gestational diabetes is hyperglycaemia with blood glucose values above normal but below those diagnostic of diabetes. (Lesson 2: Nutrition and Diabetes, slide 13)"
  },

  {
    id: 57,
    question: "HPLC is extremely quick, efficient, and high resolution.",
    questionAr: "HPLC is extremely quick, efficient, and high resolution.",
    type: 'true-false',
    options: ["√", "×"],
    optionsAr: ["√", "×"],
    correctAnswer: 0,
    explanation: "Advantages Of HPLC: extremely quick, efficient … high resolution. (Lesson 3: Laboratory devices, slide 6)",
    explanationAr: "Advantages Of HPLC: extremely quick, efficient … high resolution. (Lesson 3: Laboratory devices, slide 6)"
  },

  {
    id: 58,
    question: "DHPLC has emerged as one of the most versatile technologies for the analysis of genetic variations.",
    questionAr: "DHPLC has emerged as one of the most versatile technologies for the analysis of genetic variations.",
    type: 'true-false',
    options: ["√", "×"],
    optionsAr: ["√", "×"],
    correctAnswer: 0,
    explanation: "denaturing high-performance liquid chromatography (DHPLC) has emerged as one of the most versatile technologies for the analysis of genetic variations. (Lesson 3: Laboratory devices, slide 7)",
    explanationAr: "denaturing high-performance liquid chromatography (DHPLC) has emerged as one of the most versatile technologies for the analysis of genetic variations. (Lesson 3: Laboratory devices, slide 7)"
  },

  {
    id: 59,
    question: "Nucleic acid extraction consists of three major processes: isolation, purification, and concentration.",
    questionAr: "Nucleic acid extraction consists of three major processes: isolation, purification, and concentration.",
    type: 'true-false',
    options: ["√", "×"],
    optionsAr: ["√", "×"],
    correctAnswer: 0,
    explanation: "Nucleic acid extraction consists of three major processes: isolation, purification, and concentration. (Lesson 4: Microchip & PCR, slide 4)",
    explanationAr: "Nucleic acid extraction consists of three major processes: isolation, purification, and concentration. (Lesson 4: Microchip & PCR, slide 4)"
  }
]
