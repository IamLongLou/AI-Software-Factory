import { afterEach, describe, expect, it, vi } from 'vitest';
import { DEFAULT_WORKSPACE_LAYOUT, loadWorkspaceLayout, saveWorkspaceLayout } from '../ui/workspaceLayout';

const STORAGE_KEY = 'mac_four_edge_workbench_layout_v3';

describe('workspace layout', () => {
  let storedValue: string | null = null;

  afterEach(() => {
    vi.unstubAllGlobals();
    storedValue = null;
  });

  it('uses the default split ratio when no layout has been saved', () => {
    vi.stubGlobal('localStorage', {
      getItem: () => storedValue,
      setItem: (_key: string, value: string) => {
        storedValue = value;
      },
    });

    expect(loadWorkspaceLayout().centerSplitRatio).toBe(0.5);
    expect(loadWorkspaceLayout().leftSidebarWidth).toBe(240);
  });

  it('clamps a saved split ratio to its supported range', () => {
    storedValue = JSON.stringify({ centerSplitRatio: 0.9 });
    vi.stubGlobal('localStorage', {
      getItem: (key: string) => (key === STORAGE_KEY ? storedValue : null),
      setItem: (_key: string, value: string) => {
        storedValue = value;
      },
    });

    expect(loadWorkspaceLayout().centerSplitRatio).toBe(0.78);
  });

  it('persists the resized split ratio', () => {
    vi.stubGlobal('localStorage', {
      getItem: () => storedValue,
      setItem: (_key: string, value: string) => {
        storedValue = value;
      },
    });

    saveWorkspaceLayout({ ...DEFAULT_WORKSPACE_LAYOUT, centerSplitRatio: 0.62 });

    expect(JSON.parse(storedValue ?? '{}').centerSplitRatio).toBe(0.62);
    expect(loadWorkspaceLayout().centerSplitRatio).toBe(0.62);
  });

  it('persists and clamps the resized left sidebar width', () => {
    vi.stubGlobal('localStorage', {
      getItem: (key: string) => (key === STORAGE_KEY ? storedValue : null),
      setItem: (_key: string, value: string) => {
        storedValue = value;
      },
    });

    saveWorkspaceLayout({ ...DEFAULT_WORKSPACE_LAYOUT, leftSidebarWidth: 310 });

    expect(JSON.parse(storedValue ?? '{}').leftSidebarWidth).toBe(310);
    expect(loadWorkspaceLayout().leftSidebarWidth).toBe(310);

    storedValue = JSON.stringify({ leftSidebarWidth: 900 });
    expect(loadWorkspaceLayout().leftSidebarWidth).toBe(420);

    storedValue = JSON.stringify({ leftSidebarWidth: 80 });
    expect(loadWorkspaceLayout().leftSidebarWidth).toBe(180);
  });
});