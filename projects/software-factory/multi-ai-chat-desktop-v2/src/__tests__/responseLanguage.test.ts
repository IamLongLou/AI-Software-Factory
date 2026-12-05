import { describe, expect, it } from 'vitest';
import {
  createResponseLanguagePolicy,
  isResponseLanguagePolicy,
  responseLanguagePolicyFromPrompt,
} from '../workflow/responseLanguage';

describe('response language snapshot metadata', () => {
  it('restores the last valid policy tag from a retained snapshot prompt', () => {
    const policy = createResponseLanguagePolicy('auto', 'vi');
    const prompt = [
      '<response-language-policy version="1" setting="en" interface-locale="en">',
      '<response-language-policy version="1" setting="auto" interface-locale="vi">',
      'original prompt',
    ].join('\n');

    expect(responseLanguagePolicyFromPrompt(prompt)).toEqual(policy);
    expect(responseLanguagePolicyFromPrompt('<response-language-policy version="99" setting="auto" interface-locale="en">')).toBeUndefined();
    expect(isResponseLanguagePolicy(policy)).toBe(true);
  });
});
