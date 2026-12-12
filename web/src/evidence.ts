type Entry = { claim: string; excerpt: string };

function cells(row: string) {
  const line = row.trim();
  if (!line.startsWith('|') || !line.endsWith('|') || line.includes('\\|')) return [];
  return line
    .slice(1, -1)
    .split('|')
    .map((c) => c.trim());
}

// Only borrow column labels from an unambiguous row in the same article.
export function evidenceGroups(entries: Entry[], body: string) {
  const lines = body.split(/\r?\n/);
  const groups: {
    excerpt: string;
    claims: { text: string; values: { label: string; value: string }[] }[];
  }[] = [];
  for (const { claim, excerpt } of entries) {
    const row = cells(claim);
    const matches =
      row.length > 1 ? lines.flatMap((line, i) => (line.trim() === claim.trim() ? [i] : [])) : [];
    let labels: string[] = [];
    if (matches.length === 1) {
      for (let i = matches[0] - 1; i > 0; i--) {
        const divider = cells(lines[i]);
        if (divider.length !== row.length) break;
        if (divider.every((v) => /^:?-+:?$/.test(v))) {
          const header = cells(lines[i - 1]);
          if (header.length === row.length) labels = header;
          break;
        }
      }
    }
    const last = groups.at(-1);
    const group = excerpt && last?.excerpt === excerpt ? last : { excerpt, claims: [] };
    if (group !== last) groups.push(group);
    group.claims.push({
      text: row.length > 1 ? row[0] : claim.replace(/^🎣\s*/u, ''),
      values: row
        .slice(1)
        .map((value, i) => ({ label: labels[i + 1] || '第 ' + (i + 2) + ' 欄', value })),
    });
  }
  return groups;
}

// Insights flatten Markdown rows onto one line. Only rewrite a complete table copied from the body.
export function readableNote(note: string, body: string) {
  for (const block of body.matchAll(/(?:^\|[^\n]+\|[ \t]*(?:\r?\n|$))+/gm)) {
    const lines = block[0].trim().split(/\r?\n/);
    const [headers, divider, ...rows] = lines.map(cells);
    if (
      !rows.length ||
      !headers.length ||
      divider.length !== headers.length ||
      !divider.every((c) => /^:?-+:?$/.test(c)) ||
      rows.some((r) => r.length !== headers.length)
    )
      continue;
    const formatted = rows
      .map(
        (r) =>
          r[0] +
          '（' +
          r
            .slice(1)
            .map((v, i) => headers[i + 1] + ' ' + v)
            .join('、') +
          '）',
      )
      .join('。');
    note = note.replace(lines.join(' '), () => '\n' + formatted + '。\n');
  }
  return note;
}
