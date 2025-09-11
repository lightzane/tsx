export function randomId() {
  const date = Date.now().toString(36);
  const rand = Math.random().toString(36).substring(2, 9);
  return `${date}${rand}`;
}
