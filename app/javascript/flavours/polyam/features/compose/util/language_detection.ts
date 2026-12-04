import { eld } from 'eld/extrasmall';
import { debounce } from 'lodash';

import { replaceMentions, replaceUrls } from './url_regex';

export function guessLanguage(text: string) {
  text = replaceUrls(
    replaceMentions(text, () => ''),
    '',
  );

  const guess = eld.detect(text);

  if (!guess.isReliable()) {
    return null;
  }

  return guess.language;
}

// Polyam: Upstream refactored this to use DebouncedCallback,
// but polyam-glitch doesn't have the redesign

export const debouncedGuess = debounce(
  (text: string, setGuess: React.Dispatch<React.SetStateAction<string>>) => {
    setGuess(guessLanguage(text) ?? '');
  },
  500,
  { maxWait: 1500, leading: true, trailing: true },
);
