import {
  isResponseLanguageSetting,
  type Locale,
  type ResponseLanguageSetting,
} from '../i18n/resolve';

export const RESPONSE_LANGUAGE_POLICY_VERSION = 1 as const;

export interface ResponseLanguagePolicy {
  version: typeof RESPONSE_LANGUAGE_POLICY_VERSION;
  setting: ResponseLanguageSetting;
  interfaceLocale: Locale;
}

const LOCALES = new Set<Locale>(['en', 'vi']);
const POLICY_TAG_PATTERN = /<response-language-policy version="(\d+)" setting="([^"]+)" interface-locale="([^"]+)">/g;

export function createResponseLanguagePolicy(
  setting: ResponseLanguageSetting,
  interfaceLocale: Locale,
): ResponseLanguagePolicy {
  return {
    version: RESPONSE_LANGUAGE_POLICY_VERSION,
    setting,
    interfaceLocale,
  };
}

export function isResponseLanguagePolicy(value: unknown): value is ResponseLanguagePolicy {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return false;
  const policy = value as Partial<Record<keyof ResponseLanguagePolicy, unknown>>;
  return (
    policy.version === RESPONSE_LANGUAGE_POLICY_VERSION &&
    isResponseLanguageSetting(policy.setting) &&
    typeof policy.interfaceLocale === 'string' &&
    LOCALES.has(policy.interfaceLocale as Locale)
  );
}

export function responseLanguagePolicyFromPrompt(prompt: unknown): ResponseLanguagePolicy | undefined {
  if (typeof prompt !== 'string') return undefined;
  const matches = [...prompt.matchAll(POLICY_TAG_PATTERN)];
  for (let index = matches.length - 1; index >= 0; index -= 1) {
    const match = matches[index];
    const candidate = {
      version: Number(match[1]),
      setting: match[2],
      interfaceLocale: match[3],
    };
    if (isResponseLanguagePolicy(candidate)) return candidate;
  }
  return undefined;
}

