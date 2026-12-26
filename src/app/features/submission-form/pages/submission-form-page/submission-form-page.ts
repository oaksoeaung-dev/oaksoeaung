import { STEPPER_GLOBAL_OPTIONS } from '@angular/cdk/stepper';
import {
  afterNextRender,
  Component,
  computed,
  DOCUMENT,
  effect,
  ElementRef,
  inject,
  Injector,
  signal,
  untracked,
  viewChild,
} from '@angular/core';
import { rxResource } from '@angular/core/rxjs-interop';
import { MatButton } from '@angular/material/button';
import { MatDialog } from '@angular/material/dialog';
import { MatProgressSpinner } from '@angular/material/progress-spinner';
import {
  MatStep,
  MatStepContent,
  MatStepLabel,
  MatStepper,
  MatStepperIcon,
  MatStepperNext,
} from '@angular/material/stepper';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { HugeiconsIconComponent } from '@hugeicons/angular';
import { Alert02Icon, Tick02Icon } from '@hugeicons/core-free-icons';
import { PageTitle } from '../../../../core/layout/page-title';
import { Toaster } from '../../../../core/notifications/toaster';
import { ConfirmDialog } from '../../../../shared/components/confirm-dialog/confirm-dialog';
import { Skeleton } from '../../../../shared/directives/skeleton';
import { ConfirmDialogData } from '../../../../shared/models/confirm-dialog.model';
import { CONFIRM_DIALOG } from '../../../../shared/utils/dialog.utils';
import { BasicDetailsSection } from '../../components/basic-details-section/basic-details-section';
import { BillingSection } from '../../components/billing-section/billing-section';
import { ContentTypePicker } from '../../components/content-type-picker/content-type-picker';
import { DeadlinePermissionsSection } from '../../components/deadline-permissions-section/deadline-permissions-section';
import { FormOwnersSection } from '../../components/form-owners-section/form-owners-section';
import { ItemDisplaySection } from '../../components/item-display-section/item-display-section';
import { PageConfigurationsSection } from '../../components/page-configurations-section/page-configurations-section';
import {
  HasUnsavedChanges,
  SectionIssue,
  SectionKey,
} from '../../models/submission-form-editor.model';
import { SubmissionFormContentType } from '../../models/submission-form.model';
import { SubmissionFormEditorStore } from '../../store/submission-form-editor-store';
import { SubmissionFormsApi } from '../../submission-forms-api';
import { SECTIONS, toSavedModel } from '../../utils/submission-form-editor.utils';

const LIST_URL = '/submission-forms';
const PLACEHOLDER_FIELDS = [1, 2, 3, 4, 5, 6];
const FOCUS_ATTEMPTS = 40;
const STEP_HEADER = 'mat-step-header';
const TYPE_HEADING = '#content-type-heading';

@Component({
  host: {
    class: 'flex flex-col gap-4',
    '(window:beforeunload)': 'onBeforeUnload($event)',
    '(window:keydown.control.s)': 'saveFromKeyboard($event)',
    '(window:keydown.meta.s)': 'saveFromKeyboard($event)',
  },
  imports: [
    BasicDetailsSection,
    BillingSection,
    ContentTypePicker,
    DeadlinePermissionsSection,
    FormOwnersSection,
    HugeiconsIconComponent,
    ItemDisplaySection,
    MatButton,
    MatProgressSpinner,
    MatStep,
    MatStepContent,
    MatStepLabel,
    MatStepper,
    MatStepperIcon,
    MatStepperNext,
    PageConfigurationsSection,
    RouterLink,
    Skeleton,
  ],
  providers: [
    SubmissionFormEditorStore,
    { provide: STEPPER_GLOBAL_OPTIONS, useValue: { showError: true } },
  ],
  selector: 'app-submission-form-page',
  templateUrl: './submission-form-page.html',
})
export class SubmissionFormPage implements HasUnsavedChanges {
  readonly #api = inject(SubmissionFormsApi);
  readonly #router = inject(Router);
  readonly #dialog = inject(MatDialog);
  readonly #toaster = inject(Toaster);
  readonly #injector = inject(Injector);
  readonly #document = inject(DOCUMENT);
  readonly #host = inject<ElementRef<HTMLElement>>(ElementRef);
  readonly #pageTitle = inject(PageTitle);
  readonly #visited = signal<readonly SectionKey[]>([]);
  readonly #route = inject(ActivatedRoute).snapshot;
  readonly #id = this.#route.paramMap.get('id');

  private readonly summary = viewChild<ElementRef<HTMLElement>>('summary');
  readonly #saved = rxResource({
    params: () => this.#id ?? undefined,
    stream: ({ params }) => this.#api.form(params),
  });

  protected readonly store = inject(SubmissionFormEditorStore);
  protected readonly doneIcon = Tick02Icon;
  protected readonly errorIcon = Alert02Icon;
  protected readonly listUrl = LIST_URL;
  protected readonly placeholders = PLACEHOLDER_FIELDS;

  protected readonly isEdit = this.#id !== null;
  protected readonly saving = signal(false);
  protected readonly stepIndex = signal(0);

  protected readonly loading = computed(
    () => this.#saved.isLoading() || (this.store.context() === null && !this.store.contextFailed()),
  );
  protected readonly failed = computed(
    () => this.#saved.error() !== undefined || this.store.contextFailed(),
  );
  protected readonly failure = computed(() => {
    const error = this.#saved.error();
    return error instanceof Error ? error.message : 'Check your connection, then try again.';
  });

  protected readonly title = computed(() => {
    if (!this.isEdit) {
      return 'New submission form';
    }
    const name = this.#saved.hasValue() ? this.#saved.value().name : '';
    return name ? `Edit ${name}` : 'Edit submission form';
  });

  protected readonly contentTypes = computed(
    () => this.store.context()?.metadata.contentTypes ?? [],
  );

  protected readonly issues = computed(() => (this.store.submitted() ? this.store.issues() : []));

  constructor() {
    effect(() => {
      if (!this.#saved.hasValue()) {
        return;
      }
      const model = this.#saved.value();
      untracked(() => this.store.load(model));
    });

    effect(() => {
      if (this.isEdit && this.#saved.hasValue()) {
        this.#pageTitle.set(this.title());
      }
    });

    effect(() => {
      const key = this.store.sections()[this.stepIndex()]?.key;
      if (key) {
        untracked(() =>
          this.#visited.update((visited) => (visited.includes(key) ? visited : [...visited, key])),
        );
      }
    });
  }

  hasUnsavedChanges(): boolean {
    return this.store.dirty();
  }

  protected sectionTitle(key: SectionKey): string {
    return SECTIONS.find((section) => section.key === key)?.title ?? '';
  }

  protected isComplete(key: SectionKey): boolean {
    const checked = this.isEdit || this.store.submitted() || this.#visited().includes(key);
    return checked && this.store.issueCount(key) === 0;
  }

  protected issueLabel(key: SectionKey): string {
    const count = this.store.issueCount(key);
    return count === 1 ? '1 field needs attention' : `${count} fields need attention`;
  }

  protected chooseType(contentType: SubmissionFormContentType): void {
    this.store.chooseType(contentType);
    this.stepIndex.set(0);
    this.#focus(STEP_HEADER);
  }

  protected changeType(): void {
    this.#confirm({
      title: 'Change the form type?',
      message:
        'The steps and the fields that belong to the current type are cleared. The name, code, category and description are kept.',
      confirmLabel: 'Change type',
      dismissLabel: 'Keep this type',
    }).subscribe((confirmed) => {
      if (confirmed) {
        this.store.clearType();
        this.#focus(TYPE_HEADING);
      }
    });
  }

  protected goTo(issue: SectionIssue): void {
    const index = this.store.sections().findIndex(({ key }) => key === issue.section);
    this.stepIndex.set(Math.max(index, 0));
    const origin = this.#document.activeElement;
    let attempts = FOCUS_ATTEMPTS;
    const attempt = (): void => {
      issue.focus();
      if (this.#document.activeElement === origin && --attempts > 0) {
        this.#document.defaultView?.requestAnimationFrame(attempt);
      }
    };
    afterNextRender(attempt, { injector: this.#injector });
  }

  protected retry(): void {
    if (this.store.contextFailed()) {
      this.store.reloadContext();
    }
    if (this.#saved.error() !== undefined) {
      this.#saved.reload();
    }
  }

  protected save(): void {
    if (this.saving() || this.loading() || !this.store.contentType()) {
      return;
    }
    if (!this.store.validateAll()) {
      const first = this.store.issues()[0];
      const index = this.store.sections().findIndex(({ key }) => key === first.section);
      this.stepIndex.set(Math.max(index, 0));
      afterNextRender(() => this.summary()?.nativeElement.focus(), { injector: this.#injector });
      return;
    }
    const model = toSavedModel(this.store.value());
    this.saving.set(true);
    this.#api.save(model).subscribe({
      next: () => {
        this.store.markSaved();
        this.#toaster.success(this.isEdit ? 'Changes saved' : 'Submission form added', {
          description: model.name,
        });
        void this.#router.navigateByUrl(LIST_URL);
      },
      error: () => {
        this.saving.set(false);
        this.#toaster.error('The form was not saved', {
          description: 'Try again in a moment.',
        });
      },
    });
  }

  protected saveFromKeyboard(event: Event): void {
    event.preventDefault();
    this.save();
  }

  protected onBeforeUnload(event: BeforeUnloadEvent): void {
    if (this.store.dirty()) {
      event.preventDefault();
    }
  }

  #confirm(data: ConfirmDialogData) {
    return this.#dialog
      .open<ConfirmDialog, ConfirmDialogData, boolean>(ConfirmDialog, { ...CONFIRM_DIALOG, data })
      .afterClosed();
  }

  #focus(selector: string): void {
    afterNextRender(
      () => this.#host.nativeElement.querySelector<HTMLElement>(selector)?.focus(),
      { injector: this.#injector },
    );
  }
}
