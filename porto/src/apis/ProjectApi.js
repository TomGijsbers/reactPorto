import { portfolioProjects } from "../data/portfolioData";

export const getProjects = async () => {
  return { data: portfolioProjects };
};
