import type { AIProvider, ChatMode, ProviderState, WorkflowPresetId } from '../../shared/types';
import { AI_PROVIDERS, DEFAULT_FREE_TARGET_PROVIDERS } from '../../shared/constants';
import { formatI18n, t } from '../i18n/t';
import type { I18nKey } from '../i18n/keys';
import type { Locale } from '../i18n/resolve';
import { isSendable } from '../workflow/sendability';
import { PRESET_CATALOG, defaultRolesForPreset, type PresetCatalogEntry } from './presetCatalogData';
import type { ModeRoleAssignments } from './modeRoleAssignment';

export function PresetCatalog({
  mode,
  selectedPresetId,
  onSelectPreset,
  locale = 'vi',
  visiblePresetCount = PRESET_CATALOG.length,
  states,
  modeRoles,
  activeProviders,
  selectedProviders,
  disabled = false,
  layout = 'wide',
}: {
  mode: ChatMode;
  selectedPresetId?: WorkflowPresetId;
  onSelectPreset: (presetId: WorkflowPresetId) => void;
  locale?: Locale;
  visiblePresetCount?: number;
  states?: Record<AIProvider, ProviderState>;
  modeRoles?: ModeRoleAssignments;
  activeProviders?: readonly AIProvider[];
  selectedProviders?: readonly AIProvider[];
  disabled?: boolean;
  layout?: 'wide' | 'sidebar';
}) {
  const visiblePresets = PRESET_CATALOG.slice(0, visiblePresetCount);
  const quickMode = visiblePresetCount < PRESET_CATALOG.length;
  const activePresetId = selectedPresetId ?? mode;
  const activePreset = PRESET_CATALOG.find((preset) => preset.id === activePresetId);
  const participants = selectedProviders ?? activeProviders ?? [];
  return (
    <section aria-label={t('preset.catalog.aria', locale)} className="space-y-2">
      {renderPresetGrid({
        presets: visiblePresets,
        onSelectPreset,
        locale,
        states,
        modeRoles,
        activeProviders,
        selectedProviders,
        disabled,
        compact: layout === 'sidebar',
        className:
          layout === 'sidebar'
            ? 'grid grid-cols-2 gap-1.5'
            : quickMode
              ? 'grid gap-1.5 lg:grid-cols-3'
              : 'ai-sister-preset-grid-wide grid gap-1.5',
        activePresetId,
      })}
      {layout === 'wide' && activePreset ? (
        <div className="ai-sister-preset-summary grid gap-2 border-t border-zinc-200 pt-2 text-xs dark:border-zinc-800">
          <p className="font-medium text-zinc-800 dark:text-zinc-200">
            {presetText(activePreset.descriptionKey, activePreset, locale, participants.length)}
          </p>
          <p className="ai-sister-preset-cost text-zinc-500 dark:text-zinc-400">
            {presetText(activePreset.costLabelKey, activePreset, locale, participants.length)}
          </p>
          <div className="ai-sister-selected-provider-list flex flex-wrap items-center gap-2" aria-label={t('input.sendSelectedProviders', locale)}>
            <span className="ai-sister-selected-provider-label font-medium text-zinc-700 dark:text-zinc-300">{t('input.sendSelectedProviders', locale)}:</span>
            {participants.length > 0 ? participants.map((provider) => {
              const ready = states ? isSendable(states[provider]) : undefined;
              return (
                <span key={provider} className={`ai-sister-selected-provider-chip ${ready === false ? 'not-ready' : 'ready'}`}>
                  {AI_PROVIDERS[provider].name}{ready === undefined ? '' : ` · ${t(ready ? 'connection.ready' : 'connection.notReady', locale)}`}
                </span>
              );
            }) : <span className="text-zinc-500 dark:text-zinc-400">{t('preset.readinessNone', locale)}</span>}
          </div>
        </div>
      ) : null}
    </section>
  );
}

function renderPresetGrid({
  presets,
  onSelectPreset,
  locale,
  states,
  modeRoles,
  activeProviders,
  selectedProviders,
  disabled,
  className,
  compact = false,
  activePresetId,
  keyPrefix = 'preset',
}: {
  presets: PresetCatalogEntry[];
  onSelectPreset: (presetId: WorkflowPresetId) => void;
  locale: Locale;
  states?: Record<AIProvider, ProviderState>;
  modeRoles?: ModeRoleAssignments;
  activeProviders?: readonly AIProvider[];
  selectedProviders?: readonly AIProvider[];
  disabled: boolean;
  className: string;
  compact?: boolean;
  activePresetId: WorkflowPresetId;
  keyPrefix?: string;
}) {
  return (
    <div className={className}>
      {presets.map((preset, index) => {
        const selected = activePresetId === preset.id;
        const displayName = t(preset.displayNameKey, locale);
        const readiness = states ? presetReadiness(preset, states, locale, modeRoles, activeProviders, selectedProviders) : undefined;
        const participants = selectedProviders?.length ?? activeProviders?.length ?? 0;
        const description = presetText(preset.descriptionKey, preset, locale, participants);
        const costLabel = presetText(preset.costLabelKey, preset, locale, participants);
        return (
          <div key={`${keyPrefix}-${preset.id}`} className="group relative min-w-0">
            <button
              type="button"
              onClick={() => onSelectPreset(preset.id)}
              disabled={disabled}
              className={`ai-sister-preset-card flex w-full min-w-0 ${compact ? 'min-h-[4.25rem] px-2 py-1.5 pr-8' : 'min-h-[4.75rem] px-3 py-2 pr-9'} flex-col items-start justify-center rounded border text-left transition ${
                selected ? 'border-sky-500 bg-sky-50 dark:bg-sky-950 text-sky-900 dark:text-zinc-50' : 'border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 text-zinc-800 dark:text-zinc-200 hover:border-zinc-400 dark:hover:border-zinc-600'
              } disabled:cursor-not-allowed disabled:opacity-60`}
              aria-pressed={selected}
              aria-label={`${displayName}. ${readiness?.label ?? ''} ${description}`}
            >
              <span className="grid w-full min-w-0 gap-1.5">
                <span className="block min-w-0 whitespace-normal break-words pr-1 text-sm font-semibold leading-tight">{index + 1}. {displayName}</span>
                {readiness ? (
                  <span
                    className={`inline-flex max-w-full self-start whitespace-normal break-words rounded-full px-2 py-0.5 text-[0.6875rem] font-semibold leading-tight ${
                      readiness.ready
                        ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-200'
                        : 'bg-zinc-200 text-zinc-600 dark:bg-zinc-800 dark:text-zinc-300'
                    }`}
                  >
                    {readiness.label}
                  </span>
                ) : null}
                {readiness ? (
                  <span className="block min-w-0 whitespace-normal break-words text-[0.6875rem] leading-snug text-zinc-500 dark:text-zinc-400">{costLabel}</span>
                ) : null}
              </span>
            </button>
          </div>
        );
      })}
    </div>
  );
}

function presetReadiness(
  preset: PresetCatalogEntry,
  states: Record<AIProvider, ProviderState>,
  locale: Locale,
  modeRoles?: ModeRoleAssignments,
  activeProviders?: readonly AIProvider[],
  selectedProviders?: readonly AIProvider[],
): { label: string; ready: boolean } {
  if (selectedProviders) {
    if (selectedProviders.length === 0) return { label: t('preset.readinessNone', locale), ready: false };
    const readyCount = selectedProviders.filter((provider) => isSendable(states[provider])).length;
    if (preset.id !== 'free' && readyCount < 2) {
      return {
        label: formatI18n(t('input.modeNotReady', locale), { remaining: 2 - readyCount }),
        ready: false,
      };
    }
    return {
      label: formatI18n(t('preset.readinessSelected', locale), { ready: readyCount, total: selectedProviders.length }),
      ready: preset.id === 'free' ? readyCount === selectedProviders.length : readyCount >= 2,
    };
  }
  const roles = defaultRolesForPreset(preset.graphId, preset.id, modeRoles);
  const required = roles ? ([...new Set(Object.values(roles))] as AIProvider[]) : preset.requiredProviders;
  if (required.length === 0) {
    const providers = activeProviders ?? DEFAULT_FREE_TARGET_PROVIDERS;
    const readyCount = providers.filter((provider) => isSendable(states[provider])).length;
    return {
      label: formatI18n(t('preset.readinessAny', locale), { ready: readyCount }),
      ready: readyCount > 0,
    };
  }

  const readyCount = required.filter((provider) => isSendable(states[provider])).length;
  return {
    label: formatI18n(t('preset.readinessRequired', locale), { ready: readyCount, total: required.length }),
    ready: readyCount === required.length,
  };
}

function presetText(key: I18nKey, preset: PresetCatalogEntry, locale: Locale, participants: number): string {
  const estimatedMinutes = Math.ceil(preset.estMinutes * Math.max(1, participants) / 4);
  return formatI18n(t(key, locale), {
    participants,
    contributions: participants * (preset.id === 'brainstorm' ? 12 : preset.id === 'roundtable' ? 5 : 0),
    estimatedMinutes,
    estimatedMinutesMax: estimatedMinutes * 2,
  });
}
