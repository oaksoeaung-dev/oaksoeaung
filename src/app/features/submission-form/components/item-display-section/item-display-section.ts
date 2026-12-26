import { LiveAnnouncer } from '@angular/cdk/a11y';
import { CdkDrag, CdkDragDrop, CdkDragHandle, CdkDropList } from '@angular/cdk/drag-drop';
import { Component, computed, inject } from '@angular/core';
import { rxResource } from '@angular/core/rxjs-interop';
import { FormField } from '@angular/forms/signals';
import { MatButton, MatIconButton } from '@angular/material/button';
import { MatCheckbox } from '@angular/material/checkbox';
import { MatError, MatFormField } from '@angular/material/form-field';
import { MatInput } from '@angular/material/input';
import { MatMenu, MatMenuContent, MatMenuItem, MatMenuTrigger } from '@angular/material/menu';
import { MatTooltip } from '@angular/material/tooltip';
import { HugeiconsIconComponent } from '@hugeicons/angular';
import { Add01Icon, Cancel01Icon, DragDropVerticalIcon } from '@hugeicons/core-free-icons';
import { LabeledField } from '../../../../shared/components/labeled-field/labeled-field';
import { Select } from '../../../../shared/components/select/select';
import { Skeleton } from '../../../../shared/directives/skeleton';
import { ItemSetItem } from '../../models/submission-form-editor.model';
import { SubmissionFormEditorStore } from '../../store/submission-form-editor-store';
import { SubmissionFormsApi } from '../../submission-forms-api';
import { lookupActions } from '../../utils/lookup-actions.utils';
import { columnName, isRequiredColumn, toOptions } from '../../utils/submission-form-editor.utils';
import { ItemDisplayPreview } from '../item-display-preview/item-display-preview';

const PLACEHOLDER_ITEMS: readonly ItemSetItem[] = Array.from({ length: 3 }, (_, index) => ({
  name: `Item ${index + 1}`,
  itemGroupName: null,
  price: 0,
  description: null,
  specifications: null,
}));

@Component({
  host: { class: 'flex flex-col gap-6' },
  imports: [
    CdkDrag,
    CdkDragHandle,
    CdkDropList,
    MatMenu,
    MatMenuContent,
    MatMenuItem,
    MatMenuTrigger,
    FormField,
    HugeiconsIconComponent,
    ItemDisplayPreview,
    LabeledField,
    MatButton,
    MatCheckbox,
    MatError,
    MatFormField,
    MatIconButton,
    MatInput,
    MatTooltip,
    Select,
    Skeleton,
  ],
  selector: 'app-item-display-section',
  styleUrl: './item-display-section.css',
  templateUrl: './item-display-section.html',
})
export class ItemDisplaySection {
  readonly #api = inject(SubmissionFormsApi);
  readonly #announcer = inject(LiveAnnouncer);

  protected readonly store = inject(SubmissionFormEditorStore);
  protected readonly display = this.store.form.displaySetConfiguration;
  protected readonly dragIcon = DragDropVerticalIcon;
  protected readonly removeIcon = Cancel01Icon;
  protected readonly addIcon = Add01Icon;
  protected readonly reloadAction = lookupActions();

  readonly #items = rxResource({
    params: () => this.store.value().itemSetId ?? undefined,
    stream: ({ params }) => this.#api.itemSetItems(params),
  });

  protected readonly hasItemSet = computed(() => !!this.store.value().itemSetId);
  protected readonly previewLoading = this.#items.isLoading;
  protected readonly previewFailed = computed(() => this.#items.error() !== undefined);
  protected readonly previewItems = computed(() => {
    if (this.#items.isLoading()) {
      return PLACEHOLDER_ITEMS;
    }
    return this.#items.hasValue() ? this.#items.value() : [];
  });

  protected readonly configuration = computed(() => this.display().value());
  protected readonly priceTiers = computed(() => this.store.context()?.lookups.priceTiers ?? []);
  protected readonly secondaryCurrency = computed(
    () => this.store.context()?.lookups.secondaryCurrency ?? null,
  );
  protected readonly emptyMessage = computed(() =>
    this.store.contextLoading() ? 'Loading' : 'No results found',
  );
  protected readonly descriptionPositions = computed(() =>
    toOptions(this.store.context()?.metadata.descriptionPositions ?? []),
  );
  protected readonly priceListDisplays = computed(() =>
    toOptions(this.store.context()?.metadata.priceListDisplays ?? []),
  );

  protected readonly columns = computed(() =>
    this.display
      .columnTexts()
      .value()
      .map(({ key }) => ({ key, name: columnName(key), removable: !isRequiredColumn(key) })),
  );
  protected readonly addable = computed(() =>
    this.store.addableColumnKeys().map((key) => ({ key, name: columnName(key) })),
  );

  protected onDrop(event: CdkDragDrop<unknown>): void {
    this.move(event.previousIndex, event.currentIndex);
  }

  protected move(from: number, to: number): void {
    const columns = this.columns();
    const column = columns[from];
    if (!column || from === to || to < 0 || to >= columns.length) {
      return;
    }
    this.store.moveColumn(from, to);
    void this.#announcer.announce(
      `${column.name} moved to position ${to + 1} of ${columns.length}`,
    );
  }

  protected reloadPreview(): void {
    this.#items.reload();
  }
}
