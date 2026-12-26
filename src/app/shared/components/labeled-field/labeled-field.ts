import { Component, computed, contentChild, input, isSignal, Signal } from '@angular/core';
import { toObservable, toSignal } from '@angular/core/rxjs-interop';
import { MatFormFieldControl } from '@angular/material/form-field';
import { EMPTY, scan, switchMap } from 'rxjs';

let nextLabelId = 0;

function read(value: boolean | Signal<boolean>): boolean {
  return isSignal(value) ? value() : value;
}

@Component({
  host: { class: 'flex min-w-0 flex-col gap-1.5' },
  selector: 'app-labeled-field',
  styleUrl: './labeled-field.css',
  templateUrl: './labeled-field.html',
})
export class LabeledField {
  readonly label = input.required<string>();
  readonly inputId = input<string>();

  readonly labelId = `app-labeled-field-label-${nextLabelId++}`;

  private readonly control = contentChild(MatFormFieldControl);

  private readonly changes = toSignal(
    toObservable(this.control).pipe(
      switchMap((control) => control?.stateChanges ?? EMPTY),
      scan((count) => count + 1, 0),
    ),
    { initialValue: 0 },
  );

  protected readonly state = computed(() => {
    this.changes();
    const control = this.control();
    return control
      ? {
          id: control.id,
          required: read(control.required),
          disabled: read(control.disabled),
          error: read(control.errorState),
        }
      : undefined;
  });

  protected onLabelClick(event: MouseEvent): void {
    this.control()?.onContainerClick(event);
  }
}
