import { afterEach, describe, expect, it, vi } from 'vitest';
import { loadWorkspaceLayout, saveWorkspaceLayout } from '../ui/workspaceLayout';

afterEach(() => vi.unstubAllGlobals());

describe('workspace layout preference', () => {
  it('uses defaults when storage is missing or malformed', () => {
    vi.stubGlobal('localStorage', { getItem: () => '{' });
    expect(loadWorkspaceLayout()).toEqual({ orientation: 'horizontal', panelsSwapped: false, focusPaneHeight: 600, chatPaneHeight: 600 });
  });

  it('normalizes invalid values and clamps restored panel heights', () => {
    vi.stubGlobal('localStorage', { getItem: () => JSON.stringify({ orientation: 'invalid', panelsSwapped: true, focusPaneHeight: 5000 }) });
    expect(loadWorkspaceLayout()).toEqual({ orientation: 'horizontal', panelsSwapped: true, focusPaneHeight: 1400, chatPaneHeight: 600 });
  });

  it('migrates vertical preferences to the fixed horizontal layout and enforces minimum height', () => {
    vi.stubGlobal('localStorage', { getItem: () => JSON.stringify({ focusPaneHeight: 360, orientation: 'vertical' }) });
    expect(loadWorkspaceLayout()).toEqual({ orientation: 'horizontal', panelsSwapped: false, focusPaneHeight: 520, chatPaneHeight: 600 });
  });

  it('persists orientation, panel order, and height together', () => {
    const setItem = vi.fn();
    vi.stubGlobal('localStorage', { setItem });
    const layout = { orientation: 'vertical' as const, panelsSwapped: true, focusPaneHeight: 620, chatPaneHeight: 720 };
    saveWorkspaceLayout(layout);
    expect(setItem).toHaveBeenCalledWith('multi-ai-chat-workspace-layout', JSON.stringify(layout));
  });
});