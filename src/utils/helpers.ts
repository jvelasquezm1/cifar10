import { CLASS_EMOJIS, DEFAULT_EMOJI } from "./constants";

export const getEmojiForClass = (clase: string): string => {
  return CLASS_EMOJIS[clase] || DEFAULT_EMOJI;
};
