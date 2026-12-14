export interface DiffToken {
  text: string;
  kind: 'same' | 'added' | 'removed';
}

/**
 * Word-level LCS diff for synoptic multi-edition comparison (e.g., WdL 1812 vs. 1832).
 */
export function computeWordDiff(leftText: string, rightText: string): {
  left: DiffToken[];
  right: DiffToken[];
} {
  const a = leftText.split(/(\s+)/).filter(Boolean);
  const b = rightText.split(/(\s+)/).filter(Boolean);

  const m = a.length;
  const n = b.length;
  const dp: number[][] = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));

  for (let i = m - 1; i >= 0; i--) {
    for (let j = n - 1; j >= 0; j--) {
      if (a[i].toLowerCase() === b[j].toLowerCase()) {
        dp[i][j] = dp[i + 1][j + 1] + 1;
      } else {
        dp[i][j] = Math.max(dp[i + 1][j], dp[i][j + 1]);
      }
    }
  }

  const left: DiffToken[] = [];
  const right: DiffToken[] = [];
  let i = 0;
  let j = 0;

  while (i < m && j < n) {
    if (a[i].toLowerCase() === b[j].toLowerCase()) {
      left.push({ text: a[i], kind: 'same' });
      right.push({ text: b[j], kind: 'same' });
      i++;
      j++;
    } else if (dp[i + 1][j] >= dp[i][j + 1]) {
      left.push({ text: a[i], kind: /^\s+$/.test(a[i]) ? 'same' : 'removed' });
      i++;
    } else {
      right.push({ text: b[j], kind: /^\s+$/.test(b[j]) ? 'same' : 'added' });
      j++;
    }
  }

  while (i < m) {
    left.push({ text: a[i], kind: /^\s+$/.test(a[i]) ? 'same' : 'removed' });
    i++;
  }
  while (j < n) {
    right.push({ text: b[j], kind: /^\s+$/.test(b[j]) ? 'same' : 'added' });
    j++;
  }

  return { left, right };
}
