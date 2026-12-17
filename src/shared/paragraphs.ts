export const getParagraphs = (content: string) =>
  content.split(/\r\n?|\n/).filter((line) => line.trim().length > 0);
