/** Months are "YYYY-MM"; both ends count as worked months. */
export function monthsInclusive(start: string, end: string): number {
  const [startYear, startMonth] = start.split("-").map(Number);
  const [endYear, endMonth] = end.split("-").map(Number);
  return (endYear - startYear) * 12 + (endMonth - startMonth) + 1;
}

interface Role {
  id: string;
  start: string;
  end: string;
}

/**
 * Lays roles out oldest first on one scale. When a role ends in the month the
 * next one starts, that month is counted once, for the newer role.
 */
export function careerSpan<T extends Role>(roles: readonly T[]) {
  const ordered = [...roles].sort((a, b) => a.start.localeCompare(b.start));
  const segments = ordered.map((role, i) => {
    const next = ordered[i + 1];
    const overlap = next && next.start === role.end ? 1 : 0;
    return { role, months: monthsInclusive(role.start, role.end) - overlap };
  });
  return {
    start: ordered[0].start,
    totalMonths: segments.reduce((sum, s) => sum + s.months, 0),
    segments,
  };
}
