import { describe, expect, it } from 'vitest';
import { shouldScrollViewportForLocalInput } from '../../renderer/terminal/terminalViewport';

describe('shouldScrollViewportForLocalInput', () => {
  it('returns true for printable typing and whitespace', () => {
    expect(shouldScrollViewportForLocalInput('a')).toBe(true);
    expect(shouldScrollViewportForLocalInput('hello')).toBe(true);
    expect(shouldScrollViewportForLocalInput(' ')).toBe(true);
  });

  it('returns true for tab, newline, carriage return, and backspace', () => {
    expect(shouldScrollViewportForLocalInput('\t')).toBe(true);
    expect(shouldScrollViewportForLocalInput('\n')).toBe(true);
    expect(shouldScrollViewportForLocalInput('\r')).toBe(true);
    expect(shouldScrollViewportForLocalInput('\x7f')).toBe(true);
  });

  it('returns false for short arrow / CSI sequences', () => {
    expect(shouldScrollViewportForLocalInput('\x1b[A')).toBe(false);
    expect(shouldScrollViewportForLocalInput('\x1b[B')).toBe(false);
    expect(shouldScrollViewportForLocalInput('\x1b[1~')).toBe(false);
  });

  it('returns true for bracketed paste markers and long paste', () => {
    expect(shouldScrollViewportForLocalInput('\x1b[200~')).toBe(true);
    expect(shouldScrollViewportForLocalInput('\x1b[201~')).toBe(true);
    expect(shouldScrollViewportForLocalInput('x'.repeat(20))).toBe(true);
  });

  it('returns false for empty input', () => {
    expect(shouldScrollViewportForLocalInput('')).toBe(false);
  });
});
