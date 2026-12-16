export const MAX_IDEA_CHARACTERS = 2000;

export function ideaTooLongMessage(label, length) {
  return label + " is " + length.toLocaleString("en-US") + " characters. Shorten it to " + MAX_IDEA_CHARACTERS.toLocaleString("en-US") + " characters or less and try again.";
}
