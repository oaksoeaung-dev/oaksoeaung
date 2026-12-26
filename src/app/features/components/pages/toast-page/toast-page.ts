import { Component, DestroyRef, inject } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { MatButton } from '@angular/material/button';
import { ToastPosition } from '@ngxpert/hot-toast';
import { map, timer } from 'rxjs';
import { Toaster } from '../../../../core/notifications/toaster';

type ToastKind = 'show' | 'success' | 'error' | 'warning' | 'info';

interface ToastExample {
  kind: ToastKind;
  label: string;
  title: string;
  description: string;
}

interface PositionExample {
  position: ToastPosition;
  label: string;
}

const SAVE_DELAY = 1800;

@Component({
  host: { class: 'flex flex-col gap-4' },
  imports: [MatButton],
  selector: 'app-toast-page',
  templateUrl: './toast-page.html',
})
export class ToastPage {
  private readonly toaster = inject(Toaster);
  private readonly destroyRef = inject(DestroyRef);

  protected readonly examples: ToastExample[] = [
    {
      kind: 'show',
      label: 'Default',
      title: 'Draft saved',
      description: 'Your changes are kept on this device until you publish them.',
    },
    {
      kind: 'success',
      label: 'Success',
      title: 'Product added',
      description: 'Oak desk is now in the catalog and visible to customers.',
    },
    {
      kind: 'error',
      label: 'Error',
      title: 'Upload failed',
      description: 'The image is larger than 5 MB. Choose a smaller file and try again.',
    },
    {
      kind: 'warning',
      label: 'Warning',
      title: 'Stock is low',
      description: 'Only 3 units of Walnut office chair are left.',
    },
    {
      kind: 'info',
      label: 'Info',
      title: 'Update available',
      description: 'Version 2.4 is ready. It installs the next time you sign in.',
    },
  ];

  protected readonly positions: PositionExample[] = [
    { position: 'top-left', label: 'Top left' },
    { position: 'top-center', label: 'Top center' },
    { position: 'top-right', label: 'Top right' },
    { position: 'bottom-left', label: 'Bottom left' },
    { position: 'bottom-center', label: 'Bottom center' },
    { position: 'bottom-right', label: 'Bottom right' },
  ];

  protected open(example: ToastExample): void {
    this.toaster[example.kind](example.title, { description: example.description });
  }

  protected openCompact(example: ToastExample): void {
    this.toaster[example.kind](example.title);
  }

  protected save(fails: boolean): void {
    timer(SAVE_DELAY)
      .pipe(
        map(() => {
          if (fails) {
            throw new Error('The server did not respond.');
          }
          return true;
        }),
        this.toaster.observe({
          loading: 'Saving settings…',
          success: { title: 'Settings saved', description: 'Your team sees the change now.' },
          error: {
            title: 'Could not save',
            description: 'The server did not respond. Check your connection and try again.',
          },
        }),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe({ error: () => undefined });
  }

  protected openAt(example: PositionExample): void {
    this.toaster.info(example.label, {
      description: 'A toast can open at any of six places.',
      position: example.position,
    });
  }

  protected openPersistent(): void {
    this.toaster.warning('Maintenance at 22:00', {
      description: 'The catalog will be read-only for about ten minutes.',
      persistent: true,
    });
  }

  protected openWithAction(): void {
    this.toaster.show('Order archived', {
      description: 'Order #1048 was moved to the archive.',
      action: { label: 'Undo', run: () => this.toaster.success('Order restored') },
    });
  }

  protected closeAll(): void {
    this.toaster.dismissAll();
  }
}
