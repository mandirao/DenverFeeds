// Soft duplicate matching for Denver Gems (restaurants). Gems have no date to
// key on the way food/art events do, so the signal is the name itself,
// normalized so "The Hop Alley", "hop alley" and "Hop Alley!" all collide.
// Never hard-blocks: the Add modal shows the matches and lets the admin
// "add anyway" (resubmits with `force: true`).

// Lowercased, accent-free, punctuation-free words with a leading "the" dropped.
function nameTokens(name: string): string[] {
  const words = name
    .toLowerCase()
    .normalize("NFD").replace(/[\u0300-\u036f]/g, "") // café → cafe
    .replace(/&/g, " and ")
    .replace(/['’]/g, "")                             // Bob's → bobs
    .split(/[^a-z0-9]+/)
    .filter(Boolean);
  return words[0] === "the" ? words.slice(1) : words;
}

export function normalizeRestaurantName(name: string): string {
  return nameTokens(name).join("");
}

// Whole-word containment catches "Hop Alley" vs "Hop Alley Denver" without
// "Tavern" matching "Tavernetta"; the length floor keeps short generic names
// ("Bar", "Lou's") from matching everything that contains them.
const MIN_CONTAINMENT_LENGTH = 6;

export function isPossibleDuplicateName(a: string, b: string): boolean {
  const ta = nameTokens(a);
  const tb = nameTokens(b);
  if (ta.length === 0 || tb.length === 0) return false;
  if (ta.join("") === tb.join("")) return true; // also covers "Hop Alley" vs "HopAlley"
  const [shorter, longer] = ta.length <= tb.length ? [ta, tb] : [tb, ta];
  if (shorter.join("").length < MIN_CONTAINMENT_LENGTH) return false;
  for (let i = 0; i + shorter.length <= longer.length; i++) {
    if (shorter.every((w, j) => longer[i + j] === w)) return true;
  }
  return false;
}

export function findPossibleDuplicateRestaurants<T extends { name: string }>(name: string, existing: T[]): T[] {
  return existing.filter(r => isPossibleDuplicateName(name, r.name));
}
