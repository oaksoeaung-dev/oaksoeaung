import { Component, computed, input, model, output, signal, viewChild } from '@angular/core';
import { MatIconButton } from '@angular/material/button';
import { MatCheckbox } from '@angular/material/checkbox';
import { MatFormField } from '@angular/material/form-field';
import { MatTooltip } from '@angular/material/tooltip';
import { HugeiconsIconComponent } from '@hugeicons/angular';
import { Delete02Icon } from '@hugeicons/core-free-icons';
import { LabeledField } from '../../../../shared/components/labeled-field/labeled-field';
import { Select } from '../../../../shared/components/select/select';
import { FormRolePermission } from '../../models/submission-form-editor.model';
import { FormPermission } from '../../models/submission-form.model';
import { humanize, toOptions, VIEW } from '../../utils/submission-form-editor.utils';

@Component({
  host: { class: 'flex flex-col gap-3', tabindex: '-1', '(focus)': 'focusRole()' },
  imports: [
    HugeiconsIconComponent,
    LabeledField,
    MatCheckbox,
    MatFormField,
    MatIconButton,
    MatTooltip,
    Select,
  ],
  selector: 'app-form-permissions',
  templateUrl: './form-permissions.html',
})
export class FormPermissions {
  readonly value = model.required<FormRolePermission[]>();
  readonly permissionTypes = input.required<readonly FormPermission[]>();
  readonly standRoles = input.required<readonly string[]>();
  readonly error = input<string>();
  readonly touch = output();

  private readonly roleSelect = viewChild(Select);

  protected readonly removeIcon = Delete02Icon;
  protected readonly picked = signal<string | null>(null);

  protected readonly rows = computed(() =>
    this.value().map((row) => ({ ...row, label: humanize(row.standRole) })),
  );

  protected readonly roleOptions = computed(() => {
    const taken = this.value().map((row) => row.standRole);
    return toOptions(this.standRoles().filter((role) => !taken.includes(role)));
  });

  protected focusRole(): void {
    this.roleSelect()?.focus();
  }

  protected addRole(role: string | readonly string[] | null): void {
    if (typeof role !== 'string') {
      return;
    }
    this.picked.set(null);
    this.#set([...this.value(), { standRole: role, permissions: [VIEW] }]);
  }

  protected removeRole(row: FormRolePermission): void {
    const before = this.value();
    if (before.length <= 1) {
      return;
    }
    this.#set(before.filter((other) => other.standRole !== row.standRole));
  }

  protected has(row: FormRolePermission, type: FormPermission): boolean {
    return row.permissions.includes(type);
  }

  protected hasAll(row: FormRolePermission): boolean {
    return this.permissionTypes().every((type) => row.permissions.includes(type));
  }

  protected viewLocked(row: FormRolePermission): boolean {
    return row.permissions.some((permission) => permission !== VIEW);
  }

  protected toggle(row: FormRolePermission, type: FormPermission, checked: boolean): void {
    const kept = row.permissions.filter((permission) => permission !== type);
    const next = checked ? [...kept, type] : kept;
    this.#update(row, next.length && !next.includes(VIEW) ? [VIEW, ...next] : next);
  }

  protected toggleAll(row: FormRolePermission, checked: boolean): void {
    this.#update(row, checked ? [...this.permissionTypes()] : [VIEW]);
  }

  #update(row: FormRolePermission, permissions: FormPermission[]): void {
    const order = this.permissionTypes();
    const sorted = [...permissions].sort((a, b) => order.indexOf(a) - order.indexOf(b));
    this.#set(
      this.value().map((other) =>
        other.standRole === row.standRole ? { ...other, permissions: sorted } : other,
      ),
    );
  }

  #set(value: FormRolePermission[]): void {
    this.value.set(value);
    this.touch.emit();
  }
}
