export const me = {
  name: "Matisse",                        
  role: "Software development student",                  
  status: "Doing random projects",                                    
  intro: "I build web apps and the services behind them, and I care about interfaces that stay calm and fast. I'm looking for a place to keep learning on real projects.",
  email: "mokingcs@gmail.com",
  github: "https://github.com/mokingcs",
  linkedin: "https://www.linkedin.com/in/matisse-van-wassenhove-a54109324/",                                          
  cv: "",                                                
};

export const facts = [
  { label: "Based in", value: "Belgium" },                
  { label: "Studying", value: "Odisee" },                 
  { label: "Focus", value: "Web, backend, Self hosting" },             
];

export interface Project {
  title: string;
  blurb: string;
  tags: string[];
  image?: string;
  demo?: string;
  source?: string;
}

export const lead: Project = {
  title: "Bloom workout tracker",
  blurb: "A self-hosted app for logging strength and cardio workouts, with a dashboard, goals, nutrition, training load and readiness insights. A .NET API behind a React and TypeScript frontend, shipped in Docker. I work on it together with Rune Herreman.",
  tags: ["C# / .NET", "React", "TypeScript", "Docker", "PostgreSQL"], 
  image: "shots/dashboard.png",
  source: "https://github.com/RuneHerreman/bloom-workout-tracker",
};

// FILL: add your own projects here. Remove the // to turn the example on.
export const projects: Project[] = [
  // { title: "Project name", blurb: "The problem, what you built, the result.", tags: ["Python"], source: "https://github.com/..." },
];

export const stack = {                                   // CHECK: only keep what you'd be happy to be asked about
  Languages: ["SQL", "Python", "Scheme"],
  "Web & tools": ["Docker", "Git"],
};
