export type QueryRows = Array<Record<string, unknown>>;
const normalize = (value: unknown) => value === undefined ? null : value;
const stable = (row: Record<string, unknown>, columns: string[]) => JSON.stringify(columns.map((c) => normalize(row[c])));
/** Compare query output to hidden expected rows without comparing SQL text. */
export function validateQueryResult(actual: QueryRows, expected: QueryRows, options: { orderSensitive?: boolean; requiredColumns?: string[]; columnOrderSensitive?: boolean } = {}) {
  const columns = options.requiredColumns ?? Object.keys(expected[0] ?? {});
  if (actual.length !== expected.length) return { passed: false, reason: `Expected ${expected.length} rows, but received ${actual.length}.` };
  const missingColumns = columns.filter((c) => !actual.some((r) => Object.prototype.hasOwnProperty.call(r, c)));
  if (missingColumns.length) return { passed: false, reason: `Missing required column${missingColumns.length > 1 ? "s" : ""}: ${missingColumns.join(", ")}.` };
  if (options.columnOrderSensitive && JSON.stringify(Object.keys(actual[0] ?? {})) !== JSON.stringify(columns)) return { passed: false, reason: `Return columns in this order: ${columns.join(", ")}.` };
  const a = actual.map((r) => stable(r, columns));
  const e = expected.map((r) => stable(r, columns));
  if (options.orderSensitive) {
    return a.every((v, i) => v === e[i]) ? { passed: true, reason: "Result rows and order match." } : { passed: false, reason: "The rows are correct only when returned in the required order." };
  }
  const counts = (xs: string[]) => { const m = new Map<string, number>(); xs.forEach((x) => m.set(x, (m.get(x) ?? 0) + 1)); return m; };
  const ac = counts(a), ec = counts(e);
  const same = [...ec].every(([k, v]) => ac.get(k) === v);
  return same ? { passed: true, reason: "All expected values match, including NULLs and duplicate rows." } : { passed: false, reason: "Some returned values differ. Check filters, joins, NULL handling, and duplicate rows." };
}
