import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { map, Observable, shareReplay } from 'rxjs';
import { mockDelay } from '../../shared/utils/mock.utils';
import {
  CloneFormRequest,
  EditorContext,
  FormRolePermission,
  ItemSetItem,
  SubmissionFormDb,
  SubmissionFormModel,
} from './models/submission-form-editor.model';
import { SubmissionFormList, SubmissionFormListItem } from './models/submission-form.model';

const DB_URL = 'mock/submission-forms.json';
const ID_PREFIX = 'sf-';
const ID_LENGTH = 3;

function nextId(forms: readonly SubmissionFormModel[]): string {
  const highest = Math.max(
    0,
    ...forms.map((form) => Number(form.id?.slice(ID_PREFIX.length)) || 0),
  );
  return `${ID_PREFIX}${String(highest + 1).padStart(ID_LENGTH, '0')}`;
}

function toListItem(form: SubmissionFormModel, db: SubmissionFormDb): SubmissionFormListItem[] {
  if (!form.id || !form.contentType) {
    return [];
  }
  const deadline = db.lookups.deadlines.find((option) => option.id === form.deadlineId);
  return [
    {
      id: form.id,
      name: form.name,
      formCode: form.formCode,
      contentType: form.contentType,
      submissionMode: form.submissionMode,
      openingDateTime: deadline?.openingDatetime ?? null,
      closingDateTime: deadline?.closingDatetime ?? null,
      permissions: form.formPermissions.map((permission, index) => ({
        id: `${form.id}-p${index + 1}`,
        standRole: permission.standRole,
        permissions: permission.permissions,
      })),
    },
  ];
}

@Service()
export class SubmissionFormsApi {
  readonly #seed = inject(HttpClient).get<SubmissionFormDb>(DB_URL).pipe(shareReplay(1));
  #changed: SubmissionFormDb | null = null;

  list(): Observable<SubmissionFormList> {
    return this.#respond((db) => ({
      timeZone: db.timeZone,
      permissionTypes: db.metadata.permissions,
      standRoles: db.metadata.standRoles,
      items: db.forms.flatMap((form) => toListItem(form, db)),
    }));
  }

  context(): Observable<EditorContext> {
    return this.#respond((db) => ({
      timeZone: db.timeZone,
      metadata: db.metadata,
      lookups: db.lookups,
      existing: db.forms.flatMap(({ id, name, formCode }) => (id ? [{ id, name, formCode }] : [])),
    }));
  }

  form(id: string): Observable<SubmissionFormModel> {
    return this.#respond((db) => structuredClone(this.#find(db, id)));
  }

  itemSetItems(itemSetId: string): Observable<readonly ItemSetItem[]> {
    return this.#respond((db) => db.itemSetItems[itemSetId] ?? []);
  }

  save(model: SubmissionFormModel): Observable<string> {
    return this.#respond((db) => {
      const id = model.id ?? nextId(db.forms);
      const saved = structuredClone({ ...model, id });
      const forms = model.id
        ? db.forms.map((form) => (form.id === id ? saved : form))
        : [...db.forms, saved];
      this.#changed = { ...db, forms };
      return id;
    });
  }

  savePermissions(id: string, formPermissions: FormRolePermission[]): Observable<void> {
    return this.#respond((db) => {
      const saved = { ...this.#find(db, id), formPermissions: structuredClone(formPermissions) };
      this.#changed = { ...db, forms: db.forms.map((form) => (form.id === id ? saved : form)) };
    });
  }

  clone(id: string, request: CloneFormRequest): Observable<string> {
    return this.#respond((db) => {
      const cloneId = nextId(db.forms);
      const clone = { ...structuredClone(this.#find(db, id)), ...request, id: cloneId };
      this.#changed = { ...db, forms: [...db.forms, clone] };
      return cloneId;
    });
  }

  remove(id: string): Observable<void> {
    return this.#respond((db) => {
      const reason = db.formsInUse[id];
      if (reason) {
        throw new Error(reason);
      }
      this.#changed = { ...db, forms: db.forms.filter((form) => form.id !== id) };
    });
  }

  #respond<T>(answer: (db: SubmissionFormDb) => T): Observable<T> {
    return this.#seed.pipe(
      mockDelay(),
      map((seed) => answer(this.#changed ?? seed)),
    );
  }

  #find(db: SubmissionFormDb, id: string): SubmissionFormModel {
    const form = db.forms.find((candidate) => candidate.id === id);
    if (!form) {
      throw new Error('This form no longer exists.');
    }
    return form;
  }
}
