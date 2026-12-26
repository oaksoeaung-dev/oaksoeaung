import { BreakpointObserver } from '@angular/cdk/layout';
import { Location, NgTemplateOutlet } from '@angular/common';
import {
  Component,
  computed,
  effect,
  ElementRef,
  inject,
  linkedSignal,
  signal,
  untracked,
  viewChild,
} from '@angular/core';
import { rxResource, toSignal } from '@angular/core/rxjs-interop';
import { form, FormField } from '@angular/forms/signals';
import { MatButton, MatIconButton } from '@angular/material/button';
import { MatOption } from '@angular/material/core';
import { MatDialog } from '@angular/material/dialog';
import { MatDivider } from '@angular/material/divider';
import { MatFormField, MatPrefix, MatSuffix } from '@angular/material/form-field';
import { MatInput } from '@angular/material/input';
import { MatMenu, MatMenuContent, MatMenuItem, MatMenuTrigger } from '@angular/material/menu';
import { MatPaginator, PageEvent } from '@angular/material/paginator';
import { MatSelect } from '@angular/material/select';
import { MatSort, MatSortHeader, Sort } from '@angular/material/sort';
import {
  MatCell,
  MatCellDef,
  MatColumnDef,
  MatHeaderCell,
  MatHeaderCellDef,
  MatHeaderRow,
  MatHeaderRowDef,
  MatNoDataRow,
  MatRow,
  MatRowDef,
  MatTable,
} from '@angular/material/table';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { HugeiconsIconComponent } from '@hugeicons/angular';
import {
  Add01Icon,
  Cancel01Icon,
  Copy01Icon,
  Delete02Icon,
  Edit02Icon,
  MoreVerticalIcon,
  Search01Icon,
  ShieldUserIcon,
} from '@hugeicons/core-free-icons';
import { filter, map } from 'rxjs';
import { Toaster } from '../../../../core/notifications/toaster';
import { Badge } from '../../../../shared/components/badge/badge';
import { ConfirmDialog } from '../../../../shared/components/confirm-dialog/confirm-dialog';
import { LabeledField } from '../../../../shared/components/labeled-field/labeled-field';
import { LoadingBar } from '../../../../shared/components/loading-bar/loading-bar';
import { OverflowTooltip } from '../../../../shared/directives/overflow-tooltip';
import { Skeleton } from '../../../../shared/directives/skeleton';
import { ConfirmDialogData } from '../../../../shared/models/confirm-dialog.model';
import { BREAKPOINT_QUERIES } from '../../../../shared/utils/breakpoints.utils';
import {
  CONFIRM_DIALOG,
  DIALOG_WIDTHS,
  FULL_SCREEN_DIALOG,
} from '../../../../shared/utils/dialog.utils';
import { AccessMarks } from '../../components/access-marks/access-marks';
import { CloneFormDialog } from '../../components/clone-form-dialog/clone-form-dialog';
import { EditPermissionsDialog } from '../../components/edit-permissions-dialog/edit-permissions-dialog';
import {
  CloneFormDialogData,
  CloneFormRequest,
  EditPermissionsDialogData,
} from '../../models/submission-form-editor.model';
import {
  SubmissionFormRow,
  SubmissionFormSort,
  SubmissionFormSortKey,
} from '../../models/submission-form.model';
import { SubmissionFormsApi } from '../../submission-forms-api';
import {
  ACCESS_KEY,
  compareByAttention,
  compareSubmissionForms,
  CONTENT_TYPE_OPTIONS,
  createDeadlineFormats,
  matchesSubmissionForm,
  PAGE_SIZE_OPTIONS,
  placeholderRows,
  readListState,
  SORT_KEYS,
  toListQuery,
  toSubmissionFormRow,
} from '../../utils/submission-form.utils';

const PLACEHOLDER_ROWS = placeholderRows(8);
const ACTIONS_ID_PREFIX = 'form-actions-';

@Component({
  host: { class: '@container flex flex-col gap-4 medium:max-h-page' },
  imports: [
    AccessMarks,
    Badge,
    FormField,
    HugeiconsIconComponent,
    LabeledField,
    LoadingBar,
    MatButton,
    MatCell,
    MatCellDef,
    MatColumnDef,
    MatDivider,
    MatFormField,
    MatHeaderCell,
    MatHeaderCellDef,
    MatHeaderRow,
    MatHeaderRowDef,
    MatIconButton,
    MatInput,
    MatMenu,
    MatMenuContent,
    MatMenuItem,
    MatMenuTrigger,
    MatNoDataRow,
    MatOption,
    MatPaginator,
    MatPrefix,
    MatRow,
    MatRowDef,
    MatSelect,
    MatSort,
    MatSortHeader,
    MatSuffix,
    MatTable,
    NgTemplateOutlet,
    OverflowTooltip,
    RouterLink,
    Skeleton,
  ],
  selector: 'app-submission-forms-page',
  templateUrl: './submission-forms-page.html',
})
export class SubmissionFormsPage {
  protected readonly addIcon = Add01Icon;
  protected readonly searchIcon = Search01Icon;
  protected readonly clearIcon = Cancel01Icon;
  protected readonly moreIcon = MoreVerticalIcon;
  protected readonly editIcon = Edit02Icon;
  protected readonly permissionIcon = ShieldUserIcon;
  protected readonly cloneIcon = Copy01Icon;
  protected readonly deleteIcon = Delete02Icon;

  protected readonly columns = ['name', 'type', 'opensAt', 'closesAt', 'access', 'actions'];
  protected readonly pageSizeOptions = [...PAGE_SIZE_OPTIONS];
  protected readonly contentTypes = CONTENT_TYPE_OPTIONS;
  protected readonly accessKey = ACCESS_KEY;

  protected readonly compact = toSignal(
    inject(BreakpointObserver)
      .observe(BREAKPOINT_QUERIES.medium)
      .pipe(map((state) => !state.matches)),
    { initialValue: true },
  );

  readonly #api = inject(SubmissionFormsApi);
  readonly #dialog = inject(MatDialog);
  readonly #router = inject(Router);
  readonly #toaster = inject(Toaster);
  readonly #location = inject(Location);
  readonly #query = inject(ActivatedRoute).snapshot.queryParamMap;
  readonly #initial = readListState((key) => this.#query.get(key));
  readonly #list = rxResource({ stream: () => this.#api.list() });
  readonly #loadedList = computed(() => (this.#list.hasValue() ? this.#list.value() : undefined));

  protected readonly loaded = computed(() => this.#loadedList() !== undefined);
  protected readonly failed = computed(() => this.#list.error() !== undefined);
  protected readonly loading = computed(() => !this.loaded() && !this.failed());
  protected readonly refreshing = computed(() => this.loaded() && this.#list.isLoading());

  private readonly heading = viewChild.required<ElementRef<HTMLElement>>('heading');
  private readonly search = viewChild.required<ElementRef<HTMLInputElement>>('search');

  protected readonly forms = computed(() => {
    const list = this.#loadedList();
    if (!list) {
      return [];
    }
    const formats = createDeadlineFormats(list.timeZone);
    const now = Date.now();
    return list.items.map((item) => toSubmissionFormRow(item, formats, now));
  });

  protected readonly filter = signal(this.#initial.filter);
  protected readonly fields = form(this.filter);

  protected readonly sort = signal<SubmissionFormSort>(this.#initial.sort);
  protected readonly pageSize = signal(this.#initial.pageSize);

  protected readonly filtered = computed(() =>
    this.forms().filter((row) => matchesSubmissionForm(row, this.filter())),
  );

  protected readonly filtering = computed(() => {
    const { query, contentType } = this.filter();
    return !!query.trim() || !!contentType;
  });

  protected readonly sorted = computed(() => {
    const { active, direction } = this.sort();
    if (!active || !direction) {
      return [...this.filtered()].sort(compareByAttention);
    }
    const key: SubmissionFormSortKey = active;
    const factor = direction === 'asc' ? 1 : -1;
    return [...this.filtered()].sort((a, b) => compareSubmissionForms(a, b, key) * factor);
  });

  protected readonly pageIndex = linkedSignal<unknown, number>({
    source: () => ({ filter: this.filter(), sort: this.sort(), size: this.pageSize() }),
    computation: (_source, previous) => (previous ? 0 : this.#initial.pageIndex),
  });

  protected readonly page = computed(() => {
    if (!this.loaded()) {
      return this.pageIndex();
    }
    const last = Math.max(0, Math.ceil(this.filtered().length / this.pageSize()) - 1);
    return Math.min(this.pageIndex(), last);
  });

  protected readonly rows = computed(() => {
    if (this.loading()) {
      return PLACEHOLDER_ROWS;
    }
    const start = this.page() * this.pageSize();
    return this.sorted().slice(start, start + this.pageSize());
  });

  constructor() {
    const path = this.#location.path().split(/[?#]/)[0];
    effect(() => {
      const query = toListQuery({
        filter: this.filter(),
        sort: this.sort(),
        pageIndex: this.page(),
        pageSize: this.pageSize(),
      });
      untracked(() => this.#location.replaceState(path, query, this.#location.getState()));
    });
  }

  protected actionsId(row: SubmissionFormRow): string {
    return `${ACTIONS_ID_PREFIX}${row.id}`;
  }

  protected edit(row: SubmissionFormRow): void {
    void this.#router.navigate(['/submission-forms', row.id]);
  }

  protected editPermissions(row: SubmissionFormRow): void {
    const list = this.#loadedList();
    if (!list || this.#dialog.openDialogs.length) {
      return;
    }
    const fullScreen = this.compact();
    this.#dialog
      .open<EditPermissionsDialog, EditPermissionsDialogData, boolean>(EditPermissionsDialog, {
        ...(fullScreen ? FULL_SCREEN_DIALOG : { width: DIALOG_WIDTHS.wide }),
        ariaLabel: `Permissions for ${row.name}`,
        disableClose: true,
        restoreFocus: this.#actionsSelector(row),
        data: {
          form: { id: row.id, name: row.name, formCode: row.formCode },
          permissions: row.permissions.map(({ standRole, permissions }) => ({
            standRole,
            permissions: [...permissions],
          })),
          permissionTypes: list.permissionTypes,
          standRoles: list.standRoles,
          fullScreen,
        },
      })
      .afterClosed()
      .subscribe((saved) => {
        if (saved) {
          this.#list.reload();
        }
      });
  }

  protected clone(row: SubmissionFormRow): void {
    if (this.#dialog.openDialogs.length) {
      return;
    }
    const existing = this.forms().map(({ id, name, formCode }) => ({ id, name, formCode }));
    this.#dialog
      .open<CloneFormDialog, CloneFormDialogData, CloneFormRequest>(CloneFormDialog, {
        data: { form: { id: row.id, name: row.name, formCode: row.formCode }, existing },
        restoreFocus: this.#actionsSelector(row),
      })
      .afterClosed()
      .pipe(filter((request) => request !== undefined))
      .subscribe((request) => {
        const toast = this.#toaster.loading(`Cloning ${row.name}`);
        this.#api.clone(row.id, request).subscribe({
          next: () => {
            toast.update({
              type: 'success',
              title: 'Submission form cloned',
              description: request.name,
            });
            this.#list.reload();
          },
          error: () => {
            toast.dismiss();
            this.#toaster.error(`${row.name} was not cloned`, {
              description: 'Try again in a moment.',
            });
          },
        });
      });
  }

  protected remove(row: SubmissionFormRow): void {
    if (this.#dialog.openDialogs.length) {
      return;
    }
    this.#dialog
      .open<ConfirmDialog, ConfirmDialogData, boolean>(ConfirmDialog, {
        ...CONFIRM_DIALOG,
        restoreFocus: this.#actionsSelector(row),
        data: {
          title: `Delete ${row.name}?`,
          message: `The form ${row.name} (${row.formCode}) will no longer be available to exhibitors. This cannot be undone.`,
          confirmLabel: 'Delete form',
          dismissLabel: 'Cancel',
          destructive: true,
        },
      })
      .afterClosed()
      .pipe(filter((confirmed) => confirmed === true))
      .subscribe(() => {
        const toast = this.#toaster.loading(`Deleting ${row.name}`);
        this.#api.remove(row.id).subscribe({
          next: () => {
            toast.update({
              type: 'success',
              title: 'Submission form deleted',
              description: row.name,
            });
            this.heading().nativeElement.focus();
            this.#list.reload();
          },
          error: (error: unknown) => {
            toast.dismiss();
            this.#toaster.error(`${row.name} was not deleted`, {
              description: error instanceof Error ? error.message : 'Try again in a moment.',
            });
          },
        });
      });
  }

  protected clearQuery(): void {
    this.fields.query().value.set('');
  }

  protected clearFilters(): void {
    this.filter.set({ query: '', contentType: '' });
    this.search().nativeElement.focus();
  }

  protected reload(): void {
    this.#list.reload();
  }

  protected onSort(sort: Sort): void {
    const active = SORT_KEYS.find((key) => key === sort.active);
    this.sort.set(
      active && sort.direction
        ? { active, direction: sort.direction }
        : { active: '', direction: '' },
    );
  }

  protected onPage(event: PageEvent): void {
    this.pageSize.set(event.pageSize);
    this.pageIndex.set(event.pageIndex);
  }

  #actionsSelector(row: SubmissionFormRow): string {
    return `#${CSS.escape(this.actionsId(row))}`;
  }
}
