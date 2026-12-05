import { AI_PROVIDERS } from '../../shared/constants';
import type { AIProvider } from '../../shared/types';

const REFERENCE_NAMES: Partial<Record<AIProvider, string>> = {
  copilot: 'Copilot',
  aistudio: 'AI Studio',
};

export function providerDisplayName(provider: AIProvider): string {
  return REFERENCE_NAMES[provider] ?? AI_PROVIDERS[provider].name;
}