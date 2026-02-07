/**
 * Human-readable age since created_at. Used for "New Lead" to show how old the lead is.
 * @param {string} createdAt - ISO date string
 * @returns {string} e.g. "Just now", "5m", "2h", "3d", "1w"
 */
export function getLeadAge(createdAt) {
  if (!createdAt) return "";
  const then = new Date(createdAt);
  const now = new Date();
  const diffMs = now - then;
  const diffM = Math.floor(diffMs / (60 * 1000));
  const diffH = Math.floor(diffMs / (60 * 60 * 1000));
  const diffD = Math.floor(diffMs / (24 * 60 * 60 * 1000));
  const diffW = Math.floor(diffD / 7);

  if (diffM < 1) return "Just now";
  if (diffM < 60) return `${diffM}m`;
  if (diffH < 24) return `${diffH}h`;
  if (diffD < 7) return `${diffD}d`;
  if (diffW < 4) return `${diffW}w`;
  return `${Math.floor(diffD / 30)}mo`;
}
