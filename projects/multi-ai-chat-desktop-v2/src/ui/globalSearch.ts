import type { ConversationSession } from './conversationSessions';

export type GlobalSearchFilter = 'all' | 'sessions' | 'user' | 'ai';

export interface GlobalSearchResult {
  session: ConversationSession;
  messageId?: string;
  category: 'session' | 'user' | 'ai';
  title: string;
  excerpt: string;
}

export function searchConversationSessions(
  sessions: readonly ConversationSession[],
  query: string,
  filter: GlobalSearchFilter = 'all',
): GlobalSearchResult[] {
  const needle = query.trim().toLocaleLowerCase();

  const results: GlobalSearchResult[] = [];
  for (const session of sessions) {
    if ((filter === 'all' || filter === 'sessions') && session.title.toLocaleLowerCase().includes(needle)) {
      results.push({ session, category: 'session', title: session.title, excerpt: session.title });
    }
    for (const message of session.messages) {
      const category = message.role === 'user' ? 'user' : 'ai';
      if (filter !== 'all' && filter !== category) continue;
      const searchable = `${message.authorLabel ?? message.provider ?? ''} ${message.content}`.toLocaleLowerCase();
      if (!searchable.includes(needle)) continue;
      results.push({
        session,
        messageId: message.id,
        category,
        title: message.authorLabel ?? message.provider ?? (category === 'user' ? 'You' : 'AI'),
        excerpt: message.content,
      });
    }
  }
  return results;
}