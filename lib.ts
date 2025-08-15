import projects from "@/data/projects.json";

export type Project = {
  title: string;
  cover?: string;
  tools?: string;
  description?: string;
  github?: string;
  images?: string[];
};

export function getProjects(): Project[] {
  return projects as unknown as Project[];
}


