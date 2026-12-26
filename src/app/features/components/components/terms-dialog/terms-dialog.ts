import { Component } from '@angular/core';
import { MatButton } from '@angular/material/button';
import {
  MatDialogActions,
  MatDialogClose,
  MatDialogContent,
  MatDialogTitle,
} from '@angular/material/dialog';

@Component({
  imports: [MatButton, MatDialogActions, MatDialogClose, MatDialogContent, MatDialogTitle],
  selector: 'app-terms-dialog',
  templateUrl: './terms-dialog.html',
})
export class TermsDialog {
  protected readonly sections = [
    {
      title: 'Your account',
      text: 'You are responsible for what happens under your account and for keeping your password to yourself. Tell us at once if you think someone else has used it.',
    },
    {
      title: 'Your data',
      text: 'The stock, orders, and customer records you enter are yours. We store them to run the service for you and do not sell them. You can export them at any time.',
    },
    {
      title: 'Fair use',
      text: 'Do not use the service to break the law, to send unwanted messages, or to try to reach data that is not yours. We may suspend an account that does.',
    },
    {
      title: 'Availability',
      text: 'We aim to keep the service running at all hours and announce planned maintenance a week ahead. We are not liable for losses caused by an interruption.',
    },
    {
      title: 'Payment',
      text: 'Plans are billed in advance, each month or each year. A plan renews by itself until it is cancelled. Fees already paid are not refunded when a plan ends early.',
    },
    {
      title: 'Changes to these terms',
      text: 'We may change these terms and will tell you by email at least 30 days before a change takes effect. Using the service after that date means you accept the change.',
    },
    {
      title: 'Ending the agreement',
      text: 'You can close your account whenever you like. We keep your data for 30 days after that so you can change your mind, and then delete it.',
    },
  ];
}
