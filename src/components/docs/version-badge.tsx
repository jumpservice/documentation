import { clsx as cn } from "clsx";

type VersionBadgeKind = "new" | "changed" | "deprecated" | "removed";

interface VersionBadgeProps {
  /** Version that introduced or changed the feature, for example "5.1.0" or "v5.1.0". */
  version: string;
  /** Kind of change. Defaults to "new". */
  kind?: VersionBadgeKind;
}

const labels: Record<VersionBadgeKind, string> = {
  new: "New in",
  changed: "Changed in",
  deprecated: "Deprecated in",
  removed: "Removed in",
};

const styles: Record<VersionBadgeKind, string> = {
  new: "border-hairline bg-primary-soft text-primary-deep dark:border-brand-light/20 dark:bg-brand-light/10 dark:text-brand-light",
  changed:
    "border-hairline bg-primary-soft text-primary-deep dark:border-brand-light/20 dark:bg-brand-light/10 dark:text-brand-light",
  deprecated:
    "border-hairline bg-surface text-steel dark:border-white/10 dark:bg-white/5 dark:text-white/60",
  removed:
    "border-hairline bg-surface text-steel dark:border-white/10 dark:bg-white/5 dark:text-white/60",
};

const normalizeVersion = (version: string) =>
  version.startsWith("v") ? version : `v${version}`;

/**
 * Inline version badge used to mark when a feature was introduced or last changed.
 * Rendered as: "New in v5.1.0".
 */
export default function VersionBadge({
  version,
  kind = "new",
}: VersionBadgeProps) {
  return (
    <span
      className={cn(
        "my-1 inline-flex w-fit items-center gap-1 rounded-full border px-2.5 py-0.5 align-middle text-xs font-bold tabular-nums leading-5",
        styles[kind],
      )}
    >
      {labels[kind]} {normalizeVersion(version)}
    </span>
  );
}
