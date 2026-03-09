export function analyzePersona(inputs) {
  let score = 0;
  if (inputs.includes("music")) score += 2;
  if (inputs.includes("vision")) score += 3;
  if (inputs.includes("merch")) score += 1;
  if (inputs.includes("community")) score += 2;
  const mood = score > 5 ? "happy" : score < 2 ? "angry" : "neutral";
  return { score, mood };
}
