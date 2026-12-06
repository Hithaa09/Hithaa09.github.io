export type SkillGroup = {
  title: string;
  skills: readonly string[];
};

export const SKILL_GROUPS: readonly SkillGroup[] = [
  {
    title: "Programming",
    skills: ["Python", "Java", "C", "C++", "JavaScript", "SQL"],
  },
  {
    title: "AI / ML & Data",
    skills: [
      "Machine Learning",
      "Deep Learning",
      "Generative AI",
      "LLMs",
      "LoRA / QLoRA",
      "NLP",
      "Computer Vision",
      "PyTorch",
      "TensorFlow",
      "Pandas",
      "NumPy",
      "Scikit-learn",
    ],
  },
  {
    title: "Development",
    skills: ["FastAPI", "Flask", "Node.js", "Next.js", "React", "HTML", "CSS", "REST APIs"],
  },
  {
    title: "Tools",
    skills: [
      "Git",
      "GitHub",
      "Jupyter Notebook",
      "PostgreSQL",
      "MongoDB",
      "Docker",
      "Excel",
      "Canva",
    ],
  },
];
