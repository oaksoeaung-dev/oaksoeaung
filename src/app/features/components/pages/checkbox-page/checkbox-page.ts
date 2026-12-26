import { Component, computed, signal } from '@angular/core';
import { form, FormField, required } from '@angular/forms/signals';
import { MatCheckbox } from '@angular/material/checkbox';

interface Permission {
  id: string;
  label: string;
  granted: boolean;
}

@Component({
  host: { class: 'flex flex-col gap-4' },
  imports: [FormField, MatCheckbox],
  selector: 'app-checkbox-page',
  templateUrl: './checkbox-page.html',
})
export class CheckboxPage {
  protected readonly permissions = signal<Permission[]>([
    { id: 'read', label: 'Read', granted: true },
    { id: 'write', label: 'Write', granted: false },
    { id: 'delete', label: 'Delete', granted: false },
  ]);

  protected readonly allGranted = computed(() =>
    this.permissions().every((permission) => permission.granted),
  );

  protected readonly someGranted = computed(
    () => !this.allGranted() && this.permissions().some((permission) => permission.granted),
  );

  protected readonly model = signal({
    updates: true,
    offers: false,
    terms: false,
  });

  protected readonly fields = form(this.model, (path) => {
    required(path.terms, { message: 'Accept the terms to continue.' });
  });

  protected readonly termsError = computed(() => {
    const terms = this.fields.terms();
    return terms.touched() ? terms.errors()[0]?.message : undefined;
  });

  protected setAll(granted: boolean): void {
    this.permissions.update((permissions) =>
      permissions.map((permission) => ({ ...permission, granted })),
    );
  }

  protected setOne(id: string, granted: boolean): void {
    this.permissions.update((permissions) =>
      permissions.map((permission) =>
        permission.id === id ? { ...permission, granted } : permission,
      ),
    );
  }
}
