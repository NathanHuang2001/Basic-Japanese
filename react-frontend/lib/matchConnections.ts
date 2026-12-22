// Connections in the matching game: index of the kana card -> index of the romaji card
export type Connections = Record<number, number>;

// Connects a kana card to a romaji card. Each card has at most one line, so any line already using either card is replaced.
export function connect(connections: Connections, left: number, right: number): Connections {
  const next = { ...connections };
  const owner = ownerOf(next, right);
  if (owner !== undefined) delete next[owner];
  next[left] = right;
  return next;
}

export function disconnect(connections: Connections, left: number): Connections {
  const next = { ...connections };
  delete next[left];
  return next;
}

// Returns the kana card that is connected to a romaji card, if any
export function ownerOf(connections: Connections, right: number): number | undefined {
  const entry = Object.entries(connections).find(([, r]) => r === right);
  return entry ? Number(entry[0]) : undefined;
}
