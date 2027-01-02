// The plain words for the export's codes. Logic modules return codes; these maps give the page's words, which live in
// i18n/ui/history (skill i18n).
import { ui } from '../../i18n/ui/history';
import type { MoveType } from './model';

export const MOVE_LABELS: Record<MoveType, string> = ui.moves;

const VISIT_KINDS: Record<string, string> = {
  HOME: ui.visits.home,
  INFERRED_HOME: ui.visits.home,
  WORK: ui.visits.work,
  INFERRED_WORK: ui.visits.work,
  SEARCHED_ADDRESS: ui.visits.searched,
  ALIASED_LOCATION: ui.visits.saved,
};

/** A visit's semantic type in plain words; "Place" when the export gave none or one we don't know. */
export function visitLabel(kind: string | null): string {
  return (kind !== null ? VISIT_KINDS[kind] : undefined) ?? ui.visits.place;
}
