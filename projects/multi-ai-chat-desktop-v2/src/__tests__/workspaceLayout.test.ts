import { afterEach, describe, expect, it, vi } from 'vitest';
import { DEFAULT_WORKSPACE_LAYOUT, loadWorkspaceLayout, saveWorkspaceLayout } from '../ui/workspaceLayout';

afterEach(() => vi.unstubAllGlobals());

describe('workspace layout preference', () => {
  it('uses defaults when storage is missing or malformed', () => {
    vi.stubGlobal('localStorage', { getItem: () => '{' });
    expect(loadWorkspaceLayout()).toEqual(DEFAULT_WORKSPACE_LAYOUT);
  });

  it('normalizes invalid values and clamps restored dimensions', () => {
    vi.stubGlobal('localStorage', {
      getItem: () => JSON.stringify({
        panelsSwapped: true,
        centerSplitRatio: 1,
        chatPaneHeight: 5000,
        focusStageHeight: -1,
        leftSidebarOpen: false,
        rightTool: 'invalid',
        rightPinned: false,
        bottomTool: 'trace',
        bottomHeight: 500,
      }),
    });
    expect(loadWorkspaceLayout()).toEqual({
      ...DEFAULT_WORKSPACE_LAYOUT,
      panelsSwapped: true,
      centerSplitRatio: 0.78,
      chatPaneHeight: 1200,
      focusStageHeight: 180,
      leftSidebarOpen: false,
      rightPinned: false,
      bottomTool: 'trace',
      bottomHeight: 420,
    });
  });

  it('ignores legacy orientation and stage-height fields while preserving shared preferences', () => {
    vi.stubGlobal('localStorage', {
      getItem: () => JSON.stringify({ orientation: 'vertical', panelsSwapped: true, focusPaneHeight: 360 }),
    });
    expect(loadWorkspaceLayout()).toEqual({ ...DEFAULT_WORKSPACE_LAYOUT, panelsSwapped: true });
  });

  it('persists the current panel layout together', () => {
    const setItem = vi.fn();
    vi.stubGlobal('localStorage', { setItem });
    const layout = {
      ...DEFAULT_WORKSPACE_LAYOUT,
      panelsSwapped: true,
      centerSplitRatio: 0.62,
      chatPaneHeight: 720,
      focusStageHeight: 620,
    };
    saveWorkspaceLayout(layout);
    expect(setItem).toHaveBeenCalledWith(
      'mac_four_edge_workbench_layout_v3',
      JSON.stringify(layout),
    );
  });
});
