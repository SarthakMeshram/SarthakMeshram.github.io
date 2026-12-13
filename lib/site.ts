// Single place to edit your content. Replace the TODO values before deploying.
export const site = {
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  name: "Sarthak Meshram",
  title: "Aspiring DevOps & Cloud Engineer",
  tagline:
    "Learning to automate cloud infrastructure and CI/CD, and exploring AIOps for smarter monitoring and incident response.",
  bio: "I'm a Computer Science graduate based in Nagpur, India, building hands-on skills in cloud infrastructure, containers and automation. I learn by provisioning real things on AWS, writing Terraform and Ansible, and documenting what I figure out. Right now I'm exploring AIOps: using machine learning to detect anomalies, cut alert noise and speed up incident response.",
  location: "Nagpur, India",
  focus: "Cloud & AIOps",
  email: process.env.NEXT_PUBLIC_EMAIL ?? "sarthakmeshram7385@gmail.com", // TODO: set NEXT_PUBLIC_EMAIL
  links: {
    github: "https://github.com/SarthakMeshram",
    x: "https://x.com/SarthakM7385", // TODO: add your handle
    linkedin: "https://www.linkedin.com/in/sarthakmeshram73/", // TODO: add your profile URL
  },
};

export type Level = "working" | "learning";
export const stack: { group: string; items: { name: string; level: Level }[] }[] = [
  { group: "Cloud & IaC", items: [
    { name: "AWS", level: "working" }, { name: "Terraform", level: "working" }, { name: "Ansible", level: "working" } ] },
  { group: "Containers & Orchestration", items: [
    { name: "Docker", level: "working" }, { name: "Kubernetes", level: "learning" } ] },
  { group: "CI/CD & Automation", items: [
    { name: "Git", level: "working" }, { name: "GitHub Actions", level: "learning" }, { name: "Jenkins", level: "learning" } ] },
  { group: "Observability & OS", items: [
    { name: "Linux", level: "working" }, { name: "Bash", level: "working" }, { name: "Prometheus", level: "learning" } ] },
  { group: "Languages", items: [
    { name: "Python", level: "working" }, { name: "Java", level: "working" } ] },
];

export type Project = {
  name: string; description: string; tech: string[]; tags: string[]; repo: string;
};
// TODO: replace each `repo` with the exact repository URL. The search links below never 404.
const repoSearch = (q: string) => `${site.links.github}?tab=repositories&q=${encodeURIComponent(q)}`;
export const projects: Project[] = [
  { name: "Apache HertzBeat", description: "Real-time, agentless monitoring system with Prometheus compatibility and custom status pages. Open source contribution via fork.",
    tech: ["Java", "Observability", "Monitoring"], tags: ["DevOps & Monitoring", "Java"], repo: repoSearch("hertzbeat") },
  { name: "FurniPlaceWeb", description: "Web companion for an AR-powered furniture e-commerce platform that lets users visualize products in their space.",
    tech: ["HTML", "Web", "AR E-commerce"], tags: ["Web"], repo: repoSearch("FurniPlace") },
  { name: "FitTrack Backend", description: "Backend service powering fitness and workout tracking APIs.",
    tech: ["Java", "Spring Boot", "PostgreSQL"], tags: ["Java"], repo: repoSearch("FitTrack") },
  { name: "Image Classification Pipeline", description: "Machine learning image classification project built in Python.",
    tech: ["Python", "Machine Learning"], tags: ["Python"], repo: repoSearch("image classification") },
  { name: "JPMC Forage Midas", description: "Financial transaction processing service built during the JPMorgan Chase Advanced Software Engineering virtual program.",
    tech: ["Java", "Distributed Systems"], tags: ["Java"], repo: repoSearch("midas") },
];
export const projectFilters = ["All", "DevOps & Monitoring", "Java", "Python", "Web"];

export const timeline = [
  { when: "2021 – 2025", title: "B.Tech, Computer Science & Engineering", body: "Anjuman College of Engineering & Technology, Nagpur. Graduated June 2025." },
  { when: "Virtual program", title: "JPMorgan Chase Advanced Software Engineering (Forage)", body: "Built a Java transaction processing service (JPMC Forage Midas)." },
  { when: "Ongoing", title: "Open source: Apache HertzBeat", body: "Exploring and contributing to an agentless monitoring system." },
  { when: "Now", title: "Cloud, IaC and AIOps", body: "Practising Linux, Docker, Terraform, AWS/IAM and Ansible in an AWS lab, and writing up what I learn." },
];
