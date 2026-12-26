import { Component, computed, inject, signal } from '@angular/core';
import { disabled, form, FormField, required } from '@angular/forms/signals';
import { MatButton, MatIconButton } from '@angular/material/button';
import { MatCheckbox } from '@angular/material/checkbox';
import { MatOption } from '@angular/material/core';
import { MatError, MatFormField, MatHint } from '@angular/material/form-field';
import { MatSelect } from '@angular/material/select';
import { MatTooltip } from '@angular/material/tooltip';
import { HugeiconsIconComponent } from '@hugeicons/angular';
import { Add01Icon, Delete02Icon, Edit02Icon } from '@hugeicons/core-free-icons';
import { Toaster } from '../../../../core/notifications/toaster';
import { Badge } from '../../../../shared/components/badge/badge';
import { LabeledField } from '../../../../shared/components/labeled-field/labeled-field';
import { SelectItem } from '../../../../shared/components/select/directives/select-item';
import { Select } from '../../../../shared/components/select/select';
import {
  FormOwner,
  FormOwnerRights,
  FormOwnerRole,
  FormOwnerSource,
  OwnerPerson,
} from '../../models/submission-form-editor.model';
import { SubmissionFormEditorStore } from '../../store/submission-form-editor-store';
import { lookupActions } from '../../utils/lookup-actions.utils';
import {
  ORDER,
  OWNER_RIGHTS_OPTIONS,
  OWNER_ROLE_OPTIONS,
} from '../../utils/submission-form-editor.utils';

interface OwnerDraft {
  source: FormOwnerSource;
  ownerId: string | null;
  role: FormOwnerRole;
  rights: FormOwnerRights;
  receiveNoti: boolean;
}

const NEW_OWNER: OwnerDraft = {
  source: 'Internal',
  ownerId: null,
  role: 'Co',
  rights: 'Reviewer',
  receiveNoti: true,
};

@Component({
  host: { class: 'flex max-w-200 flex-col gap-3' },
  imports: [
    Badge,
    FormField,
    HugeiconsIconComponent,
    LabeledField,
    MatButton,
    MatCheckbox,
    MatError,
    MatFormField,
    MatHint,
    MatIconButton,
    MatOption,
    MatSelect,
    MatTooltip,
    Select,
    SelectItem,
  ],
  selector: 'app-form-owners-section',
  templateUrl: './form-owners-section.html',
})
export class FormOwnersSection {
  readonly #store = inject(SubmissionFormEditorStore);
  readonly #toaster = inject(Toaster);

  protected readonly addIcon = Add01Icon;
  protected readonly editIcon = Edit02Icon;
  protected readonly removeIcon = Delete02Icon;
  protected readonly roles = OWNER_ROLE_OPTIONS;
  protected readonly rights = OWNER_RIGHTS_OPTIONS;
  protected readonly userActions = lookupActions('New user');

  protected readonly editingId = signal<string | null>(null);
  protected readonly panelOpen = signal(false);
  protected readonly draft = signal<OwnerDraft>(NEW_OWNER);
  protected readonly fields = form(this.draft, (path) => {
    required(path.ownerId, { message: 'Choose a person.' });
    disabled(path.ownerId, {
      when: () =>
        !!this.editingId() || (this.draft().source === 'Vendor' && !this.hasVendorCompany()),
    });
  });

  readonly #owners = computed(() => this.#store.value().owners);
  readonly #lookups = computed(() => this.#store.context()?.lookups);
  readonly #vendorCompanyId = computed(() => this.#store.value().vendorCompanyId);

  protected readonly isOrder = computed(() => this.#store.contentType() === ORDER);
  protected readonly hasVendorCompany = computed(() => !!this.#vendorCompanyId());
  protected readonly emptyMessage = computed(() =>
    this.#store.contextLoading() ? 'Loading' : 'No one else to add',
  );

  readonly #people = computed(() => {
    const lookups = this.#lookups();
    return new Map<string, OwnerPerson>(
      [...(lookups?.internalUsers ?? []), ...(lookups?.vendorContacts ?? [])].map((person) => [
        person.id,
        person,
      ]),
    );
  });

  protected readonly candidates = computed(() => {
    const lookups = this.#lookups();
    const taken = new Set(this.#owners().map((owner) => owner.ownerId));
    const pool =
      this.draft().source === 'Internal'
        ? (lookups?.internalUsers ?? [])
        : (lookups?.vendorContacts ?? []).filter(
            (contact) => contact.vendorCompanyId === this.#vendorCompanyId(),
          );
    return pool.filter((person) => !taken.has(person.id) || person.id === this.editingId());
  });

  protected readonly mainTaken = computed(() =>
    this.#owners().some(
      (owner) => owner.ownerRole === 'Main' && owner.ownerId !== this.editingId(),
    ),
  );

  protected readonly rows = computed(() =>
    this.#owners().map((owner) => {
      const person = this.#people().get(owner.ownerId);
      return {
        owner,
        name: person?.fullName ?? 'Unknown user',
        email: person?.email ?? '',
      };
    }),
  );

  protected readonly ownerError = computed(() =>
    this.fields.ownerId().touched() ? this.fields.ownerId().errors()[0]?.message : undefined,
  );

  protected runAction(action: Parameters<SubmissionFormEditorStore['runLookupAction']>[0]): void {
    this.#store.runLookupAction(action);
  }

  protected openNew(): void {
    this.editingId.set(null);
    this.#open(NEW_OWNER);
  }

  protected edit(owner: FormOwner): void {
    this.editingId.set(owner.ownerId);
    this.#open({
      source: owner.ownerType,
      ownerId: owner.ownerId,
      role: owner.ownerRole,
      rights: owner.accessLevel,
      receiveNoti: owner.receiveNoti,
    });
  }

  protected setSource(source: FormOwnerSource): void {
    this.draft.update((draft) => ({ ...draft, source, ownerId: null }));
  }

  protected close(): void {
    this.panelOpen.set(false);
  }

  protected submit(event: Event): void {
    event.preventDefault();
    this.fields().markAsTouched();
    const { ownerId, source, role, rights, receiveNoti } = this.draft();
    if (!ownerId) {
      return;
    }
    const saved: FormOwner = {
      ownerId,
      ownerType: source,
      ownerRole: role === 'Main' && this.mainTaken() ? 'Co' : role,
      accessLevel: rights,
      receiveNoti,
    };
    const editingId = this.editingId();
    this.#store.setOwners(
      editingId
        ? this.#owners().map((owner) => (owner.ownerId === editingId ? saved : owner))
        : [...this.#owners(), saved],
    );
    this.close();
  }

  protected remove(owner: FormOwner, name: string): void {
    const before = this.#owners();
    this.#store.setOwners(before.filter((other) => other.ownerId !== owner.ownerId));
    if (this.editingId() === owner.ownerId) {
      this.close();
    }
    this.#toaster.show(`${name} removed`, {
      action: { label: 'Undo', run: () => this.#store.setOwners(before) },
    });
  }

  #open(draft: OwnerDraft): void {
    this.draft.set(draft);
    this.fields().reset();
    this.panelOpen.set(true);
  }
}
