import { Add01Icon, RefreshIcon } from '@hugeicons/core-free-icons';
import { SelectActions } from '../../../shared/components/select/models/select.model';
import { LOOKUP_NEW, LOOKUP_RELOAD } from './submission-form-editor.utils';

export function lookupActions(newLabel?: string): SelectActions {
  const reload = { id: LOOKUP_RELOAD, label: 'Reload the list', icon: RefreshIcon };
  return newLabel ? [reload, { id: LOOKUP_NEW, label: newLabel, icon: Add01Icon }] : [reload];
}
