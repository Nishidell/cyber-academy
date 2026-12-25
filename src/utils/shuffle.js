// Deterministic-safe Fisher-Yates shuffling helpers for active-recall minigames
// Ensures question sequences and choice orders vary cleanly across retries

export function shuffleArray(items) {
  const list = Array.isArray(items) ? [...items] : [];
  for (let i = list.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    const tmp = list[i];
    list[i] = list[j];
    list[j] = tmp;
  }
  return list;
}

export function shuffleNoRepeat(items, keyFn = (x) => String(x), prevSignature = '') {
  const source = Array.isArray(items) ? [...items] : [];
  if (source.length <= 1) {
    return {
      list: source,
      signature: source.map(keyFn).join('|')
    };
  }

  let candidate = shuffleArray(source);
  let signature = candidate.map(keyFn).join('|');
  for (let attempt = 0; attempt < 6 && prevSignature && signature === prevSignature; attempt += 1) {
    candidate = shuffleArray(source);
    signature = candidate.map(keyFn).join('|');
  }

  // Final guaranteed swap if random retries still matched the exact previous order
  if (prevSignature && signature === prevSignature) {
    const tmp = candidate[0];
    candidate[0] = candidate[candidate.length - 1];
    candidate[candidate.length - 1] = tmp;
    signature = candidate.map(keyFn).join('|');
  }

  return { list: candidate, signature };
}
