export const DIALOG_WIDTHS = {
  standard: '25rem',
  wide: '30rem',
} as const;

export const CONFIRM_DIALOG_MESSAGE_ID = 'app-confirm-dialog-message';

export const CONFIRM_DIALOG = {
  role: 'alertdialog',
  ariaDescribedBy: CONFIRM_DIALOG_MESSAGE_ID,
} as const;

export const FULL_SCREEN_DIALOG = {
  width: '100vw',
  maxWidth: '100vw',
  height: '100dvh',
  maxHeight: '100dvh',
  panelClass: 'osa-dialog-full-screen',
} as const;
