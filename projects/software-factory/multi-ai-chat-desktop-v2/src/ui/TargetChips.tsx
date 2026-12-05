import { AI_PROVIDERS } from '../../shared/constants';
import type { AIProvider, ProviderState } from '../../shared/types';
import type { Locale } from '../i18n/resolve';
import { t } from '../i18n/t';
import { isSendable } from '../workflow';
import { ProviderIcon } from './ProviderIcon';
import { toggleTarget } from './targets';

export function TargetChips({
  providers,
  states,
  selected,
  onChange,
  disabled = false,
  locale = 'en',
}: {
  providers: AIProvider[];
  states: Record<AIProvider, ProviderState>;
  selected: AIProvider[];
  onChange: (selected: AIProvider[]) => void;
  disabled?: boolean;
  locale?: Locale;
}) {
  return (
    <>
      {providers.map((provider) => {
        const sendable = isSendable(states[provider]);
        const active = selected.includes(provider);
        const statusText = sendable
          ? active
            ? t('connection.readySelected', locale)
            : t('connection.readyOff', locale)
          : states[provider].login === 'logged_out'
            ? t('connection.needsLogin', locale)
            : t('connection.notReady', locale);
        const fullLabel = `${AI_PROVIDERS[provider].name}: ${statusText}`;
        return (
          <button
            key={provider}
            type="button"
            disabled={!sendable || disabled}
            onClick={() => onChange(toggleTarget(selected, provider))}
            title={fullLabel}
            aria-label={fullLabel}
            aria-pressed={active && sendable}
            className={`ai-sister-target-chip inline-flex h-7 items-center gap-1.5 rounded-full border px-3 text-xs font-medium transition-colors ${
              active && sendable
                ? 'border-[color-mix(in_srgb,var(--app-accent)_48%,var(--app-line))] bg-[var(--app-accent-soft)] text-[var(--app-ink)]'
                : 'border-[var(--app-line)] bg-[var(--app-surface)] dark:bg-[var(--app-soft)] text-[var(--app-muted)] hover:border-[var(--app-line-strong)] hover:text-[var(--app-ink)] disabled:cursor-not-allowed disabled:opacity-50'
            }`}
          >
            <ProviderIcon provider={provider} size="xs" active={states[provider].thinking} />
            <span className="truncate">{AI_PROVIDERS[provider].name}</span>
          </button>
        );
      })}
    </>
  );
}
