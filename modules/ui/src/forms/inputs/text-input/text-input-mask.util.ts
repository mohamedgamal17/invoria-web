export type MaskToken =
  | { kind: 'digit' | 'alpha' | 'alphanumeric' }
  | { kind: 'literal'; char: string };

export interface MaskedValueResult {
  formatted: string;
  raw: string;
}

const DIGIT_REGEX = /[0-9]/;
const ALPHA_REGEX = /[a-zA-Z]/;
const ALPHANUMERIC_REGEX = /[a-zA-Z0-9]/;

/**
 * Parses a mask pattern into an ordered list of slot tokens and literal separators.
 * Supported slot tokens: `9` (digit), `a` (letter), `*` (alphanumeric).
 * Prefix a token character with `\` to treat it as a literal.
 */
export function parseMaskTokens(maskPattern: string): MaskToken[] {
  const tokens: MaskToken[] = [];

  for (let index = 0; index < maskPattern.length; index += 1) {
    const currentChar = maskPattern[index];

    if (currentChar === '\\' && index + 1 < maskPattern.length) {
      index += 1;
      tokens.push({ kind: 'literal', char: maskPattern[index] });
      continue;
    }

    if (currentChar === '9') {
      tokens.push({ kind: 'digit' });
    } else if (currentChar === 'a') {
      tokens.push({ kind: 'alpha' });
    } else if (currentChar === '*') {
      tokens.push({ kind: 'alphanumeric' });
    } else {
      tokens.push({ kind: 'literal', char: currentChar });
    }
  }

  return tokens;
}

function matchesToken(char: string, tokenKind: 'digit' | 'alpha' | 'alphanumeric'): boolean {
  if (tokenKind === 'digit') {
    return DIGIT_REGEX.test(char);
  }
  if (tokenKind === 'alpha') {
    return ALPHA_REGEX.test(char);
  }
  return ALPHANUMERIC_REGEX.test(char);
}

/**
 * Applies progressive mask formatting to an input string.
 * Leading and intermediate literals are inserted once a subsequent slot matches,
 * avoiding trailing-literal backspace traps.
 */
export function applyMask(rawInput: string, maskPattern: string): MaskedValueResult {
  if (!rawInput || !maskPattern) {
    return { formatted: rawInput, raw: rawInput };
  }

  const tokens = parseMaskTokens(maskPattern);
  const formattedChars: string[] = [];
  const rawChars: string[] = [];
  const pendingLiterals: string[] = [];
  let inputIndex = 0;

  for (const token of tokens) {
    if (inputIndex >= rawInput.length) {
      break;
    }

    if (token.kind === 'literal') {
      if (rawInput[inputIndex] === token.char) {
        inputIndex += 1;
      }
      pendingLiterals.push(token.char);
      continue;
    }

    let matchedChar: string | null = null;
    while (inputIndex < rawInput.length) {
      const candidate = rawInput[inputIndex];
      inputIndex += 1;
      if (matchesToken(candidate, token.kind)) {
        matchedChar = candidate;
        break;
      }
    }

    if (matchedChar === null) {
      break;
    }

    if (pendingLiterals.length > 0) {
      formattedChars.push(...pendingLiterals);
      pendingLiterals.length = 0;
    }

    formattedChars.push(matchedChar);
    rawChars.push(matchedChar);
  }

  return {
    formatted: formattedChars.join(''),
    raw: rawChars.join(''),
  };
}
