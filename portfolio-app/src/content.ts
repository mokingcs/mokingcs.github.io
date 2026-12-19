// ── All the text on the site lives here. Edit this file, not App.tsx. ──────────────────────────
// "CHECK" = I guessed it from what I know about you or the repo. Confirm or change it.
// "FILL" = I don't know it. Empty values are hidden on the page.

export const me = {
  name: "Matisse Van Wassenhove",                        // CHECK: spelling
  role: "Software development student",                  // CHECK
  status: "",                                            // FILL: e.g. "Open to internships" (empty hides the badge)
  intro: "I build web apps and the services behind them, and I care about interfaces that stay calm and fast. I'm looking for a place to keep learning on real projects.", // CHECK: edit freely
  email: "mokingcs@gmail.com",
  github: "https://github.com/mokingcs",
  linkedin: "",                                          // FILL
  cv: "",                                                // FILL: put cv.pdf in /public, then "cv.pdf"
};

export const facts = [
  { label: "Based in", value: "Belgium" },                // CHECK: city
  { label: "Studying", value: "Odisee" },                 // CHECK: your programme
  { label: "Focus", value: "Web & backend" },             // CHECK
];

export interface Project {
  title: string;
  blurb: string;
  tags: string[];
  image?: string;
  demo?: string;
  source?: string;
}

// Only describes what the repo itself documents. FILL: add one sentence on what YOU built.
export const lead: Project = {
  title: "Bloom workout tracker",
  blurb: "A self-hosted app for logging strength and cardio workouts, with a dashboard, goals, nutrition, training load and readiness insights. A .NET API behind a React and TypeScript frontend, shipped in Docker.",
  tags: ["C# / .NET", "React", "TypeScript", "Docker", "PostgreSQL"], // CHECK
  image: "shots/dashboard.png",
  source: "https://github.com/RuneHerreman/bloom-workout-tracker",
};

// FILL: add your own projects here. Remove the // to turn the example on.
export const projects: Project[] = [
  // { title: "Project name", blurb: "The problem, what you built, the result.", tags: ["Python"], source: "https://github.com/..." },
];

export const stack = {                                   // CHECK: only keep what you'd be happy to be asked about
  Languages: ["C#", "TypeScript", "SQL"],
  "Web & tools": ["React", "Vite", "Docker", "Git"],
};
