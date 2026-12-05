import { describe, expect, it } from 'vitest';
import { createConversationSession } from '../ui/conversationSessions';
import { searchConversationSessions } from '../ui/globalSearch';

const sessions = [
  createConversationSession({
    id: 'session-a',
    title: 'Kiến trúc ứng dụng',
    now: 1,
    messages: [
      { id: 'user-1', role: 'user', content: 'Đánh giá kiến trúc hiện tại' },
      { id: 'ai-1', role: 'ai', provider: 'claude', content: 'Có thể cải thiện khả năng mở rộng' },
    ],
  }),
  createConversationSession({ id: 'session-b', title: 'Ghi chú khác', now: 2 }),
];

describe('global conversation search', () => {
  it('searches session titles and message content case-insensitively', () => {
    expect(searchConversationSessions(sessions, 'KIẾN TRÚC').map((result) => result.category)).toEqual(['session', 'user']);
    expect(searchConversationSessions(sessions, 'mở rộng')[0]).toMatchObject({ messageId: 'ai-1', session: { id: 'session-a' } });
  });

  it('filters session titles, user prompts, and AI replies independently', () => {
    expect(searchConversationSessions(sessions, 'kiến trúc', 'sessions')).toHaveLength(1);
    expect(searchConversationSessions(sessions, 'kiến trúc', 'user')).toHaveLength(1);
    expect(searchConversationSessions(sessions, 'kiến trúc', 'ai')).toHaveLength(0);
  });

  it('shows all local sessions and messages before a query is entered', () => {
    expect(searchConversationSessions(sessions, '  ').map((result) => result.category)).toEqual(['session', 'user', 'ai', 'session']);
  });
});