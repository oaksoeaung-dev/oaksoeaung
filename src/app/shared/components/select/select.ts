import { _IdGenerator } from '@angular/cdk/a11y';
import { CdkListbox, CdkOption } from '@angular/cdk/listbox';
import { CdkConnectedOverlay, ConnectedPosition } from '@angular/cdk/overlay';
import { NgTemplateOutlet } from '@angular/common';
import {
  afterNextRender,
  booleanAttribute,
  Component,
  computed,
  contentChild,
  effect,
  ElementRef,
  inject,
  Injector,
  input,
  model,
  output,
  signal,
  viewChild,
} from '@angular/core';
import { FormValueControl } from '@angular/forms/signals';
import { MatIconButton } from '@angular/material/button';
import { MatPseudoCheckbox } from '@angular/material/core';
import { MAT_FORM_FIELD, MatFormFieldControl } from '@angular/material/form-field';
import { MatTooltip } from '@angular/material/tooltip';
import { HugeiconsIconComponent } from '@hugeicons/angular';
import { ArrowDown01Icon, Search01Icon, Tick02Icon } from '@hugeicons/core-free-icons';
import { Subject } from 'rxjs';
import { isTabLeaving } from '../../utils/focus.utils';
import {
  filterGroups,
  getOptionLabel,
  getOptionValue,
  GroupChildrenKey,
  groupOptions,
  isOptionDisabled,
  OptionKey,
  SelectOptionKey,
  toValueList,
} from '../../utils/option.utils';
import { SelectFooter } from './directives/select-footer';
import { SelectGroup } from './directives/select-group';
import { SelectItem } from './directives/select-item';
import { SelectValue } from './directives/select-value';
import { SelectAction, SelectActions } from './models/select.model';

@Component({
  host: {
    tabindex: '-1',
    '(focus)': 'focus()',
    '(focusin)': 'onFocusIn()',
    '(focusout)': 'onFocusOut($event)',
  },
  imports: [
    CdkConnectedOverlay,
    CdkListbox,
    CdkOption,
    HugeiconsIconComponent,
    MatIconButton,
    MatPseudoCheckbox,
    MatTooltip,
    NgTemplateOutlet,
  ],
  providers: [{ provide: MatFormFieldControl, useExisting: Select }],
  selector: 'app-select',
  styleUrl: './select.css',
  templateUrl: './select.html',
})
export class Select<T, V = T>
  implements
    FormValueControl<V | readonly V[] | null>,
    MatFormFieldControl<V | readonly V[] | null>
{
  readonly options = input.required<readonly T[]>();
  readonly optionLabel = input<SelectOptionKey<T>>();
  readonly optionValue = input<SelectOptionKey<T>>();
  readonly optionDisabled = input<SelectOptionKey<T>>();
  readonly group = input(false, { transform: booleanAttribute });
  readonly optionGroupLabel = input<OptionKey<T>>();
  readonly optionGroupChildren = input<GroupChildrenKey<T>>();
  readonly multiple = input(false, { transform: booleanAttribute });
  readonly placeholder = input('');
  readonly filter = input(false, { transform: booleanAttribute });
  readonly filterPlaceholder = input('Search');
  readonly emptyMessage = input('No results found');
  readonly actions = input<SelectActions>([]);
  readonly actionActivated = output<SelectAction>();

  readonly value = model<V | readonly V[] | null>(null);
  readonly disabled = input(false);
  readonly readonly = input(false);
  readonly required = input(false);
  readonly invalid = input(false);
  readonly touched = input(false);
  readonly touch = output();

  readonly id = inject(_IdGenerator).getId('app-select-');
  protected readonly listboxId = `${this.id}-listbox`;
  protected readonly filterId = `${this.id}-filter`;
  readonly ngControl = null;
  readonly controlType = 'app-select';
  readonly stateChanges = new Subject<void>();

  readonly #host = inject<ElementRef<HTMLElement>>(ElementRef);
  readonly #formField = inject(MAT_FORM_FIELD, { optional: true });
  readonly #injector = inject(Injector);
  readonly #focusWithin = signal(false);

  private readonly trigger = viewChild.required<ElementRef<HTMLButtonElement>>('trigger');
  private readonly listbox = viewChild(CdkListbox);
  private readonly actionBar = viewChild<ElementRef<HTMLElement>>('actionBar');
  private readonly panel = viewChild<ElementRef<HTMLElement>>('panel');
  private readonly filterInput = viewChild<ElementRef<HTMLInputElement>>('filterInput');
  protected readonly itemTemplate = contentChild<SelectItem<T>>(SelectItem);
  protected readonly valueTemplate = contentChild<SelectValue<T>>(SelectValue);
  protected readonly footerTemplate = contentChild(SelectFooter);
  protected readonly groupTemplate = contentChild<SelectGroup<unknown>>(SelectGroup);
  protected readonly closePanel = (): void => this.close();

  protected readonly open = signal(false);
  protected readonly origin = signal<ElementRef<HTMLElement>>(this.#host);
  protected readonly panelWidth = signal(0);
  protected readonly describedBy = signal<string | null>(null);
  protected readonly query = signal('');
  protected readonly panelLabelledBy = signal(this.id);

  protected readonly arrowIcon = ArrowDown01Icon;
  protected readonly checkIcon = Tick02Icon;
  protected readonly searchIcon = Search01Icon;

  protected readonly positions: ConnectedPosition[] = [
    { originX: 'start', originY: 'bottom', overlayX: 'start', overlayY: 'top', offsetY: 4 },
    { originX: 'start', originY: 'top', overlayX: 'start', overlayY: 'bottom', offsetY: -4 },
  ];

  readonly focused = computed(() => this.#focusWithin() || this.open());
  readonly empty = computed(() => this.values().length === 0);
  readonly shouldLabelFloat = computed(() => this.focused() || !this.empty());
  readonly errorState = computed(() => this.invalid() && this.touched());

  protected readonly groups = computed(() =>
    groupOptions<T>(
      this.options(),
      this.group(),
      this.optionGroupLabel() ?? 'label',
      this.optionGroupChildren() ?? 'items',
    ),
  );

  protected readonly items = computed(() => this.groups().flatMap((group) => group.options));

  protected readonly values = computed(() => toValueList<V>(this.value(), this.multiple()));

  protected readonly selectedOptions = computed(() => {
    const values = this.values();
    const matches = this.items().filter((option) => values.includes(this.valueOf(option)));
    return this.multiple() ? matches : matches.slice(0, 1);
  });

  protected readonly selectedLabel = computed(() =>
    this.selectedOptions()
      .map((option) => this.labelOf(option))
      .join(', '),
  );

  readonly #selected = computed(() => new Set(this.selectedOptions()));

  protected readonly filteredGroups = computed(() =>
    filterGroups(this.groups(), this.query(), (option) => this.labelOf(option)),
  );

  protected readonly filteredOptions = computed(() =>
    this.filteredGroups().flatMap((group) => group.options),
  );

  protected readonly selectedValues = computed(() =>
    this.filteredOptions()
      .filter((option) => this.isSelected(option))
      .map((option) => this.valueOf(option)),
  );

  constructor() {
    effect(() => {
      this.focused();
      this.errorState();
      this.disabled();
      this.empty();
      this.stateChanges.next();
    });
  }

  setDescribedByIds(ids: string[]): void {
    this.describedBy.set(ids.length ? ids.join(' ') : null);
  }

  onContainerClick(event: MouseEvent): void {
    const target = event.target as HTMLElement;
    if (
      this.trigger().nativeElement.contains(target) ||
      this.actionBar()?.nativeElement.contains(target) ||
      target.closest('label')?.htmlFor === this.id
    ) {
      return;
    }
    this.focus();
    this.#openPanel();
  }

  focus(options?: FocusOptions): void {
    this.trigger().nativeElement.focus(options);
  }

  protected labelOf(option: T): string {
    return getOptionLabel(option, this.optionLabel());
  }

  protected valueOf(option: T): V {
    return getOptionValue<V>(option, this.optionValue());
  }

  protected isDisabled(option: T): boolean {
    return isOptionDisabled(option, this.optionDisabled());
  }

  protected isSelected(option: T): boolean {
    return this.#selected().has(option);
  }

  protected toggle(): void {
    if (this.open()) {
      this.close();
    } else {
      this.#openPanel();
    }
  }

  protected openFromKeyboard(event: Event): void {
    event.preventDefault();
    this.#openPanel();
  }

  protected choose(option: T, event?: Event): void {
    event?.preventDefault();
    if (this.isDisabled(option)) {
      return;
    }
    const value = this.valueOf(option);
    if (this.multiple()) {
      const values = this.values();
      this.#setValues(
        values.includes(value) ? values.filter((other) => other !== value) : [...values, value],
      );
      return;
    }
    this.value.set(value);
    this.close();
  }

  protected onListboxChange(values: readonly V[]): void {
    if (this.multiple()) {
      const shown = new Set(this.filteredOptions().map((option) => this.valueOf(option)));
      this.#setValues([...this.values().filter((value) => !shown.has(value)), ...values]);
      return;
    }
    const picked = values[0];
    if (picked !== undefined && picked !== null) {
      this.value.set(picked);
    }
    this.close();
  }

  protected close(restoreFocus = true): void {
    if (!this.open()) {
      return;
    }
    this.open.set(false);
    if (restoreFocus) {
      this.focus();
    }
    this.touch.emit();
  }

  protected focusPanel(): void {
    afterNextRender(
      () => {
        const filterInput = this.filterInput();
        if (filterInput) {
          filterInput.nativeElement.focus();
        } else {
          this.listbox()?.focus();
        }
      },
      { injector: this.#injector },
    );
  }

  protected onPanelKeydown(event: KeyboardEvent): void {
    const panel = this.panel()?.nativeElement;
    if (event.key === 'Tab' && panel && isTabLeaving(panel, event)) {
      this.close();
      panel.inert = true;
    }
  }

  protected focusOptions(event: Event): void {
    event.preventDefault();
    this.listbox()?.focus();
  }

  protected chooseFirst(event: Event): void {
    const first = this.filteredOptions().find((option) => !this.isDisabled(option));
    if (first !== undefined) {
      this.choose(first, event);
    }
  }

  protected activate(action: SelectAction): void {
    if (this.disabled() || action.disabled) {
      return;
    }
    this.close(false);
    this.actionActivated.emit(action);
  }

  protected onFocusIn(): void {
    this.#focusWithin.set(true);
  }

  protected onFocusOut(event: FocusEvent): void {
    const next = event.relatedTarget;
    if (next instanceof Node && this.#host.nativeElement.contains(next)) {
      return;
    }
    this.#focusWithin.set(false);
    if (!this.open()) {
      this.touch.emit();
    }
  }

  #setValues(values: readonly V[]): void {
    const picked = new Set(values);
    this.value.set(
      this.items()
        .map((option) => this.valueOf(option))
        .filter((value) => picked.has(value)),
    );
  }

  #openPanel(): void {
    if (this.open() || this.disabled() || this.readonly()) {
      return;
    }
    const origin = this.#formField?.getConnectedOverlayOrigin() ?? this.#host;
    this.origin.set(origin);
    this.panelWidth.set(origin.nativeElement.getBoundingClientRect().width);
    this.panelLabelledBy.set(this.trigger().nativeElement.labels?.[0]?.id || this.id);
    this.query.set('');
    this.open.set(true);
  }
}
