import type { AIProvider, ChatMode, ProviderState, WorkflowPresetId } from '../../shared/types';
import { DEFAULT_FREE_TARGET_PROVIDERS } from '../../shared/constants';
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
  detailsPresetId,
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
  detailsPresetId?: WorkflowPresetId;
  layout?: 'wide' | 'sidebar';
}) {
  const visiblePresets = PRESET_CATALOG.slice(0, visiblePresetCount);
  const quickMode = visiblePresetCount < PRESET_CATALOG.length;
  const activePresetId = selectedPresetId ?? mode;
  const detailPreset = PRESET_CATALOG.find((preset) => preset.id === detailsPresetId);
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
              ? 'grid gap-2 lg:grid-cols-3'
              : 'grid gap-2 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6',
        activePresetId,
      })}
      {detailPreset ? (
        <div className="ai-sister-preset-detail rounded border border-sky-200 bg-sky-50 px-3 py-2 text-xs dark:border-sky-900 dark:bg-sky-950/30">
          <div className="font-semibold text-sky-900 dark:text-sky-100">{t(detailPreset.displayNameKey, locale)}</div>
          <p className="mt-1 leading-relaxed text-zinc-700 dark:text-zinc-300">{presetText(detailPreset.descriptionKey, detailPreset, locale, selectedProviders?.length ?? activeProviders?.length ?? 0)}</p>
          {/* Own row, wrapping: the cost label runs from a few words to a full line
              (brainstorm), so an inline pill laid the panel out differently per preset. */}
          <span className="mt-2 inline-block rounded-full bg-white px-2 py-1 text-[0.6875rem] leading-relaxed text-zinc-600 dark:bg-zinc-900 dark:text-zinc-300">
            {presetText(detailPreset.costLabelKey, detailPreset, locale, selectedProviders?.length ?? activeProviders?.length ?? 0)}
          </span>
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
      {presets.map((preset) => {
        const selected = activePresetId === preset.id;
        const displayName = t(preset.displayNameKey, locale);
        const readiness = states ? presetReadiness(preset, states, locale, modeRoles, activeProviders, selectedProviders) : undefined;
        const infoId = `preset-info-${keyPrefix}-${preset.id}`;
        const participants = selectedProviders?.length ?? activeProviders?.length ?? 0;
        return (
          <div key={`${keyPrefix}-${preset.id}`} className="relative min-w-0">
            <button
              type="button"
              onClick={() => onSelectPreset(preset.id)}
              disabled={disabled}
              className={`ai-sister-preset-card flex w-full min-w-0 ${compact ? 'min-h-12 px-2 py-1.5 pr-8' : 'min-h-14 px-3 py-2 pr-9'} flex-col items-start justify-center rounded border text-left transition ${
                selected ? 'border-sky-500 bg-sky-50 dark:bg-sky-950 text-sky-900 dark:text-zinc-50' : 'border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 text-zinc-800 dark:text-zinc-200 hover:border-zinc-400 dark:hover:border-zinc-600'
              } disabled:cursor-not-allowed disabled:opacity-60`}
              aria-pressed={selected}
            >
              <span className="grid w-full min-w-0 gap-1">
                <span className="min-w-0 whitespace-normal break-words text-sm font-semibold leading-tight">{displayName}</span>
                {readiness ? (
                  <span
                    className={`w-fit max-w-full whitespace-normal break-words rounded-full px-2 py-0.5 text-[0.6875rem] font-medium leading-snug ${
                      readiness.ready
                        ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-200'
                        : 'bg-zinc-200 text-zinc-600 dark:bg-zinc-800 dark:text-zinc-300'
                    }`}
                  >
                    {readiness.label}
                  </span>
                ) : null}
              </span>
              {preset.metaKey ? <span className="mt-1 w-full min-w-0 whitespace-normal break-words text-[0.6875rem] leading-snug text-zinc-500 dark:text-zinc-400">{presetText(preset.metaKey, preset, locale, participants)}</span> : null}
            </button>
            <div className="group absolute right-1.5 top-1.5 z-30">
              <button
                type="button"
                aria-label={formatI18n(t('preset.info.aria', locale), { mode: displayName })}
                aria-describedby={infoId}
                className="flex h-5 w-5 items-center justify-center rounded-full border border-zinc-300 bg-white text-[0.65rem] font-semibold leading-none text-zinc-600 shadow-sm transition hover:border-sky-500 hover:text-sky-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 dark:border-zinc-600 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:text-sky-200"
              >
                i
              </button>
              <div
                id={infoId}
                role="tooltip"
                className="pointer-events-auto invisible absolute bottom-full right-0 z-50 mb-2 w-72 max-w-[calc(100vw_-_2rem)] rounded border border-zinc-200 bg-white p-3 text-left opacity-0 shadow-xl transition duration-150 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100 dark:border-zinc-700 dark:bg-zinc-900"
              >
                <span className="block break-words text-xs font-semibold text-zinc-900 dark:text-zinc-100">{displayName}</span>
                <span className="mt-1 block whitespace-normal break-words text-xs leading-relaxed text-zinc-700 dark:text-zinc-300">
                  {presetText(preset.descriptionKey, preset, locale, participants)}
                </span>
                <span className="mt-2 block whitespace-normal break-words text-[0.6875rem] leading-relaxed text-zinc-500 dark:text-zinc-400">
                  {presetText(preset.costLabelKey, preset, locale, participants)}
                </span>
              </div>
            </div>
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
    if (preset.id === 'consult' && selectedProviders.length < 2) {
      return { label: t('preset.readinessConsultRequiresTwo', locale), ready: false };
    }
    const readyCount = selectedProviders.filter((provider) => isSendable(states[provider])).length;
    return {
      label: formatI18n(t('preset.readinessSelected', locale), { ready: readyCount, total: selectedProviders.length }),
      ready: readyCount === selectedProviders.length,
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
