// Only the public reader sends events. Keep no session IDs or visitor details.
export async function recordEvent(db: D1Database, data: unknown): Promise<void> {
  if (!data || typeof data !== "object") return;
  const { id, versionId, kind, page, seconds } = data as Record<string, unknown>;
  if (
    typeof id !== "string" || !/^[\w.~-]{1,128}$/.test(id) ||
    typeof versionId !== "string" || !/^[\w.~-]{1,128}$/.test(versionId) ||
    typeof page !== "number" || !Number.isSafeInteger(page) || page < 1 ||
    (kind !== "open" && kind !== "visit" && kind !== "time")
  ) return;

  let elapsed = 0;
  if (kind === "time") {
    if (typeof seconds !== "number" || !Number.isFinite(seconds) || seconds <= 0) return;
    elapsed = Math.min(60, Math.round(seconds));
    if (!elapsed) return;
  }

  // Validate publication, version and spread in the same statement as the
  // increment. Replacing the live version or revoking its URL stops stale tabs.
  // For single-page PDFs the cover stands alone. With spreads each source
  // sheet starts after the preceding sheet's last folio, even in a mixed PDF.
  await db.prepare(`
    INSERT INTO metrics (version_id, page, opens, visits, seconds)
    SELECT v.id, ?1, ?2, ?3, ?4
    FROM books b JOIN versions v ON v.id = b.live_version_id AND v.book_id = b.id
    WHERE (b.token = ?5 OR b.token=(SELECT source FROM guest_links WHERE id=?5 AND expires>?7))
      AND v.id = ?6 AND ?1 BETWEEN 1 AND v.pages
      AND CASE
        WHEN ?1 = 1 THEN 1
        WHEN NOT EXISTS (SELECT 1 FROM json_each(v.split) WHERE value = 1)
          THEN ?1 % 2 = 0
        ELSE EXISTS (
          SELECT 1 FROM (
            SELECT SUM(1 + value) OVER (ORDER BY key) AS last_folio
            FROM json_each(v.split)
          ) WHERE last_folio = ?1 - 1
        )
      END
    ON CONFLICT(version_id, page) DO UPDATE SET
      opens = metrics.opens + excluded.opens,
      visits = metrics.visits + excluded.visits,
      seconds = metrics.seconds + excluded.seconds
  `).bind(page, kind === "open" ? 1 : 0, kind === "visit" ? 1 : 0, elapsed, id, versionId, Date.now()).run();
}
