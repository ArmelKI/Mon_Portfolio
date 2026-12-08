function attacks(firstRow, firstColumn, secondRow, secondColumn) {
  return firstColumn === secondColumn || Math.abs(firstRow - secondRow) === Math.abs(firstColumn - secondColumn);
}

export function queenConflicts(board) {
  const conflicts = [];
  for (let row = 0; row < board.length; row++) {
    if (board[row] === null) continue;
    for (let other = row + 1; other < board.length; other++) {
      if (board[other] !== null && attacks(row, board[row], other, board[other])) conflicts.push([row, other]);
    }
  }
  return conflicts;
}

export function queenTrace(pinned) {
  const board = [...pinned];
  const frames = [];
  let attempts = 0;
  let retreats = 0;
  const record = (kind, cell = null) => frames.push({ kind, cell, board: [...board], attempts, retreats });

  function search(row) {
    if (row === board.length) return true;
    if (pinned[row] !== null) return search(row + 1);

    for (let column = 0; column < board.length; column++) {
      attempts++;
      const blocked = board.some((placed, other) =>
        placed !== null && other !== row && attacks(row, column, other, placed));
      if (blocked) {
        record('reject', { row, column });
        continue;
      }

      board[row] = column;
      record('place', { row, column });
      if (search(row + 1)) return true;

      board[row] = null;
      retreats++;
      record('retreat', { row, column });
    }
    return false;
  }

  record('start');
  if (queenConflicts(board).length) record('conflict');
  else record(search(0) ? 'solved' : 'impossible');
  return frames;
}
