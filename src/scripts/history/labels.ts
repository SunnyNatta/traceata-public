// The plain words for the export's codes. Logic modules return codes; these maps are the page's words (skill i18n).
import type { MoveType } from './model';

export const MOVE_LABELS: Record<MoveType, string> = {
  driving: 'Driving',
  walking: 'Walking',
  cycling: 'Cycling',
  bus: 'Bus',
  rail: 'Train, metro or tram',
  flying: 'Flying',
  boat: 'Boat',
  running: 'Running',
  motorcycle: 'Motorcycle',
  other: 'Other',
};

const VISIT_KINDS: Record<string, string> = {
  HOME: 'Home',
  INFERRED_HOME: 'Home',
  WORK: 'Work',
  INFERRED_WORK: 'Work',
  SEARCHED_ADDRESS: 'Searched address',
  ALIASED_LOCATION: 'Saved place',
};

/** A visit's semantic type in plain words; "Place" when the export gave none or one we don't know. */
export function visitLabel(kind: string | null): string {
  return (kind !== null ? VISIT_KINDS[kind] : undefined) ?? 'Place';
}
