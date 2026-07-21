export const skillCategories = [
  {
    label: "Languages",
    skills: [
      { name: "Python", level: 85 },
      { name: "JavaScript", level: 80 },
    ],
  },
  {
    label: "Frontend",
    skills: [
      { name: "React.js", level: 82 },
      { name: "HTML", level: 90 },
      { name: "CSS", level: 85 },
      { name: "Tailwind CSS", level: 80 },
    ],
  },
  {
    label: "Backend & Data",
    skills: [
      { name: "Django", level: 80 },
      { name: "REST API", level: 78 },
      { name: "MySQL", level: 75 },
    ],
  },
  {
    label: "Tools",
    skills: [
      { name: "Git", level: 82 },
      { name: "GitHub", level: 85 },
    ],
  },
];

export const allSkills = skillCategories.flatMap((c) => c.skills);
