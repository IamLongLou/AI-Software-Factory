import { useState } from 'react';
import { AI_PROVIDERS, ALL_AI_PROVIDERS, DEFAULT_STANDBY_PROVIDER } from '../../shared/constants';
import type { AIProvider } from '../../shared/types';
import { useI18n } from '../i18n/context';
import { activeProvidersForStandby, type AppSettings } from './settingsModel';

export function ProviderSelectionPanel({
  settings,
  disabled,
  workflowRunning,
  onEnabledChange,
  onStandbyChange,
}: {
  settings: AppSettings;
  disabled: boolean;
  workflowRunning: boolean;
  onEnabledChange: (provider: AIProvider, enabled: boolean) => Promise<void>;
  onStandbyChange: (provider: AIProvider) => Promise<void>;
}) {
  const { t } = useI18n();
  const [saving, setSaving] = useState(false);
  const [saveFailed, setSaveFailed] = useState(false);
  const unavailable = disabled || saving;

  const update = async (operation: () => Promise<void>) => {
    if (unavailable) return;
    setSaving(true);
    setSaveFailed(false);
    try {
      await operation();
    } catch {
      setSaveFailed(true);
    } finally {
      setSaving(false);
    }
  };

  return (
    <details className="relative">
      <summary className="cursor-pointer list-none border border-zinc-300 px-2 py-1 text-xs text-zinc-700 hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-800">
        {t('settings.providers')}
      </summary>
      <section className="absolute right-0 top-full z-50 mt-2 max-h-[70vh] w-[min(22rem,calc(100vw-2rem))] space-y-3 overflow-auto border border-zinc-300 bg-white p-3 shadow-xl dark:border-zinc-700 dark:bg-zinc-950">
        <div>
          <h2 className="text-xs font-semibold uppercase tracking-wide text-zinc-600 dark:text-zinc-300">
            {t('settings.providers')}
          </h2>
          <p id="provider-selection-description" className="mt-1 text-xs leading-relaxed text-zinc-500 dark:text-zinc-400">
            {t('settings.providersDescription')}
          </p>
        </div>
        <label className="block text-xs text-zinc-600 dark:text-zinc-400">
          <span className="mb-1 block font-medium text-zinc-700 dark:text-zinc-300">{t('settings.providersSelect')}</span>
          <select
            value={settings.standbyProvider}
            disabled={unavailable}
            aria-describedby="provider-selection-description"
            title={workflowRunning ? t('input.workflowRunning') : undefined}
            onChange={(event) => void update(() => onStandbyChange(event.target.value as AIProvider))}
            className="w-full border border-zinc-300 bg-zinc-50 px-2 py-1.5 text-sm text-zinc-900 outline-none focus:border-sky-500 disabled:cursor-not-allowed disabled:opacity-60 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100 dark:focus:border-sky-600"
          >
            {settings.enabledProviders.map((provider) => (
              <option key={provider} value={provider}>
                {AI_PROVIDERS[provider].name}{provider === DEFAULT_STANDBY_PROVIDER ? ` — ${t('settings.providersDefault')}` : ''}
              </option>
            ))}
          </select>
        </label>
        <div className="grid grid-cols-2 gap-2" role="group" aria-label={t('settings.providers')}>
          {ALL_AI_PROVIDERS.map((provider) => {
            const enabled = settings.enabledProviders.includes(provider);
            return (
              <label key={provider} className="flex min-w-0 items-center gap-2 rounded border border-zinc-200 px-2 py-1.5 text-xs text-zinc-700 dark:border-zinc-800 dark:text-zinc-300">
                <input
                  type="checkbox"
                  checked={enabled}
                  disabled={unavailable || (enabled && settings.enabledProviders.length <= 2)}
                  aria-label={`${AI_PROVIDERS[provider].name} ${t('settings.providers')}`}
                  onChange={(event) => void update(() => onEnabledChange(provider, event.target.checked))}
                  className="h-4 w-4 accent-sky-700"
                />
                <span className="truncate">{AI_PROVIDERS[provider].name}</span>
              </label>
            );
          })}
        </div>
        {workflowRunning ? (
          <p className="text-xs text-zinc-500 dark:text-zinc-500">{t('input.workflowRunning')}</p>
        ) : null}
        <div className="flex flex-wrap gap-1.5" role="group" aria-label={t('settings.providers')}>
          {activeProvidersForStandby(settings.standbyProvider, settings.enabledProviders).map((provider) => (
            <span key={provider} className="rounded-full border border-emerald-300 bg-emerald-50 px-2 py-1 text-xs text-emerald-800 dark:border-emerald-800 dark:bg-emerald-950 dark:text-emerald-200">
              {AI_PROVIDERS[provider].name} · {t('settings.providerActive')}
            </span>
          ))}
          <span className="rounded-full border border-zinc-300 bg-zinc-100 px-2 py-1 text-xs text-zinc-600 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300">
            {AI_PROVIDERS[settings.standbyProvider].name} · {t('settings.providerStandby')}
          </span>
        </div>
        {saveFailed ? (
          <p className="text-xs text-red-700 dark:text-red-300" role="alert">{t('settings.saveFailed')}</p>
        ) : null}
      </section>
    </details>
  );
}