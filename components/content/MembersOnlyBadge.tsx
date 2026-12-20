/**
 * Lock marker for members-only lessons in listings. Listing pages are public
 * and statically rendered, so the marker is shown to everyone: for visitors it
 * tells which lessons need membership, for members it is a quiet hint.
 */
export default function MembersOnlyBadge() {
  return (
    <span className="inline-flex items-center gap-0.5 text-[11px] text-gray-400" title="会員限定">
      <svg width="12" height="12" viewBox="0 0 16 16" fill="none" aria-hidden="true">
        <rect x="3" y="7" width="10" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.5" />
        <path d="M5.5 7V5a2.5 2.5 0 0 1 5 0v2" stroke="currentColor" strokeWidth="1.5" />
      </svg>
      <span className="sr-only">会員限定</span>
    </span>
  );
}
