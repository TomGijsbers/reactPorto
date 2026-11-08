import { portfolioQuotes } from "../data/portfolioData";

export const getQoutes = async () => {
  return { data: portfolioQuotes };
};
