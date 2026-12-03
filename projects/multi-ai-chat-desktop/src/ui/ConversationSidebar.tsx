import { useEffect, useState } from 'react';
import { DEFAULT_CONVERSATION_SESSION_TITLE, type ConversationSession } from './conversationSessions';

export interface ConversationSidebarLabels {
  toggle: string;
  newConversation: string;
  history: string;
  empty: string;
  deleteConversation: string;
  confirmDeleteConversation: string;
  renameConversation: string;
  saveName: string;
  cancelRename: string;
  defaultTitle?: string;
}

export function ConversationSidebar({
  collapsed,
  sessions,
  activeSessionId,
  disabled,
  labels,
  locale,
  onToggle,
  onNewConversation,
  onSelectSession,
  onDeleteSession,
  onRenameSession,
  onSwitchSession,
}: {
  collapsed: boolean;
  sessions: readonly ConversationSession[];
  activeSessionId: string;
  disabled: boolean;
  labels: ConversationSidebarLabels;
  locale: string;
  onToggle: () => void;
  onNewConversation: () => void;
  onSelectSession: (session: ConversationSession) => void;
  onDeleteSession: (session: ConversationSession) => void;
  onRenameSession: (session: ConversationSession, title: string) => void;
  onSwitchSession?: () => void;
}) {
  const [pendingDeleteId, setPendingDeleteId] = useState<string | undefined>();
  const [editingSessionId, setEditingSessionId] = useState<string | undefined>();
  const [editingTitle, setEditingTitle] = useState('');
  const activeSession = sessions.find((session) => session.id === activeSessionId);

  useEffect(() => {
    if (
      pendingDeleteId
      && (collapsed || disabled || !sessions.some((session) => session.id === pendingDeleteId))
    ) {
      setPendingDeleteId(undefined);
    }
    if (editingSessionId && (collapsed || disabled || !sessions.some((session) => session.id === editingSessionId))) {
      setEditingSessionId(undefined);
      setEditingTitle('');
    }
  }, [collapsed, disabled, editingSessionId, pendingDeleteId, sessions]);

  return (
    <nav
      aria-label={labels.history}
      className={`ai-sister-session-sidebar ${collapsed ? 'w-16' : 'w-[220px]'} flex min-h-0 shrink-0 flex-col border-r border-zinc-200 bg-zinc-50 transition-[width] dark:border-zinc-800 dark:bg-zinc-900`}
    >
      <div className="flex items-center justify-between gap-2 border-b border-zinc-200 p-2 dark:border-zinc-800">
        {!collapsed ? <h2 className="min-w-0 flex-1 truncate text-sm font-semibold text-zinc-900 dark:text-zinc-100">{locale === 'vi' ? 'Phiên làm việc' : 'Work sessions'}</h2> : null}
        <button
          type="button"
          className="ai-sister-sidebar-toggle grid h-9 w-9 shrink-0 place-items-center rounded-full focus-visible:outline-offset-2"
          aria-label={labels.toggle}
          title={labels.toggle}
          onClick={onToggle}
        >
          <svg viewBox="0 0 24 24" className={`h-4 w-4 transition-transform ${collapsed ? 'rotate-180' : ''}`} aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="m14.5 7-5 5 5 5" />
          </svg>
        </button>
      </div>
      {!collapsed ? <p className="px-4 pt-1 text-xs text-zinc-500 dark:text-zinc-400">Thu gọn thanh phiên</p> : null}

      <div className="p-2">
        <button
          type="button"
          className={`ai-sister-new-chat ${collapsed ? 'grid h-9 w-9 place-items-center p-0' : 'flex w-full items-center gap-2 px-3 py-2'} rounded-md border border-sky-300 bg-white text-sm font-medium text-sky-800 hover:bg-sky-50 disabled:cursor-not-allowed disabled:opacity-50 dark:border-sky-800 dark:bg-zinc-950 dark:text-sky-200 dark:hover:bg-sky-950`}
          onClick={onNewConversation}
          disabled={disabled}
          aria-label={labels.newConversation}
          title={labels.newConversation}
        >
          <span className="text-lg leading-none" aria-hidden="true">＋</span>
          {!collapsed ? <span className="min-w-0 break-words text-left leading-tight">{labels.newConversation}</span> : null}
        </button>
      </div>

      {!collapsed ? (
        <div className="flex min-h-0 flex-1 flex-col px-2 pb-2">
          <h2 className="px-1 pb-2 pt-3 text-[0.6875rem] font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400"><span className="sr-only">{labels.history}</span><span aria-hidden="true">{locale === 'vi' ? 'LỊCH SỬ' : 'HISTORY'}</span></h2>
          <div className="min-h-0 flex-1 overflow-auto">
            {sessions.length === 0 ? (
              <div className="px-2 py-3 text-xs text-zinc-500 dark:text-zinc-400">{labels.empty}</div>
            ) : (
              <ol className="space-y-1">
                {sessions.map((session) => (
                  <li key={session.id} className="flex items-stretch gap-1">
                    {editingSessionId === session.id ? (
                      <form
                        className="min-w-0 flex-1 space-y-1 rounded-md border border-violet-300 p-1.5 dark:border-violet-800"
                        onSubmit={(event) => {
                          event.preventDefault();
                          const title = editingTitle.trim().slice(0, 120);
                          if (title) onRenameSession(session, title);
                          setEditingSessionId(undefined);
                        }}
                      >
                        <input autoFocus maxLength={120} value={editingTitle} onChange={(event) => setEditingTitle(event.currentTarget.value)} aria-label={labels.renameConversation} className="min-h-8 w-full min-w-0 rounded border border-zinc-300 bg-white px-2 text-xs text-zinc-900 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100" />
                        <div className="flex justify-end gap-1">
                          <button type="button" className="rounded px-1.5 py-1 text-[0.625rem] text-zinc-600 hover:bg-zinc-100 dark:text-zinc-300 dark:hover:bg-zinc-800" onClick={() => setEditingSessionId(undefined)}>{labels.cancelRename}</button>
                          <button type="submit" disabled={!editingTitle.trim()} className="rounded bg-violet-100 px-1.5 py-1 text-[0.625rem] font-medium text-violet-900 disabled:opacity-50 dark:bg-violet-950 dark:text-violet-100">{labels.saveName}</button>
                        </div>
                      </form>
                    ) : (
                      <button
                        type="button"
                        className={`min-w-0 flex-1 rounded-md px-2 py-2 text-left transition ${
                          session.id === activeSessionId
                            ? 'bg-sky-100 text-sky-950 dark:bg-sky-950 dark:text-sky-100'
                            : 'text-zinc-700 hover:bg-white dark:text-zinc-300 dark:hover:bg-zinc-800'
                        }`}
                        onClick={() => onSelectSession(session)}
                        disabled={disabled}
                        aria-current={session.id === activeSessionId ? 'page' : undefined}
                      >
                        <span id={`session-${session.id}`} tabIndex={-1} className="block truncate text-xs font-medium">
                          {session.title === DEFAULT_CONVERSATION_SESSION_TITLE ? labels.defaultTitle ?? labels.newConversation : session.title}
                        </span>
                        <span className="mt-1 block text-[0.625rem] text-zinc-500 dark:text-zinc-400">
                          {new Intl.DateTimeFormat(locale, { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' }).format(session.updatedAt)}
                        </span>
                      </button>
                    )}
                    {editingSessionId === session.id ? null : (
                      <button
                        type="button"
                        className="shrink-0 rounded-md px-1.5 text-xs text-zinc-400 transition hover:bg-violet-50 hover:text-violet-700 disabled:cursor-not-allowed disabled:opacity-50 dark:text-zinc-500 dark:hover:bg-violet-950 dark:hover:text-violet-200"
                        onClick={() => { setEditingTitle(session.title); setEditingSessionId(session.id); setPendingDeleteId(undefined); }}
                        disabled={disabled}
                        aria-label={labels.renameConversation}
                        title={labels.renameConversation}
                      >
                        <span aria-hidden="true">✎</span>
                      </button>
                    )}
                    {pendingDeleteId === session.id ? (
                      <button
                        type="button"
                        className="shrink-0 rounded-md border border-red-300 px-2 text-[0.625rem] font-medium text-red-700 transition hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-50 dark:border-red-800 dark:text-red-200 dark:hover:bg-red-950"
                        onClick={() => {
                          setPendingDeleteId(undefined);
                          onDeleteSession(session);
                        }}
                        onBlur={() => setPendingDeleteId(undefined)}
                        disabled={disabled}
                        aria-label={labels.confirmDeleteConversation}
                        title={labels.confirmDeleteConversation}
                        autoFocus
                      >
                        {labels.confirmDeleteConversation}
                      </button>
                    ) : (
                      <button
                        type="button"
                        className="shrink-0 rounded-md px-2 text-xs text-zinc-400 transition hover:bg-red-50 hover:text-red-700 disabled:cursor-not-allowed disabled:opacity-50 dark:text-zinc-500 dark:hover:bg-red-950 dark:hover:text-red-200"
                        onClick={() => setPendingDeleteId(session.id)}
                        disabled={disabled}
                        aria-label={labels.deleteConversation}
                        title={labels.deleteConversation}
                      >
                        <span aria-hidden="true">✕</span>
                      </button>
                    )}
                  </li>
                ))}
              </ol>
            )}
          </div>
          {activeSession ? (
            <div className="mt-auto border-t border-zinc-200 px-3 py-4 dark:border-zinc-800">
              <p className="mb-2 text-[0.6875rem] font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">{locale === 'vi' ? 'QUẢN LÝ PHIÊN' : 'MANAGE SESSION'}</p>
              <div className="flex flex-wrap gap-1 text-xs text-zinc-600 dark:text-zinc-300">
                <button type="button" className="min-h-9" onClick={() => onSwitchSession ? onSwitchSession() : document.getElementById(`session-${activeSessionId}`)?.focus()}>{locale === 'vi' ? 'Chuyển phiên' : 'Switch session'}</button>
                <span aria-hidden="true">·</span>
                <button type="button" className="min-h-9" onClick={() => { setEditingTitle(activeSession.title === DEFAULT_CONVERSATION_SESSION_TITLE ? labels.defaultTitle ?? labels.newConversation : activeSession.title); setEditingSessionId(activeSession.id); setPendingDeleteId(undefined); }}>{locale === 'vi' ? 'Đổi tên' : 'Rename'}</button>
                <span aria-hidden="true">·</span>
                <button type="button" className="min-h-9" onClick={() => setPendingDeleteId(activeSession.id)}>{locale === 'vi' ? 'Xóa' : 'Delete'}</button>
              </div>
            </div>
          ) : null}
        </div>
      ) : null}
    </nav>
  );
}
