import { Component, input } from '@angular/core';
import { MatTooltip } from '@angular/material/tooltip';
import { SubmissionFormAccess } from '../../models/submission-form.model';

@Component({
  imports: [MatTooltip],
  selector: 'app-access-marks',
  styleUrl: './access-marks.css',
  templateUrl: './access-marks.html',
})
export class AccessMarks {
  readonly access = input.required<SubmissionFormAccess>();
}
