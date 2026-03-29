/**
 * Whether local input to the PTY should snap the viewport to the bottom so the
 * active line (what the user is typing) stays visible.
 *
 * When the user has scrolled up in the scrollback, xterm does not move the
 * viewport on keyboard input; we mirror common terminal behavior (e.g. Kitty)
 * by scrolling to the bottom on typing and related edits.
 */
export function shouldScrollViewportForLocalInput(data: string): boolean {
  if (!data) return false;

  // Bracketed paste: content may start with an escape sequence; still scroll.
  if (data.includes('\x1b[200~') || data.includes('\x1b[201~')) return true;

  // Long input: paste or multi-byte sequences — always follow the cursor.
  if (data.length > 8) return true;

  // Short CSI / SS3 sequences (arrows, F-keys, etc.): do not scroll.
  if (data.charCodeAt(0) === 0x1b) {
    // Bracketed paste start/end are 6 chars and start with ESC — still scroll.
    if (data.startsWith('\x1b[200~') || data.startsWith('\x1b[201~')) return true;
    if (data.length <= 6) return false;
  }

  for (let i = 0; i < data.length; i++) {
    const code = data.charCodeAt(i);
    // Tab, Enter, Backspace/Del, or printable (incl. space and UTF-8 continuation handled by any >= 32 byte in JS strings)
    if (code === 9 || code === 10 || code === 13 || code === 127 || code >= 32) {
      return true;
    }
  }

  return false;
}
