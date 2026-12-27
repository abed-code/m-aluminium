/**
 * Splits photos into full-width rows without cropping them. A row's height is
 * its width divided by the sum of its photos' aspect ratios, so alternating the
 * target sum alternates large and smaller rows.
 */
const TARGETS = [2.1, 2.9];
const MIN_LAST_ROW = 1.4;

export function galleryRows<T>(items: T[], ratio: (item: T) => number): T[][] {
  const rows: T[][] = [];
  let row: T[] = [];
  let sum = 0;
  for (const item of items) {
    row.push(item);
    sum += ratio(item);
    if (sum >= TARGETS[rows.length % TARGETS.length]) {
      rows.push(row);
      row = [];
      sum = 0;
    }
  }
  // A lone portrait would fill the screen, so it joins the row above.
  if (row.length && sum < MIN_LAST_ROW && rows.length) rows.at(-1)!.push(...row);
  else if (row.length) rows.push(row);
  return rows;
}
